In [my master's thesis](#thesis), a bonded joint gave the most conservative plate stresses. When I rebuilt the study in CalculiX, I found that changing just the radius of the bonded area could reverse the result.

For this M10 joint, a **13.3 mm bonded radius** brought plate stress within **1–6%** of a frictional contact simulation in an axial bending check. The bonded model also completed the preload and modal analysis in **94 seconds**, compared with **1,065 seconds** for the solid bolt on the same machine using eight threads.

## Where does the clamping force go?

The original model tied the plates together in a narrow ring extending to the edge of the bolt head. The contact pressure plot shows why that assumption matters. Under a preload of 38.2 kN, the plates press against each other well beyond the head.

I estimated the contact radius by spreading the load at 30° through the washer and one plate. Starting at the 7.5 mm head radius and passing through 1.6 mm of washer and 8.46 mm of plate gave a radius of 13.3 mm at the interface.

*The first figure shows the surfaces coupled to the bolt in orange and the contact pressure between the plates in MPa. The second shows a section through the solid mesh and the von Mises stress after preloading. Grey areas have no stress output.*

## Comparing the models at the same bending moment

I compared a solid bolt, a beam, a CBUSH spring connector and three bonded areas. For the axial vibration check, I scaled the first bending mode to the same section moment as a static frictional contact simulation. I used the volume-weighted 95th percentile of von Mises stress in the plates, excluding contact edges where peak values changed with mesh refinement.

| Model | Within 12.2 mm of the bolt axis | Within 18 mm |
|---|---:|---:|
| Solid with frictional contact | 19.3 MPa | 24.8 MPa |
| Solid with locked contact | 15.3 MPa | 23.2 MPa |
| Beam or CBUSH | 16.7 MPa | 24.2 MPa |
| Bonded to 7.5 mm | 37.3 MPa | 35.4 MPa |
| **Bonded to 13.3 mm** | **18.2 MPa** | **24.6 MPa** |
| Bonded to 14.9 mm | 15.7 MPa | 23.3 MPa |

The biggest surprise was the solid model. Locking the contact surfaces for vibration led to a 21% underestimate in the smaller region. Even with the bolt geometry represented in detail, the way the plates could move against each other mattered. The two solid models also differed in their edge radii, so I cannot attribute the entire gap to contact alone.

## Which model would I use?

For screening plate stresses in this joint, I would use the 13.3 mm bonded area. For bolt forces, I would keep a beam or spring connector. For local stress under the bolt head, I would model the fillet explicitly and allow frictional contact during loading.

The solid model reproduced four measured free-free natural frequencies within 0.6%. Local stresses and fatigue life remain simulation estimates. The elastic preload stress at the fillet exceeded yield, making the fatigue prediction highly sensitive to the assumed mean stress. I would test the radius rule under transverse loading and on other joint sizes before applying it more broadly.
