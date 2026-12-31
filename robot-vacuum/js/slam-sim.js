/* Real Lidar-SLAM & adaptive coverage replay backed by ros2/src/vacuum_sim. */
(() => {
  'use strict';

  function findFrameAtTime(frames, t) {
    let lo = 0;
    let hi = frames.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (frames[mid][0] <= t) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  }

  function initSlamSim() {
    const canvas = document.getElementById('slam-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const elTime = document.getElementById('sim-stat-time');
    const elArea = document.getElementById('sim-stat-area');
    const elPct = document.getElementById('sim-stat-pct');
    const elErr = document.getElementById('sim-stat-err');
    const elDesc = document.getElementById('sim-layout-desc');
    const seek = document.getElementById('sim-seek');
    const btnPlay = document.getElementById('sim-play');
    const btnReset = document.getElementById('sim-reset');
    const optRays = document.getElementById('sim-opt-rays');
    const optPillars = document.getElementById('sim-opt-pillars');
    const optWalls = document.getElementById('sim-opt-walls');

    const layoutBtns = {
      home: document.getElementById('sim-layout-home'),
      studio: document.getElementById('sim-layout-studio'),
      home_noise: document.getElementById('sim-layout-noise'),
    };
    const speedBtns = [
      { speed: 1, el: document.getElementById('sim-speed-1') },
      { speed: 4, el: document.getElementById('sim-speed-4') },
      { speed: 10, el: document.getElementById('sim-speed-10') },
    ];

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let simData = null;
    let layoutKey = 'home';
    let frameIdx = 0;
    let simTime = 0;
    let running = !prefersReducedMotion;
    let speed = 4;
    let visible = true;
    let transform = { scale: 1, ox: 0, oy: 0 };

    function computeBounds(layout) {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (const [cx, cy, w, h] of layout.boxes) {
        minX = Math.min(minX, cx - w / 2);
        maxX = Math.max(maxX, cx + w / 2);
        minY = Math.min(minY, cy - h / 2);
        maxY = Math.max(maxY, cy + h / 2);
      }
      if (!Number.isFinite(minX)) return { minX: -60, maxX: 360, minY: -60, maxY: 260 };
      return { minX, maxX, minY, maxY };
    }

    function updateTransform(layout, cssW, cssH) {
      const b = computeBounds(layout);
      const pad = 38;
      const worldW = Math.max(100, b.maxX - b.minX);
      const worldH = Math.max(100, b.maxY - b.minY);
      const scale = Math.min((cssW - pad * 2) / worldW, (cssH - pad * 2) / worldH);
      const midX = (b.minX + b.maxX) * 0.5;
      const midY = (b.minY + b.maxY) * 0.5;
      transform = {
        scale,
        ox: cssW * 0.5 - midX * scale,
        oy: cssH * 0.5 + midY * scale,
      };
    }

    function toCanvasX(wx) { return transform.ox + wx * transform.scale; }
    function toCanvasY(wy) { return transform.oy - wy * transform.scale; }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { cssW: rect.width, cssH: rect.height, dpr };
    }

    function updateMetrics(layout, idx) {
      const [tSec, , , , brushedM2, pct, returning] = layout.frames[idx];
      const rep = layout.report;

      if (elTime) elTime.textContent = `${Math.round(tSec)} s`;
      if (elArea) elArea.textContent = `${brushedM2.toFixed(2)} m²`;
      if (elPct) elPct.textContent = `${pct.toFixed(1)}%`;
      if (elErr) {
        if (idx === layout.frames.length - 1 && rep.returned) {
          const cm = (rep.final_distance_m * 100).toFixed(1);
          elErr.textContent = `${cm} cm`;
        } else if (returning) {
          elErr.textContent = 'Returning…';
        } else {
          elErr.textContent = 'Cleaning…';
        }
      }
    }

    function draw() {
      if (!simData) return;
      const layout = simData.layouts[layoutKey];
      if (!layout || !layout.frames.length) return;
      const { cssW, cssH, dpr } = resize();
      updateTransform(layout, cssW, cssH);
      const s = transform.scale;

      ctx.fillStyle = '#141311';
      ctx.fillRect(0, 0, cssW, cssH);

      // Floor background footprint
      const b = computeBounds(layout);
      const fx0 = toCanvasX(b.minX), fy0 = toCanvasY(b.maxY);
      ctx.fillStyle = '#1C1A17';
      ctx.fillRect(fx0, fy0, (b.maxX - b.minX) * s, (b.maxY - b.minY) * s);

      // 1. Optional subtle architectural floorplan boxes
      if (optWalls && optWalls.checked) {
        ctx.fillStyle = 'rgba(207, 196, 178, 0.14)';
        ctx.strokeStyle = 'rgba(207, 196, 178, 0.25)';
        ctx.lineWidth = 1;
        for (const [cx, cy, w, h] of layout.boxes) {
          const rx = toCanvasX(cx - w / 2);
          const ry = toCanvasY(cy + h / 2);
          ctx.fillRect(rx, ry, w * s, h * s);
          ctx.strokeRect(rx, ry, w * s, h * s);
        }
      }

      // 2. Accumulated 17 cm brush swath (exact 5 cm brushed cells captured before subsampling)
      if (Array.isArray(layout.brushedCells)) {
        const cellCm = (simData.robot.cellSizeM ?? 0.05) * 100;
        const snap = (v) => Math.round(v * dpr) / dpr;
        ctx.fillStyle = 'rgba(64, 145, 108, 0.36)';
        ctx.beginPath();
        const cells = layout.brushedCells;
        for (let i = 0; i < cells.length; i++) {
          const c = cells[i];
          if (c[2] > frameIdx) break;
          const x0 = snap(toCanvasX((c[0] - 0.5) * cellCm));
          const x1 = snap(toCanvasX((c[0] + 0.5) * cellCm));
          const y0 = snap(toCanvasY((c[1] + 0.5) * cellCm));
          const y1 = snap(toCanvasY((c[1] - 0.5) * cellCm));
          ctx.rect(x0, y0, Math.max(1 / dpr, x1 - x0), Math.max(1 / dpr, y1 - y0));
        }
        ctx.fill();
      } else {
        // Fallback if brushedCells is missing in older JSON: connected brush-width swath
        const brushWidthPx = (simData.robot.brushWidthM * 100) * s;
        const brushOffsetCm = (simData.robot.brushOffsetM ?? -0.046) * 100;
        ctx.save();
        ctx.strokeStyle = 'rgba(64, 145, 108, 0.36)';
        ctx.lineWidth = brushWidthPx;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i <= frameIdx; i++) {
          const f = layout.frames[i];
          if (f[6]) {
            drawing = false;
            continue;
          }
          const bx = toCanvasX(f[1] + brushOffsetCm * Math.cos(f[3]));
          const by = toCanvasY(f[2] + brushOffsetCm * Math.sin(f[3]));
          if (!drawing) {
            ctx.moveTo(bx, by);
            ctx.lineTo(bx, by);
            drawing = true;
          } else {
            ctx.lineTo(bx, by);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      // Cleaning path (solid sage) and return-to-start path (dashed terracotta)
      let hasClean = false;
      ctx.beginPath();
      for (let i = 0; i <= frameIdx; i++) {
        const f = layout.frames[i];
        if (f[6]) break;
        const px = toCanvasX(f[1]), py = toCanvasY(f[2]);
        if (!hasClean) {
          ctx.moveTo(px, py);
          hasClean = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      if (hasClean) {
        ctx.strokeStyle = 'rgba(130, 196, 162, 0.55)';
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      let hasReturn = false;
      ctx.beginPath();
      for (let i = 0; i <= frameIdx; i++) {
        const f = layout.frames[i];
        if (!f[6]) continue;
        if (!hasReturn) {
          const prev = i > 0 ? layout.frames[i - 1] : f;
          ctx.moveTo(toCanvasX(prev[1]), toCanvasY(prev[2]));
          hasReturn = true;
        }
        ctx.lineTo(toCanvasX(f[1]), toCanvasY(f[2]));
      }
      if (hasReturn) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = 'rgba(227, 120, 83, 0.65)';
        ctx.lineWidth = 1.35;
        ctx.stroke();
        ctx.restore();
      }

      // Start dock marker at (0, 0)
      const sx = toCanvasX(0), sy = toCanvasY(0);
      ctx.strokeStyle = 'rgba(227, 120, 83, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(5, 8 * s), 0, Math.PI * 2);
      ctx.stroke();

      // 3. Accumulated crisp lidar wall points (warm ivory)
      ctx.fillStyle = '#F0EAE0';
      const ptSize = Math.max(1.6, Math.min(2.8, 1.4 * s));
      const walls = layout.allWalls;
      for (let i = 0; i < walls.length; i++) {
        const p = walls[i];
        if (p[2] > frameIdx) break;
        ctx.fillRect(toCanvasX(p[0]) - ptSize * 0.5, toCanvasY(p[1]) - ptSize * 0.5, ptSize, ptSize);
      }

      // 4. Current robot pose & lidar sensor offset
      const cur = layout.frames[frameIdx];
      const rx = cur[1], ry = cur[2], yaw = cur[3], hits = cur[7];
      const lidarOffCm = simData.robot.lidarX * 100;
      const lx = rx + lidarOffCm * Math.cos(yaw);
      const ly = ry + lidarOffCm * Math.sin(yaw);
      const lcx = toCanvasX(lx), lcy = toCanvasY(ly);

      // Optional live 360° laser rays
      if (optRays && optRays.checked) {
        ctx.strokeStyle = 'rgba(227, 120, 83, 0.24)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < hits.length; i++) {
          ctx.moveTo(lcx, lcy);
          ctx.lineTo(toCanvasX(hits[i][0]), toCanvasY(hits[i][1]));
        }
        ctx.stroke();

        ctx.fillStyle = 'rgba(227, 120, 83, 0.9)';
        for (let i = 0; i < hits.length; i++) {
          ctx.fillRect(toCanvasX(hits[i][0]) - 1.2, toCanvasY(hits[i][1]) - 1.2, 2.4, 2.4);
        }
      }

      // Optional ±13.5° masked turret pillar sectors at -60°, +60°, 180°
      if (optPillars && optPillars.checked) {
        const maskLen = 115 * s;
        const halfRad = (13.5 * Math.PI) / 180;
        ctx.fillStyle = 'rgba(227, 120, 83, 0.14)';
        ctx.strokeStyle = 'rgba(227, 120, 83, 0.42)';
        ctx.lineWidth = 0.8;
        for (const deg of [-60, 60, 180]) {
          // Canvas Y is flipped relative to world Y, so negate angle
          const centerAngle = -(yaw + (deg * Math.PI) / 180);
          ctx.beginPath();
          ctx.moveTo(lcx, lcy);
          ctx.arc(lcx, lcy, maskLen, centerAngle - halfRad, centerAngle + halfRad);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      // 5. Robot footprint (Ø 34 cm)
      const radPx = (simData.robot.diameter * 50) * s;
      const rcx = toCanvasX(rx), rcy = toCanvasY(ry);

      ctx.fillStyle = '#D9623B';
      ctx.beginPath();
      ctx.arc(rcx, rcy, radPx, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#F5F2EC';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Heading indicator
      ctx.beginPath();
      ctx.moveTo(rcx, rcy);
      ctx.lineTo(rcx + Math.cos(yaw) * radPx, rcy - Math.sin(yaw) * radPx);
      ctx.strokeStyle = '#171614';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Turret dot offset behind wheel axis (-4.6 cm)
      ctx.fillStyle = '#171614';
      ctx.beginPath();
      ctx.arc(lcx, lcy, Math.max(2.5, 4.2 * s), 0, Math.PI * 2);
      ctx.fill();

      updateMetrics(layout, frameIdx);
    }

    function syncPlayBtn() {
      if (!btnPlay) return;
      btnPlay.textContent = running ? 'Pause' : 'Play';
      btnPlay.classList.toggle('is-active', running);
    }

    function setLayout(key) {
      if (!simData || !simData.layouts[key]) return;
      layoutKey = key;
      frameIdx = 0;
      simTime = 0;
      const layout = simData.layouts[key];
      if (seek) {
        seek.max = String(Math.max(0, layout.frames.length - 1));
        seek.value = '0';
      }
      if (elDesc) {
        const extra = layout.note ? ` · ${layout.note}` : '';
        elDesc.textContent = `${layout.description}${extra}`;
      }
      Object.entries(layoutBtns).forEach(([k, btn]) => {
        if (btn) btn.classList.toggle('is-active', k === key);
      });
      if (!prefersReducedMotion) {
        running = true;
        syncPlayBtn();
      }
      draw();
    }

    Object.entries(layoutBtns).forEach(([key, btn]) => {
      if (btn) btn.addEventListener('click', () => setLayout(key));
    });

    speedBtns.forEach(({ speed: sp, el }) => {
      if (!el) return;
      el.addEventListener('click', () => {
        speed = sp;
        speedBtns.forEach((b) => b.el && b.el.classList.toggle('is-active', b.speed === sp));
      });
    });

    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        running = !running;
        if (running && simData) {
          const frames = simData.layouts[layoutKey].frames;
          const lastIdx = frames.length - 1;
          const endTime = frames[lastIdx][0];
          if (frameIdx >= lastIdx || simTime >= endTime) {
            frameIdx = 0;
            simTime = 0;
            if (seek) seek.value = '0';
            draw();
          }
        }
        syncPlayBtn();
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        frameIdx = 0;
        simTime = 0;
        if (seek) seek.value = '0';
        draw();
      });
    }

    if (seek) {
      seek.addEventListener('input', () => {
        if (!simData) return;
        const frames = simData.layouts[layoutKey].frames;
        const lastIdx = frames.length - 1;
        frameIdx = Math.max(0, Math.min(lastIdx, Number(seek.value) || 0));
        simTime = frames[frameIdx][0];
        if (frameIdx >= lastIdx && running) {
          running = false;
          syncPlayBtn();
        }
        draw();
      });
    }

    [optRays, optPillars, optWalls].forEach((el) => {
      if (el) el.addEventListener('change', draw);
    });

    window.addEventListener('resize', draw);

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      io.observe(canvas);
    }

    let last = performance.now();
    function tick(now) {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      if (simData && running && visible) {
        const frames = simData.layouts[layoutKey].frames;
        const lastIdx = frames.length - 1;
        const endTime = frames[lastIdx][0];
        simTime = Math.min(endTime, simTime + dt * speed);
        const nextIdx = simTime >= endTime ? lastIdx : findFrameAtTime(frames, simTime);
        if (nextIdx !== frameIdx) {
          frameIdx = nextIdx;
          if (seek) seek.value = String(frameIdx);
          draw();
        }
        if (simTime >= endTime) {
          if (frameIdx !== lastIdx) {
            frameIdx = lastIdx;
            if (seek) seek.value = String(frameIdx);
            draw();
          }
          running = false;
          syncPlayBtn();
        }
      }
      requestAnimationFrame(tick);
    }

    syncPlayBtn();

    fetch('assets/data/slam-replays.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        simData = data;
        Object.entries(layoutBtns).forEach(([k, btn]) => {
          if (btn && !simData.layouts[k]) btn.style.display = 'none';
        });
        const firstKey = simData.layouts.home ? 'home' : Object.keys(simData.layouts)[0];
        setLayout(firstKey);
        if (!running && simData.layouts[firstKey].frames.length > 1) {
          const frames = simData.layouts[firstKey].frames;
          const lastIdx = frames.length - 1;
          frameIdx = lastIdx;
          simTime = frames[lastIdx][0];
          if (seek) seek.value = String(lastIdx);
          draw();
        }
      })
      .catch((err) => {
        console.error('SLAM replay load failed:', err);
        if (elDesc) elDesc.textContent = 'Could not load simulation data.';
      });

    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlamSim);
  } else {
    initSlamSim();
  }
})();
