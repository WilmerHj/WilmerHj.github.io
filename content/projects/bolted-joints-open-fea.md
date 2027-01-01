<div class="bolt-study">

In [my master's thesis](#thesis), a bonded joint gave the most conservative plate stresses. When I rebuilt the study in CalculiX, I found that changing just the radius of the bonded area could reverse the result.

For this M10 joint, a **13.0 mm bonded radius** brought plate stress within **1–6%** of a frictional contact simulation in an axial bending check. The bonded model also completed the preload and modal analysis in **94 seconds**, compared with **1,065 seconds** for the solid bolt on the same machine using eight threads.

**[Read the full revised report (December 2026) →](bolted-joints/)**

## Where does the clamping force go?

The original model tied the plates together in a narrow ring extending to the edge of the bolt head. The contact pressure plot shows why that assumption matters. Under a preload of 38.2 kN, the plates press against each other well beyond the head.

I estimated the contact radius by spreading the load at 30° through the washer and one plate. Starting at the 7.5 mm head radius and passing through 1.6 mm of washer and 8.46 mm of plate gave a radius of 13.3 mm at the interface. The computed model bonds whole element faces only, so the radius actually tested is 13.0 mm.

*The first figure shows the surfaces coupled to the bolt in orange and the contact pressure between the plates in MPa. The second shows a section through the solid mesh and the von Mises stress after preloading. Grey areas have no stress output.*

## Model setup and mesh quality

I used CalculiX 2.23 to model half the joint by symmetry, fixing one end of the lower plate and leaving the upper plate free. I tied the bolt to the nut without modelling individual threads. After preloading, I locked the faces carrying contact pressure for the modal analysis and left open faces free. Symmetry excludes lateral and torsional modes.

I swept quadratic quadrilaterals into **20-node hexahedra (C3D20)**. The beam, CBUSH and bonded variants share the same underlying plate, washer and nut mesh. The counts below cover the meshed bodies, excluding auxiliary connector and constraint entities.

| Mesh | Nodes | Hexes | Min J ratio |
|---|---:|---:|---:|
| Solid G1 | 34,529 | 6,864 | 0.522 |
| Solid G2 | 47,076 | 9,616 | 0.560 |
| Solid G3 | 90,478 | 19,344 | 0.560 |
| Simplified G1 | 26,454 | 5,200 | 0.660 |
| Simplified G2 | 33,888 | 6,816 | 0.669 |
| Simplified G3 | 65,218 | 13,792 | 0.682 |

For each element I divided the smallest Jacobian determinant by the largest across 27 Gauss points. The table reports the lowest ratio in each mesh. All sampled determinants were positive. This check detects distortion, while the refinement study tests how much the results change.

## Did the plate stresses converge?

I applied the NASA and T43A random vibration spectra in the axial and transverse directions with 1% modal damping and a friction coefficient of 0.2. I tracked the volume-weighted 95th percentile (P95) of RMS von Mises stress within 18 mm of the bolt axis. I excluded a 1.5 mm band around the outer washer and nut edges and, beyond a radius of 12 mm, around the plate interface.

[![Plate stress across three meshes under axial and transverse NASA excitation, with the evaluation region highlighted in blue.](images/BoltedJoints/convergence.png)](images/BoltedJoints/convergence.png)

*Figure 3. The blue region marks where I sampled plate stress. The green curves use the contact footprint from the preloaded solid. Under axial excitation, the largest change in that model occurs between the last two meshes.*

| Plate P95 (MPa) | G1 | G2 | G3 |
|---|---:|---:|---:|
| Solid, NASA axial | 6.603 | 6.669 | 6.840 |
| Solid, NASA transverse | 1.085 | 1.172 | 1.215 |
| Solid, T43A axial | 8.117 | 8.501 | 8.764 |
| Solid, T43A transverse | 0.385 | 0.420 | 0.434 |
| Bonded footprint, NASA axial | 6.452 | 6.514 | 6.925 |

Natural frequencies up to 2 kHz changed by at most **0.39%** from G2 to G3, below the 1% target. Plate stress met the 5% target in 15 of 16 comparisons. The exception was the bonded footprint under NASA axial excitation, which changed by **6.3%** despite ending close to the solid result.

The equivalent radius of the contact patch changed from 13.41 to 13.48 to 13.51 mm. I also ran the **fixed 13.0 mm radius on all three meshes**. From G2 to G3 its plate stress changed by 1.2% under axial excitation and 4.4% under transverse excitation, within the 5% target, although the transverse values did not change monotonically. Predicted life was more sensitive, changing by up to 19%. The percentages above measure successive mesh changes. I did not establish a Grid Convergence Index for this series.

## Comparing the models at the same bending moment

To isolate the effect of contact, I scaled the first bending mode to a section moment of 8.151 N·m in the half-model, corresponding to three standard deviations of its axial response. I then applied the moment in both directions in a static simulation with frictional contact. The table compares **stress amplitudes** using the same P95 convention as above. These values describe one bending check, separate from the broadband RMS results.

| Model | Within 12.2 mm of the bolt axis | Within 18 mm |
|---|---:|---:|
| Solid with frictional contact | 19.3 MPa | 24.8 MPa |
| Solid with locked contact | 15.3 MPa | 23.2 MPa |
| Beam or CBUSH | 16.7 MPa | 24.2 MPa |
| Bonded to 7.5 mm | 37.3 MPa | 35.4 MPa |
| **Bonded to 13.0 mm** | **18.2 MPa** | **24.6 MPa** |
| Bonded to 14.9 mm | 15.7 MPa | 23.3 MPa |

The biggest surprise was the solid model. Locking the contact surfaces for vibration led to a 21% underestimate in the smaller region. Even with the bolt geometry represented in detail, the way the plates could move against each other mattered. The two solid models also differed in their edge radii, so I cannot attribute the entire gap to contact alone.

## Does it hold in the transverse direction?

I then repeated the check for transverse excitation. Under the NASA spectrum, one longitudinal mode near 1,850 Hz carries 97% of the shear force across the joint. I applied its inertia forces, scaled to three standard deviations, in both directions to the solid with frictional and with locked contact, on all three meshes. These meshes have no edge radii.

| P95 relative to frictional contact, fine mesh | Within 12.2 mm | Within 18 mm |
|---|---:|---:|
| Solid with locked contact | 0.87 | 0.89 |
| Bonded to 13.0 mm | 1.00 | 0.99 |
| Beam | 0.97 | 0.97 |
| Bonded to 14.9 mm | 0.84 | 0.85 |
| Bonded to 7.5 mm | 2.25 | 1.73 |

The 13.0 mm bonded area was again closest to frictional contact. The locked solid underestimated the stress by 11–13% on the fine mesh, compared with 21–25% on the coarse one, so the size of that gap has not converged. Between the two finest meshes the frictional result changed by 1.4% within 12.2 mm and 5.5% within 18 mm, the latter just above my 5% target. The check covers only one mode and one load cycle.

## Local refinement at the bolt head

I added the 1 mm under-head fillet from the CAD model and assumed 0.3 mm rounding at selected contact edges. I kept the background mesh fixed and refined the fillet and edges locally. From R1 to R3, target edge sizes were 0.12, 0.07 and 0.04 mm. At the fillet I used 0.25, 0.167 and 0.11 mm. The three meshes contained 61,907, 83,469 and 111,735 nodes. The finest had 23,724 hexes and a minimum Jacobian ratio of 0.514.

[![Mesh close-ups at the bolt head, washer and nut above peak stress plots for preload, frictional contact and locked contact.](images/BoltedJoints/fillet.png)](images/BoltedJoints/fillet.png)

*Figure 4. Follow the blue line for the under-head fillet. Its vibration amplitude stays near 32 MPa with frictional contact (centre) but swings from 103 to 147 to 39 MPa with locked contact (right). The diamonds show a separate test with 0.6 mm edge radii.*

| Peak amplitude (MPa) | R1 | R2 | R3 |
|---|---:|---:|---:|
| Fillet, frictional | 31.8 | 32.8 | 32.0 |
| Fillet, locked | 103 | 147 | 39 |
| Inner washer edge, frictional | 35.9 | 56.7 | 67.5 |
| Hole by nut, frictional | 39.5 | 53.2 | 62.6 |

The fillet amplitude met the 5% refinement target with frictional contact. Locking the faces produced an oscillating peak. The inner washer edge and hole still changed by roughly 19% and 18%, so I left both unresolved. The plate interface received no local refinement and cannot be assessed from this series.

As independent checks, the fine model recovered 38,163 N of the prescribed 38,164 N preload. Plate bending stress 20 mm from the bolt axis stayed within 8% of the hand calculation in both loading directions.

## Friction, fatigue and computation time

Reducing friction from 0.2 to 0.1 raised the solid model's plate P95 by 5–12% and shortened the predicted life at the 95th percentile of damage by 17–37%. I used Dirlik cycle counting with a Goodman mean-stress correction. The sensitivity to friction was often larger than the difference between the beam and bonded models.

[![Solver time versus ranking score and plate stress ratios for the beam and three bonded radii at two friction coefficients.](images/BoltedJoints/tradeoffs.png)](images/BoltedJoints/tradeoffs.png)

*Figure 5. The first two panels compare solver time with scores based on peak and regional results. In the right panel, points left of 1 indicate lower plate stress than the locked solid. Filled markers use a friction coefficient of 0.2 and open markers use 0.1.*

The 14.9 mm radius scored well against the locked solid, but underestimated stress near the hole by 19% in the frictional bending check. That is why I considered the direction of the error alongside the ranking score. The timing comparison covers preload and mode extraction only. The chart uses beam timing for CBUSH and the 13.0 mm timing for the narrow ring.

## Does the radius rule carry over?

I reran the comparison with other plate thicknesses. Before the runs I set a limit: plate P95 within **±10%** of the solid with frictional contact, in both directions and all three evaluation regions.

| Plates, head side / nut side | Bonded radius | Bonded relative to frictional contact | Within limit |
|---|---:|---:|---|
| 8.46 / 8.46 mm (this joint) | 13.3 mm | 0.94–1.01 | Yes |
| 4 / 4 mm | 10.7 mm | 0.88–1.05 | No, one of six values |
| 5 / 12 mm | 11.3 mm | 1.07–1.23 | No |
| 12 / 5 mm | 15.4 mm | 0.63–0.86 | No |

With the thick plate under the head, the rule gave up to **37% too low stress**, which is the unsafe direction. A radius based on the mean plate thickness also failed when I tested it on 6 and 14 mm plates. I ran these joints on one mesh each, so their convergence is untested.

## Which model would I use?

For screening plate stresses in this joint, I would use the 13.0 mm bonded area. For other or unequal plate thicknesses, I would use a solid with frictional contact. I have not tested other bolt sizes or preloads. For bolt forces, I would keep a beam or spring connector. For local stress under the bolt head, I would model the fillet explicitly and allow frictional contact during loading.

The solid model reproduced five measured free-free natural frequencies within 0.8%. One of these modes bends the plates sideways, so I used a full model for it. Local stresses and fatigue life remain simulation estimates. The fine mesh predicted an elastic preload stress of 1,393 MPa at the fillet against a yield strength of 940 MPa, making the fatigue prediction highly sensitive to the assumed mean stress.

</div>
