/* Zero-dependency WebGL 3D CAD viewer for cad/source/preview.mesh.txt (exported as robot-mesh.json). */
(() => {
  'use strict';

  const GROUP_ORDER = ['core', 'bumper', 'bin', 'shell_r', 'shell_l', 'lidar', 'top', 'turret'];
  const EXPLODE_VECTORS = {
    core: [0, 0, 0],
    bumper: [0, 0, 0.24],
    bin: [0, 0, -0.38],
    shell_r: [0.22, 0.14, 0],
    shell_l: [-0.22, 0.14, 0],
    lidar: [0, 0.22, 0],
    top: [0, 0.34, 0],
    turret: [0, 0.48, 0],
  };

  const PRESETS = {
    iso: { yaw: 0.62, pitch: 0.46, dist: 1.88, targetY: 0.02 },
    front: { yaw: 0.0, pitch: 0.10, dist: 1.72, targetY: 0.0 },
    rear: { yaw: Math.PI, pitch: 0.18, dist: 1.78, targetY: 0.0 },
    top: { yaw: 0.0, pitch: 1.48, dist: 1.84, targetY: 0.0 },
    bottom: { yaw: 0.42, pitch: -1.32, dist: 1.86, targetY: 0.0 },
  };

  const VERT_SRC = `
    attribute vec3 aPos;
    attribute vec3 aNormal;
    attribute vec3 aColor;

    uniform mat4 uProj;
    uniform mat4 uView;
    uniform vec3 uOffset;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;

    void main() {
      vec3 pos = aPos + uOffset;
      vWorldPos = pos;
      vNormal = aNormal;
      vColor = aColor;
      gl_Position = uProj * uView * vec4(pos, 1.0);
    }
  `;

  const FRAG_SRC = `
    precision mediump float;

    varying vec3 vNormal;
    varying vec3 vColor;
    varying vec3 vWorldPos;

    uniform vec3 uCamPos;

    void main() {
      vec3 N = normalize(vNormal);
      if (!gl_FrontFacing) N = -N;
      vec3 V = normalize(uCamPos - vWorldPos);

      // Studio lighting tailored for matte PETG & metallic internals
      vec3 keyDir = normalize(vec3(0.55, 0.82, 0.62));
      vec3 fillDir = normalize(vec3(-0.75, 0.35, 0.45));
      vec3 rimDir = normalize(vec3(-0.25, 0.55, -0.82));

      float keyDiff = max(dot(N, keyDir), 0.0);
      float fillDiff = max(dot(N, fillDir), 0.0);
      float rimPow = pow(1.0 - max(dot(N, V), 0.0), 3.0) * max(dot(N, rimDir), 0.0);

      // Hemisphere ambient (warm overhead softbox + subtle dark floor bounce)
      float hemi = N.y * 0.5 + 0.5;
      vec3 ambient = mix(vec3(0.16, 0.15, 0.14), vec3(0.36, 0.34, 0.31), hemi);

      vec3 H = normalize(keyDir + V);
      float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.14;

      vec3 color = vColor * (ambient + keyDiff * vec3(0.86, 0.82, 0.77) + fillDiff * vec3(0.30, 0.33, 0.38))
                 + vec3(0.96, 0.91, 0.84) * spec
                 + vec3(0.92, 0.62, 0.48) * rimPow * 0.22;

      // Subtle gamma polish
      color = color / (color + vec3(0.92));
      color = pow(max(color, vec3(0.0)), vec3(0.92));
      gl_FragColor = vec4(color * 1.38, 1.0);
    }
  `;

  function compileShader(gl, type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error(`Shader error: ${log}`);
    }
    return sh;
  }

  function createProgram(gl) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(`Program link error: ${gl.getProgramInfoLog(prog)}`);
    }
    return prog;
  }

  function perspective(fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, (2 * far * near) * nf, 0,
    ]);
  }

  function lookAt(eye, target, up) {
    let zx = eye[0] - target[0];
    let zy = eye[1] - target[1];
    let zz = eye[2] - target[2];
    let len = Math.hypot(zx, zy, zz) || 1;
    zx /= len; zy /= len; zz /= len;

    let xx = up[1] * zz - up[2] * zy;
    let xy = up[2] * zx - up[0] * zz;
    let xz = up[0] * zy - up[1] * zx;
    len = Math.hypot(xx, xy, xz);
    if (len < 1e-6) {
      xx = 1; xy = 0; xz = 0;
    } else {
      xx /= len; xy /= len; xz /= len;
    }

    const yx = zy * xz - zz * xy;
    const yy = zz * xx - zx * xz;
    const yz = zx * xy - zy * xx;

    return new Float32Array([
      xx, yx, zx, 0,
      xy, yy, zy, 0,
      xz, yz, zz, 0,
      -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
      -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
      -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
      1,
    ]);
  }

  function buildGeometry(meshData) {
    const { center, scale } = meshData.bounds;
    const cx = center[0], cy = center[1], cz = center[2];
    const invScale = 1.0 / (scale || 1);

    // Pre-allocate exact float count (9 floats per vertex, 3 vertices per tri)
    let totalTris = 0;
    for (const g of GROUP_ORDER) totalTris += (meshData.groupTriangles[g] || 0);
    const interleaved = new Float32Array(totalTris * 27);
    const ranges = {};
    const groupCursors = {};
    let vertCursor = 0;
    for (const g of GROUP_ORDER) {
      const count = (meshData.groupTriangles[g] || 0) * 3;
      ranges[g] = { start: vertCursor, count };
      groupCursors[g] = vertCursor * 9;
      vertCursor += count;
    }

    for (const part of meshData.parts) {
      const pts = part.points;
      const vLen = pts.length / 3;
      const vx = new Float32Array(vLen);
      const vy = new Float32Array(vLen);
      const vz = new Float32Array(vLen);
      let px = 0, py = 0, pz = 0;
      for (let i = 0, j = 0; i < pts.length; i += 3, j++) {
        px += pts[i];
        py += pts[i + 1];
        pz += pts[i + 2];
        vx[j] = px;
        vy[j] = py;
        vz[j] = pz;
      }

      const corners = part.corners;
      const idxArr = new Int32Array(corners.length);
      let curIdx = 0;
      for (let i = 0; i < corners.length; i++) {
        curIdx += corners[i];
        idxArr[i] = curIdx;
      }

      for (const copy of part.copies) {
        const g = GROUP_ORDER.includes(copy.group) ? copy.group : 'core';
        let out = groupCursors[g];
        const m = copy.matrix;
        const cInt = copy.color >>> 0;
        const r = ((cInt >> 16) & 255) / 255;
        const gr = ((cInt >> 8) & 255) / 255;
        const b = (cInt & 255) / 255;

        for (let i = 0; i < idxArr.length; i += 3) {
          const i0 = idxArr[i], i1 = idxArr[i + 1], i2 = idxArr[i + 2];

          const a0 = m[0] * vx[i0] + m[4] * vy[i0] + m[8] * vz[i0] + m[12];
          const b0 = m[1] * vx[i0] + m[5] * vy[i0] + m[9] * vz[i0] + m[13];
          const c0 = m[2] * vx[i0] + m[6] * vy[i0] + m[10] * vz[i0] + m[14];
          const x0 = (a0 - cx) * invScale, y0 = (c0 - cz) * invScale, z0 = -(b0 - cy) * invScale;

          const a1 = m[0] * vx[i1] + m[4] * vy[i1] + m[8] * vz[i1] + m[12];
          const b1 = m[1] * vx[i1] + m[5] * vy[i1] + m[9] * vz[i1] + m[13];
          const c1 = m[2] * vx[i1] + m[6] * vy[i1] + m[10] * vz[i1] + m[14];
          const x1 = (a1 - cx) * invScale, y1 = (c1 - cz) * invScale, z1 = -(b1 - cy) * invScale;

          const a2 = m[0] * vx[i2] + m[4] * vy[i2] + m[8] * vz[i2] + m[12];
          const b2 = m[1] * vx[i2] + m[5] * vy[i2] + m[9] * vz[i2] + m[13];
          const c2 = m[2] * vx[i2] + m[6] * vy[i2] + m[10] * vz[i2] + m[14];
          const x2 = (a2 - cx) * invScale, y2 = (c2 - cz) * invScale, z2 = -(b2 - cy) * invScale;

          const ux = x1 - x0, uy = y1 - y0, uz = z1 - z0;
          const wx = x2 - x0, wy = y2 - y0, wz = z2 - z0;
          let nx = uy * wz - uz * wy;
          let ny = uz * wx - ux * wz;
          let nz = ux * wy - uy * wx;
          const nLen = Math.hypot(nx, ny, nz);
          if (nLen > 1e-12) {
            nx /= nLen; ny /= nLen; nz /= nLen;
          } else {
            nx = 0; ny = 1; nz = 0;
          }

          interleaved[out++] = x0; interleaved[out++] = y0; interleaved[out++] = z0;
          interleaved[out++] = nx; interleaved[out++] = ny; interleaved[out++] = nz;
          interleaved[out++] = r;  interleaved[out++] = gr; interleaved[out++] = b;

          interleaved[out++] = x1; interleaved[out++] = y1; interleaved[out++] = z1;
          interleaved[out++] = nx; interleaved[out++] = ny; interleaved[out++] = nz;
          interleaved[out++] = r;  interleaved[out++] = gr; interleaved[out++] = b;

          interleaved[out++] = x2; interleaved[out++] = y2; interleaved[out++] = z2;
          interleaved[out++] = nx; interleaved[out++] = ny; interleaved[out++] = nz;
          interleaved[out++] = r;  interleaved[out++] = gr; interleaved[out++] = b;
        }
        groupCursors[g] = out;
      }
    }

    return { bufferData: interleaved, ranges, totalTris };
  }

  function showFallback(canvas, loadingEl, msg) {
    if (loadingEl) loadingEl.classList.add('is-hidden');
    const img = document.createElement('img');
    img.src = 'assets/engineering/oversikt.png';
    img.alt = msg || 'CAD overview of the robot vacuum';
    img.className = 'viewer-fallback';
    canvas.replaceWith(img);
  }

  function initViewer() {
    const canvas = document.getElementById('viewer-canvas');
    if (!canvas) return;
    const loadingEl = document.getElementById('viewer-loading');
    const statsEl = document.getElementById('viewer-stats');
    const explodeSlider = document.getElementById('explode-slider');
    const explodeVal = document.getElementById('explode-val');
    const btnOpenShell = document.getElementById('btn-open-shell');
    const btnAutoRotate = document.getElementById('btn-autorotate');
    const btnResetView = document.getElementById('btn-reset-view');
    const btnZoomIn = document.getElementById('viewer-zoom-in');
    const btnZoomOut = document.getElementById('viewer-zoom-out');

    const gl = canvas.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: true });
    if (!gl) {
      showFallback(canvas, loadingEl, 'WebGL unavailable — showing CAD overview image');
      return;
    }

    let program;
    try {
      program = createProgram(gl);
    } catch (err) {
      console.error(err);
      showFallback(canvas, loadingEl, 'Could not start 3D viewer');
      return;
    }

    const locPos = gl.getAttribLocation(program, 'aPos');
    const locNormal = gl.getAttribLocation(program, 'aNormal');
    const locColor = gl.getAttribLocation(program, 'aColor');
    const uProj = gl.getUniformLocation(program, 'uProj');
    const uView = gl.getUniformLocation(program, 'uView');
    const uOffset = gl.getUniformLocation(program, 'uOffset');
    const uCamPos = gl.getUniformLocation(program, 'uCamPos');

    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = {
      yaw: PRESETS.iso.yaw,
      pitch: PRESETS.iso.pitch,
      dist: PRESETS.iso.dist,
      targetY: PRESETS.iso.targetY,
      targetYaw: PRESETS.iso.yaw,
      targetPitch: PRESETS.iso.pitch,
      targetDist: PRESETS.iso.dist,
      targetTargetY: PRESETS.iso.targetY,
      explode: 0,
      targetExplode: 0,
      shellLifted: false,
      autoRotate: !prefersReducedMotion,
      dragging: false,
      visible: true,
      dirty: true,
      ready: false,
      ranges: null,
      vbo: null,
      lastX: 0,
      lastY: 0,
      pinchDist: null,
    };

    const presetButtons = {
      iso: document.getElementById('cam-iso'),
      front: document.getElementById('cam-front'),
      bottom: document.getElementById('cam-bottom'),
      top: document.getElementById('cam-top'),
      rear: document.getElementById('cam-rear'),
    };

    function setActivePreset(name) {
      Object.entries(presetButtons).forEach(([k, el]) => {
        if (el) el.classList.toggle('is-active', k === name);
      });
    }

    function applyPreset(name) {
      const p = PRESETS[name];
      if (!p) return;
      // Keep yaw delta shortest-path
      let delta = ((p.yaw - state.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      state.targetYaw = state.yaw + delta;
      state.targetPitch = p.pitch;
      state.targetDist = p.dist;
      state.targetTargetY = p.targetY;
      setActivePreset(name);
      state.dirty = true;
    }

    function syncExplodeUI(pct) {
      if (explodeSlider) explodeSlider.value = String(pct);
      if (explodeVal) explodeVal.textContent = `${pct}%`;
    }

    Object.entries(presetButtons).forEach(([name, btn]) => {
      if (!btn) return;
      btn.addEventListener('click', () => {
        state.autoRotate = false;
        if (btnAutoRotate) btnAutoRotate.classList.remove('is-active');
        applyPreset(name);
      });
    });

    if (explodeSlider) {
      explodeSlider.addEventListener('input', () => {
        const pct = Number(explodeSlider.value);
        state.targetExplode = pct / 100;
        state.shellLifted = pct >= 90;
        if (btnOpenShell) {
          btnOpenShell.classList.toggle('is-active', state.shellLifted);
          btnOpenShell.textContent = state.shellLifted ? 'Close shell' : 'Lift shell';
        }
        if (explodeVal) explodeVal.textContent = `${pct}%`;
        state.dirty = true;
      });
    }

    if (btnOpenShell) {
      btnOpenShell.addEventListener('click', () => {
        state.shellLifted = !state.shellLifted;
        const pct = state.shellLifted ? 100 : 0;
        state.targetExplode = pct / 100;
        syncExplodeUI(pct);
        btnOpenShell.classList.toggle('is-active', state.shellLifted);
        btnOpenShell.textContent = state.shellLifted ? 'Close shell' : 'Lift shell';
        state.targetTargetY = state.shellLifted ? 0.14 : 0.02;
        state.targetDist = state.shellLifted ? 2.22 : PRESETS.iso.dist;
        state.dirty = true;
      });
    }

    if (btnAutoRotate) {
      btnAutoRotate.classList.toggle('is-active', state.autoRotate);
      btnAutoRotate.addEventListener('click', () => {
        state.autoRotate = !state.autoRotate;
        btnAutoRotate.classList.toggle('is-active', state.autoRotate);
        state.dirty = true;
      });
    }

    if (btnResetView) {
      btnResetView.addEventListener('click', () => {
        state.shellLifted = false;
        state.targetExplode = 0;
        syncExplodeUI(0);
        if (btnOpenShell) {
          btnOpenShell.classList.remove('is-active');
          btnOpenShell.textContent = 'Lift shell';
        }
        applyPreset('iso');
      });
    }

    if (btnZoomIn) {
      btnZoomIn.addEventListener('click', () => {
        state.targetDist = Math.max(1.05, state.targetDist - 0.24);
        state.dirty = true;
      });
    }
    if (btnZoomOut) {
      btnZoomOut.addEventListener('click', () => {
        state.targetDist = Math.min(3.4, state.targetDist + 0.24);
        state.dirty = true;
      });
    }

    // Pointer orbit dragging (never steals normal vertical wheel scrolling!)
    canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      state.dragging = true;
      state.autoRotate = false;
      if (btnAutoRotate) btnAutoRotate.classList.remove('is-active');
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      setActivePreset(null);
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!state.dragging) return;
      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.targetYaw -= dx * 0.0085;
      state.targetPitch = Math.max(-1.48, Math.min(1.52, state.targetPitch + dy * 0.0075));
      state.dirty = true;
    });

    const endDrag = (e) => {
      if (!state.dragging) return;
      state.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    };
    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);

    // Optional Shift+wheel zoom without hijacking regular page scrolling
    canvas.addEventListener('wheel', (e) => {
      if (!e.shiftKey && !e.ctrlKey) return;
      e.preventDefault();
      state.targetDist = Math.max(1.05, Math.min(3.4, state.targetDist + e.deltaY * 0.0018));
      state.dirty = true;
    }, { passive: false });

    // Touch pinch zoom
    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        state.pinchDist = Math.hypot(dx, dy);
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && state.pinchDist) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const d = Math.hypot(dx, dy);
        state.targetDist = Math.max(1.05, Math.min(3.4, state.targetDist - (d - state.pinchDist) * 0.004));
        state.pinchDist = d;
        state.dirty = true;
      }
    }, { passive: true });
    canvas.addEventListener('touchend', () => { state.pinchDist = null; }, { passive: true });

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        state.dirty = true;
      }
    }
    window.addEventListener('resize', resize);

    function render() {
      if (!state.ready) return;
      resize();
      const aspect = canvas.width / Math.max(1, canvas.height);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LESS);
      // Mirrored CAD parts (wing_l, shell_l, bumper_l) have reversed winding; shade both sides cleanly.
      gl.disable(gl.CULL_FACE);

      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, state.vbo);
      const stride = 36;
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(locNormal);
      gl.vertexAttribPointer(locNormal, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(locColor);
      gl.vertexAttribPointer(locColor, 3, gl.FLOAT, false, stride, 24);

      const cp = Math.cos(state.pitch);
      const camPos = [
        Math.sin(state.yaw) * cp * state.dist,
        state.targetY + Math.sin(state.pitch) * state.dist,
        Math.cos(state.yaw) * cp * state.dist,
      ];
      const proj = perspective(0.62, aspect, 0.08, 20.0);
      const view = lookAt(camPos, [0, state.targetY, 0], [0, 1, 0]);

      gl.uniformMatrix4fv(uProj, false, proj);
      gl.uniformMatrix4fv(uView, false, view);
      gl.uniform3fv(uCamPos, camPos);

      const e = state.explode;
      for (const g of GROUP_ORDER) {
        const range = state.ranges[g];
        if (!range || range.count === 0) continue;
        const vec = EXPLODE_VECTORS[g];
        gl.uniform3f(uOffset, vec[0] * e, vec[1] * e, vec[2] * e);
        gl.drawArrays(gl.TRIANGLES, range.start, range.count);
      }
    }

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (state.ready && state.visible) {
        if (state.autoRotate && !state.dragging) {
          state.targetYaw += dt * 0.24;
          state.dirty = true;
        }
        const damp = 1 - Math.exp(-dt * 9.0);
        const moving =
          Math.abs(state.targetYaw - state.yaw) > 0.0005 ||
          Math.abs(state.targetPitch - state.pitch) > 0.0005 ||
          Math.abs(state.targetDist - state.dist) > 0.0005 ||
          Math.abs(state.targetTargetY - state.targetY) > 0.0005 ||
          Math.abs(state.targetExplode - state.explode) > 0.0005;

        if (moving) {
          state.yaw += (state.targetYaw - state.yaw) * damp;
          state.pitch += (state.targetPitch - state.pitch) * damp;
          state.dist += (state.targetDist - state.dist) * damp;
          state.targetY += (state.targetTargetY - state.targetY) * damp;
          state.explode += (state.targetExplode - state.explode) * damp;
          state.dirty = true;
        }
        if (state.dirty) {
          render();
          state.dirty = false;
        }
      }
      requestAnimationFrame(tick);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        state.visible = entries[0].isIntersecting;
        if (state.visible) state.dirty = true;
      }, { threshold: 0.05 });
      io.observe(canvas);
    }

    // Expose safe debug/QA hook
    window.__robotViewer = {
      setExplode(pct) {
        const clamped = Math.max(0, Math.min(100, pct));
        state.targetExplode = clamped / 100;
        state.explode = state.targetExplode;
        state.shellLifted = clamped >= 90;
        syncExplodeUI(clamped);
        state.dirty = true;
        render();
      },
      setPreset: applyPreset,
    };

    fetch('assets/data/robot-mesh.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const built = buildGeometry(data);
        const vbo = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
        gl.bufferData(gl.ARRAY_BUFFER, built.bufferData, gl.STATIC_DRAW);
        state.vbo = vbo;
        state.ranges = built.ranges;
        state.ready = true;
        state.dirty = true;
        if (statsEl) {
          statsEl.textContent = `${built.totalTris.toLocaleString('en-US')} triangles · ${data.parts.length} CAD objects · preview.mesh.txt`;
        }
        if (loadingEl) loadingEl.classList.add('is-hidden');
        render();
      })
      .catch((err) => {
        console.error('3D mesh load failed:', err);
        showFallback(canvas, loadingEl, 'Could not load 3D mesh');
      });

    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initViewer);
  } else {
    initViewer();
  }
})();
