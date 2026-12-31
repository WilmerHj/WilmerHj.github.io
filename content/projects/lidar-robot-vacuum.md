<div class="robot-study">

<p><a class="showcase-cta" href="robot-vacuum/index.html">Open Interactive 3D CAD &amp; Lidar-SLAM Showcase ↗</a></p>

A home-buildable 360° lidar-SLAM robot vacuum designed from scratch around a **Raspberry Pi 5**, a deterministic **ESP32-S3** safety core, and a flame-retardant **UL 94 V-0 PETG** chassis printable on a standard 256 × 256 mm build plate.

Mechanical CAD, 31 printable 3MF files, structural FEA cross-checks, thermal network modeling, ESP32-S3 firmware, a full ROS 2 Jazzy package, and a self-contained Python coverage simulator are complete and verified in software. **No physical hardware has been built or floor-tested yet** — eleven printed parts remain intentionally held until purchased components are measured. Full CAD, firmware, and ROS 2 source code reside in a private repository.

## AI as an engineering tool

Nearly all of the hands-on work was done by AI. I used **Claude Code** and **Codex**, and the CAD, FEA and code were all produced through prompting.

- **My role:** deciding what should be done, delegating the tasks and reviewing the work.
- **Verification:** I run FEA in external programs and have Claude Code and Codex cross-review each other's work.

The project shows how I use AI as an engineering tool to take a multidisciplinary product from a blank sheet to a design that is verified in software.

## Mechanical packaging & 3D printing

The enclosure packages a Ø 340 × 115 mm body (~4.0 kg estimated mass, 240 mm wheel track, Ø 66 × 18 mm drive wheels) into **31 validated 3MF parts** sized for 256 × 256 mm printers (~53 h estimated print time on a Bambu Lab H2S):

- **20 UL 94 V-0 PETG parts (~1.54 kg)** surrounding the 4S2P battery bay, power and controller boards, charge port, motor mounts, air hood, and wheel-protecting skid shoes.
- **11 standard PETG parts (~0.65 kg)** for the split bumper halves, rear chassis, lidar deck, 100%-infill turret cap, dustbin, brush guard, and recessed camera mount.
- **Serviceability:** unbolting the top service hatch (`lid.3mf`) exposes the PTC fuse board, XT30 disconnect, main switch, and front sensor board without flipping the robot. The keyed 4-pin XLR charge jack sits on a replaceable plate (`charge_plate.3mf`) prepared for a future USB-C PD upgrade.
- **Fastening & magnets:** 66× M3 heat-set inserts plus four embedded N42 neodymium magnets (10 × 3 mm, ~6–7 N per pair) latching the slide-out dustbin via scheduled print pauses at 50.2 mm and 45.6 mm.
- **Controlled release:** 11 parts (`module`, `belt_cover`, `brush_guard`, `motor_hood`, `center_rear`, `bin`, `wing_l`, `wing_r`, `fan_bracket`, `center_front`, and `shell_l`) are held pending physical measurement of the brush module, magnets, blower, battery pack, main switch, and M3 head clearance.

## Structural FEA (80 kg step load) & thermal analysis

All load-bearing parts were sized for an **80 kg (800 N) accidental step load** targeting a safety factor of **SF ≥ 1.5**, with key sections cross-checked against Gmsh and CalculiX 2.21.

[![Von Mises stress distribution in the initial turret cap under an 800 N point load.](robot-vacuum/assets/engineering/kapa-spanning.png)](robot-vacuum/assets/engineering/kapa-spanning.png)

*Figure 1. Initial turret cap FEA under an 800 N point load. Peak stress and deflection drove the move to a 6 mm thick cap at 100% infill and wider support pillars.*

| Component / load case | Result | Target / note |
|---|---:|---|
| Turret cap (6 mm, 100% infill, 800 N) | **0.74 mm** deflection | ≤ 1.1 mm limit (2.2 mm gap to lidar) |
| Drive-wheel axles (with 4 skid shoes) | **~90 MPa** | Reduced from ~750 MPa once tires compress 4 mm |
| Rear bulkhead (`center_rear`, 6 walls) | **SF 1.68** | One-sided 80 kg load after opening M3 brush bores |
| Top lid (CalculiX 2.21 cross-check) | **SF 1.79–1.94** | Verified independently against analytical model |
| Outer shell (CalculiX 2.21 cross-check) | **SF 1.60** | ≥ 1.5 target |
| Rear deck / front pillar / skid shoes | **SF 1.78 / 1.54–2.84 / 2.98** | Under-turret bulkhead: SF 5.98 |

Poor inter-layer print adhesion could still crack structural PETG near ~42 kg (0.52× of 80 kg), so final parts require proper print orientation, dry filament, and load testing before floor use.

[![Horizontal CAD cross-section at z = 47 mm used for the thermal network model.](robot-vacuum/assets/engineering/varme-snitt.png)](robot-vacuum/assets/engineering/varme-snitt.png)

*Figure 2. Horizontal CAD section at z = 47 mm (front at bottom) used to build the lumped thermal network: central 4S2P battery, Pi 5 and ESP32-S3 controller boards on opposite wings, and radial blower with HEPA cassette at the rear.*

[![CAD view of the 25 mm brush-motor cooling fan, air hood, DS18B20 mounts, and standoff-mounted PTC fuse board.](robot-vacuum/assets/engineering/borstmotor-kylning.png)](robot-vacuum/assets/engineering/borstmotor-kylning.png)

*Figure 3. Dedicated 25 mm cooling fan and air hood added to the brush motor, alongside DS18B20 temperature-probe mounts and a standalone PTC fuse board held ≥ 4 mm off plastic.*

- **Chassis cooling:** adding a 40 mm Noctua NF-A4x20 5 V PWM fan reduced modeled Raspberry Pi 5 temperature from **~77 °C to ~54 °C** during sustained operation.
- **Brush-motor cooling:** a separate 25 mm axial fan and printed air hood lowered modeled brush-motor temperature from **~62 °C to ~51 °C**.
- **Airflow upgrade:** expanding the rear filter cassette to a **70 × 46 × 7 mm HEPA** element quadrupled filter area (estimated 4–7 l/s airflow with a target 4S BLDC blower > 739 Pa at 10 l/s).

## Dual-compute architecture & hardware-enforced safety

Rather than trusting Linux or ROS 2 for safety-critical stops, the electronics split strictly across two processors linked by a **115,200 baud, 16-byte CRC-16/CCITT-FALSE UART protocol (`RV v1`)**:

- **Raspberry Pi 5 (8 GB, Ubuntu 24.04, ROS 2 Jazzy):** runs the LDROBOT STL-19P lidar driver (`/dev/ttyAMA2`), turret-pillar mask (`±13.5°` at −60°, +60°, and 180°), `ekf_filter_node`, `slam_toolbox`, Nav2 (capped at 0.15 m/s), adaptive lane planning (15 cm spacing), and a token-protected local web UI (`:8080`).
- **ESP32-S3-DevKitC-1-N16R8 (100 Hz control loop, 200 ms watchdog):** drives 4× Pololu 4035 (DRV8874) motor drivers at 25 kHz PWM, reads 7× VL53L4CD cliff sensors (3 front incl. center sensor for ≥ 23 mm margin to the caster at 0.15 m/s, 2 side, 2 rear), 4× IP67 Panasonic ASQ10417 bumper switches, mandatory BNO085 IMU heading/tilt, and 3–5× DS18B20 probes. Firmware supports A/B UART-OTA with automatic rollback, locked behind a 3 s hold on the physical start button.
- **Hardware power interlock:** a round DC-rated selector switch (`RA1-1D-DC-2-B-4`, 10 A / 28 V DC) physically separates *Run* and *Off / Charge* modes. In *Run*, a hold latch drives a Pololu 2815 switch and cuts battery power on deep under-voltage; in *Off / Charge*, the 16.8 V and 5 V rails drop to 0 V and only the 5 A fuse reaches the keyed **4-pin Neutrik XLR jack (`NC4FD-LX`)**. Five PTC fuses mount ≥ 4 mm off plastic.

### Battery-side current budget at 13.0 V

| Load | Typical | Peak, brief |
|---|---:|---:|
| Raspberry Pi 5 | 0.9 A | 2.1 A |
| Lidar, ESP32-S3, sensors, cooling fans | 0.3 A | 0.3 A |
| Suction blower (BLDC) | 2.0 A | 3.1 A |
| Drive motors (×2) | 0.8 A | 4.2 A |
| Main brush | 0.4 A | 2.1 A |
| Side brush | 0.2 A | 0.7 A |
| **Total** | **4.6 A (~60 W)** | **12.5 A** |

Typical draw corresponds to ~56 minutes modeled runtime on a 55.5 Wh 4S2P pack (≥ 10 A continuous / 15 A for 2 s rating required). Reaching peak requires every motor stalling simultaneously — the ESP32 cuts stalled motors after 1 s before the 10 A fuse normally opens.

## Lidar-SLAM & coverage simulation

Three complete adaptive runs from the Python simulator (`vacuum_sim`) feed [the live browser replay](robot-vacuum/index.html#simulation). The simulated robot sees only wheel odometry, IMU heading, and lidar rays offset 4.6 cm behind the drive axle, and every exact 5 cm brushed cell is exported prior to frame subsampling.

| Scenario | Simulated time | Brushed area | Open floor covered | Return error at start |
|---|---:|---:|---:|---:|
| Two rooms with doorway | 619 s | 7.795 m² | 75.7% | 2.2 cm |
| Studio with furniture leg | 180 s | 2.313 m² | 68.2% | 2.5 cm |
| Two rooms + noise & slip* | 616 s | 7.790 m² | 76.4% | 5.6 cm |

*\*Reproducible IMU/lidar Gaussian noise, 2% scan dropout, and 2% wheel slip.*

## Design reviews & next steps before hardware testing

Two internal reviews (Dec 29 and Dec 31, 2026) resolved five high-priority risks before purchasing hardware: switching cliff sensors to **VL53L4CD** with a front-center sensor and shifting the caster rearward at **0.15 m/s** max speed, replacing the original charge connector with a keyed **4-pin XLR** on a replaceable plate, enforcing under-voltage hardware latch cutoff **< 10 V at boot**, making the **BNO085 IMU** mandatory before arming, and selecting a **DC-rated 10 A / 28 V DC** main selector switch.

Remaining work before the first physical floor run:
- Finalize supplier confirmation for the IEC 62133-2 / UN 38.3 4S2P battery pack and continuous 16.8 V BLDC blower (> 739 Pa @ 10 l/s).
- Print fit coupons (`fit_rigid`, `fit_7mm`, `charge_plate`, `trial.stl`), measure real components, and release the 11 held CAD parts in one consolidated update.
- Bench-test VL53L4CD behind acrylic over drop edges, ASQ10417 switch travel, hold-latch cutoff, actual stopping distance at 0.15 m/s, ESP-IDF 5.5.7 build + UART-OTA rollback, and current limits on blocks before any unattended or staircase-adjacent operation.

</div>
