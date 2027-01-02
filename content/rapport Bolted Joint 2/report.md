<a id="top"></a>

# Guidelines for Resource Efficient Finite Element Analysis of Bolted Joints under Random Vibration Fatigue

**Revised version, January 2027**

Based on the master's thesis by Wilmer Hjulström, Blekinge Institute of Technology, May 2026 \[[51](#ref-51)\].

> **This is not the published thesis.** It is a corrected version, written after the study was rebuilt with open-source software. It has not been examined or approved by Blekinge Institute of Technology. The published original is available in DiVA \[[51](#ref-51)\]. The new calculations and the revision of the text were made with AI assistance (Claude). Appendix [F](#app-changes) lists what has been changed and why. "The original thesis" always means the published version, and "this thesis" means this revised version.

*A practical engineering model is not the most detailed model available, but the simplest model that still answers the right question with sufficient confidence.*

<a id="h-Abstract"></a>

## Abstract

**Background.** Predicting random-vibration fatigue in bolted joints is challenging. Industry standards provide analytical frameworks, but they lack systematic guidance on how to represent the bolt in a finite element (FE) model. Fully threaded 3D models become prohibitive in large assemblies, so engineers must simplify, yet it remains unclear when specific simplifications are acceptable.

**Objectives.** This work develops practical guidelines for selecting bolt modeling strategies in random vibration fatigue analysis, balancing accuracy against computational cost.

**Methods.** The study combines a literature review with a comparative computational experiment. Four representations of a single M10 joint (bonded surface, beam, CBUSH spring, and a threadless solid reference) were analyzed in CalculiX with a linear vibration analysis around the preloaded contact state, two vibration profiles (NASA-STD-7001B and MIL-STD-810G T43A), and two loading directions. All models used the same solver, plate mesh, preload, and evaluation region. The main measure was the volume-weighted 95th percentile of the RMS von Mises stress in the clamped members. The reference was itself tested against a solution with real frictional contact, for axial loading and, for one mode, for transverse loading.

**Results.** The bonded model gave plate stresses 5-11 % above the solid when the plates were bonded over the pressure cone from the bolt head, at about one eleventh of the solver time. The same method bonded only in a narrow ring, as in the original thesis, gave 49-99 % too high stress. The beam and CBUSH models were 1-8 % above the solid. The beam saved 22 % of the solver time. Its time also served as the estimate for CBUSH. Lowering the friction coefficient from 0.2 to 0.1 changed the solid's stress by 5-12 %, as much as the choice between these models. Against real contact, the solid with frozen contact underestimated the plate stress by 6-21 % for axial loading and by 11-13 % for the transverse mode on the fine mesh. The axial comparison also varied the edge radii, so it cannot isolate the effect of freezing contact. The under-head fillet stress from vibration converged only when real contact was kept during the vibration load. Applying the preload in ten increments instead of one changed the real-contact plate and fillet stresses by at most 0.2 % on the coarse mesh, but the stress at the washer inner edge by 13 %.

**Conclusions.** For the clamped members, the size of the bonded area matters more than the type of bolt element. A bonded model with a head-side pressure cone is recommended for plate stress and relative life in joints like the one studied. The cone rule did not meet a preset ±10 % limit for any of the other plate thicknesses tested, so it should not be carried over to them. Beam or CBUSH models are recommended when bolt forces are needed, and a solid with real contact when the fillet stress is needed. Simplified models are not always conservative. The calculated lives are only suitable for comparing models, since no fatigue test is available.

**Keywords:** Bolted joints, Dirlik method, Finite element modeling, Modeling guidelines, Random vibration fatigue

<a id="h-Sammanfattning"></a>

## Sammanfattning

**Bakgrund.** Att förutsäga utmattning hos skruvförband vid slumpmässiga vibrationer är svårt. Det finns etablerade standarder för analytiska beräkningar av skruvförband, men det saknas systematisk vägledning för hur skruven ska representeras i en FE-modell. Detaljerade 3D-modeller är ofta för tunga för stora system, vilket kräver förenklingar, men det är oklart när de är acceptabla.

**Syfte.** Arbetet utvecklar riktlinjer för val av skruvmodell vid utmattningsanalys under slumpmässig vibration, där noggrannhet vägs mot beräkningskostnad.

**Metod.** En litteraturstudie kombineras med ett jämförande beräkningsexperiment. Fyra modeller av ett M10-förband (bunden yta, balk, CBUSH-fjäder och en gängfri solid som referens) beräknades i CalculiX med linjäriserad vibrationsanalys kring det förspända läget, för två vibrationsprofiler och två lastriktningar. Alla modeller hade samma lösare, plåtnät, förspänning och utvärderingsområde. Huvudmåttet var den volymviktade 95-percentilen av RMS-värdet av von Mises-spänningen i plåtarna. Referensen prövades i sin tur mot en lösning med verklig friktionskontakt, för axiell last och, för en mod, för transversell last.

**Resultat.** Den bundna modellen gav 5-11 % högre plåtspänning än soliden när plåtarna bands inom tryckkonen från skruvskallen, på ungefär en elftedel av tiden. Samma metod med en smal bunden ring, som i originalet, gav 49-99 % för hög spänning. Balk och CBUSH låg 1-8 % över soliden. Balken sparade 22 % av lösartiden. Balkens tid användes också som uppskattning för CBUSH. När friktionstalet sänktes från 0,2 till 0,1 ändrades solidens spänning 5-12 %, lika mycket som valet mellan dessa modeller. Jämfört med verklig kontakt gav soliden med låst kontakt 6-21 % för låg plåtspänning vid axiell last och 11-13 % för låg för den transversella moden på det fina nätet. I den axiella jämförelsen skilde sig även kantradierna, så effekten av att låsa kontakten kan inte isoleras. Vibrationsspänningen i radien under skallen konvergerade bara när verklig kontakt behölls under vibrationslasten. När förspänningen lades på i tio inkrement i stället för ett ändrades plåtarnas och radiens spänning med verklig kontakt högst 0,2 % på det grova nätet, men spänningen vid brickans innerkant 13 %.

**Slutsatser.** För plåtarna betyder den bundna ytans storlek mer än typen av skruvelement. En bunden modell med tryckkon från skallen rekommenderas för plåtspänning och relativ livslängd i förband som liknar det studerade. Konregeln klarade inte en i förväg bestämd gräns på ±10 % för någon av de andra plåttjocklekar som provades och ska därför inte flyttas över till dem. Balk eller CBUSH rekommenderas när skruvkrafter behövs, och en solid med verklig kontakt när spänningen i radien behövs. Förenklade modeller är inte alltid konservativa. De beräknade livslängderna kan bara användas för att jämföra modeller, eftersom inget utmattningsprov finns.

**Nyckelord:** Dirlik-metoden, Finita elementmodellering, Modelleringsriktlinjer, Skruvförband, Slumpmässig vibrationsutmattning

<a id="h-Contents"></a>

## Contents

- [Abstract](#h-Abstract)
- [Sammanfattning](#h-Sammanfattning)
- [List of acronyms](#h-List-of-acronyms)
- [Chapter 1. Introduction](#chp-introduction)
  - [1.1 Background](#s-1-1)
  - [1.2 Problem Statement](#sec-problemStatement)
  - [1.3 Thesis objectives](#s-1-3)
  - [1.4 Limitations and Scope](#sec-limitations)
  - [1.5 Contribution](#s-1-5)
  - [1.6 Ethical, Societal, and Sustainability Aspects](#s-1-6)
  - [1.7 Outline](#s-1-7)
- [Chapter 2. Theory](#chp-theory)
  - [2.1 Bolt Theory](#s-2-1)
  - [2.2 Fatigue phenomena for bolted joints under vibration](#sec-fatiguePhenomena)
  - [2.3 Modal analysis](#s-2-3)
  - [2.4 Random vibration analysis](#s-2-4)
  - [2.5 Stress Concentration Factors](#sec-SCF)
  - [2.6 Finite Element Analysis](#sec-FEA)
  - [2.7 Vibration test standards](#sec-standards)
- [Chapter 3. Related Work](#chp-relatedwork)
  - [3.1 Submodelling techniques and dimension reduction](#s-3-1)
  - [3.2 Bolt modeling fidelity and the accuracy-cost Trade-Off](#sec-bolt-modeling)
  - [3.3 Spectral fatigue life prediction methods](#sec-spectral-fatigue)
  - [3.4 Experimental validation of nonlinear joint dynamics](#sec-experimental)
  - [3.5 Analytical baselines](#Analytical-Standards)
  - [3.6 Summary and research gap](#sec-summary)
- [Chapter 4. Method](#chp-method)
  - [4.1 Research method](#s-4-1)
  - [4.2 Justification of reference model](#sec-justification)
  - [4.3 Finite element model](#sec-FEmodel)
  - [4.4 Extraction from FEA](#sec-extraction)
  - [4.5 Stiffness derivation for the CBUSH model](#sec-CBUSH-Stiffness)
  - [4.6 Validity and reliability of the approach](#sec-validity)
  - [4.7 Mesh convergence](#s-4-7)
  - [4.8 Ranking index](#s-4-8)
  - [4.9 Cost metric](#sec-costMetric)
- [Chapter 5. Results and Analysis](#chp-results)
  - [5.1 Stress PSD comparison](#s-5-1)
  - [5.2 Fatigue life comparison](#sec-FatigueLifeCompare)
  - [5.3 Reference check and nodewise trends](#sec-contactCheck)
  - [5.4 Steinberg vs Dirlik fatigue life](#sec-steinberg)
  - [5.5 Ranking Index, cost and efficiency results](#sec-Tornado)
  - [5.6 Efficiency Metric](#sec-EfficiencyMetric)
  - [5.7 Designing the Guidelines](#sec-design)
  - [5.8 The Guidelines](#sec-Deliverables)
- [Chapter 6. Discussion](#chp-discussion)
  - [6.1 What the study supports](#sec-SolidBeam)
  - [6.2 What the study does not claim](#s-6-2)
  - [6.3 Interpretation of the Bolt-region findings](#s-6-3)
  - [6.4 Loading-direction effects](#s-6-4)
  - [6.5 Excitation-signal effects](#s-6-5)
  - [6.6 SN-curve assessment with Goodman correction](#s-6-6)
  - [6.7 Reflection on the Ranking Index](#sec-RIreflection)
- [Chapter 7. Conclusions and Future Work](#chp-conclusions)
  - [7.1 Conclusions](#s-7-1)
  - [7.2 Contributions](#s-7-2)
  - [7.3 Future work](#s-7-3)
- [References](#h-References)
- [Appendix A. Mesh Convergence](#app-MeshConvergence)
- [Appendix B. Ranking Index Results](#app-RI-tables)
- [Appendix C. Bolt Derivations](#app-bolt-derivations)
  - [C.1 VDI 2230 bolt theory](#sec-VDIApp)
  - [C.2 Q-factor](#app-QFactor)
  - [C.3 Timoshenko beam theory shear stiffness](#sec-Timoshenko)
  - [C.4 Saint-Venant torsion stiffness](#sec-SaintVenant)
- [Appendix D. T43A Excitation Results](#app-T43A-figures)
- [Appendix E. SN-curve](#app-SN-curve)
- [Appendix F. Changes from the Original Thesis](#app-changes)
  - [F.1 Changes that affect the conclusions](#s-F-1)
  - [F.2 Errors in the original calculations](#s-F-2)
  - [F.3 Errors in the text and equations](#s-F-3)
  - [F.4 What was not changed or not verified](#s-F-4)
  - [F.5 Reproducing the results](#s-F-5)
- [Appendix G. Contact Increments and Solver Version](#app-solver)
  - [G.1 The contact changes when a new step starts](#s-G-1)
  - [G.2 Cause](#s-G-2)
  - [G.3 Effect on the results](#s-G-3)
  - [G.4 Natural frequencies and solver version](#s-G-4)
  - [G.5 Solver time](#s-G-5)
  - [G.6 What is known and not known](#s-G-6)

<a id="h-List-of-acronyms"></a>

## List of acronyms

| Acronym | Meaning |
|---|---|
| CBAR | Beam element in Nastran/OptiStruct |
| CBUSH | Generalized spring element with six stiffnesses in Nastran/OptiStruct |
| CPU | Central Processing Unit |
| DOF | Degree of Freedom |
| DMP | Empirical member-stiffness formulation in the Sandia guideline \[[11](#ref-11)\] |
| FE, FEA, FEM | Finite Element, Finite Element Analysis, Finite Element Method |
| FRF | Frequency Response Function |
| P95 | Volume-weighted 95th percentile |
| PDF | Probability Density Function |
| PSD | Power Spectral Density |
| RI | Ranking Index |
| RMS | Root Mean Square |
| SCF | Stress Concentration Factor |
| SN | Stress versus Number of cycles |
| UTS | Ultimate Tensile Strength |
| VDI | Verein Deutscher Ingenieure |

<a id="chp-introduction"></a>

## Chapter 1. Introduction

Bolted joints are among the most common fastening methods in structural engineering, yet their analysis under static and dynamic loading remains surprisingly complex. Bolted joints must survive repeated mechanical loadings throughout their service life in almost any engineering structure - from aerospace payloads to automotive assemblies to offshore platforms. When the loading is random vibration, it cannot be described by a single deterministic function but must instead be characterized statistically by a PSD \[[9](#ref-9)\]. Random vibration can be viewed as the superposition of many harmonic components with random phase and amplitude. Figure [1.1](#fig-chords) illustrates how individual tones combine to form random noise.

<a id="fig-chords"></a>

![Figure 1.1. Illustration of random vibrations: A sum of single tones builds a resonant chord.](figures/original/tones.png)

**Figure 1.1.** Illustration of random vibrations: A sum of single tones builds a resonant chord.

<a id="s-1-1"></a>

### 1.1 Background

The work presented here builds on a master's thesis that was carried out in collaboration with a Swedish engineering consultancy active in the defense, security, and industrial sectors. Within these domains, structures with bolted joints are commonly subjected to random vibration testing according to standards such as the NASA-STD-7001B and MIL-STD-810G before being approved for service \[[34](#ref-34)\], \[[17](#ref-17)\]. During the design phase, FEA simulations must therefore predict whether the structure will survive these vibration environments. From this point on, the NASA-STD-7001B Workmanship profile is referred to as *NASA*, and the MIL-STD-810G T43A profile as *T43A*.

In industrial practice, engineers frequently face the decision of how to model the bolted joints. In large assemblies with dozens or even hundreds of bolts, modeling every single bolt with three-dimensional threads becomes too expensive. This is what Bathe terms a *hierarchy of models*, in which he defines "the most effective model" as the one that yields the required response to sufficient accuracy at least cost \[[4](#ref-4)\].

Simplified approaches are therefore necessary, but the question of which simplification is acceptable for a given application lacks a systematic answer. Existing guidelines, such as the VDI 2230 \[[46](#ref-46)\] and the Sandia Bolted Joint Guideline SAND2008-0371 \[[11](#ref-11)\], provide analytical frameworks for bolt design but do not directly address the trade-off between accuracy and cost in FEA modeling. This thesis aims to fill that gap by providing guidelines based on physical phenomena and a quantitative comparison of accuracy and cost.

<a id="sec-problemStatement"></a>

### 1.2 Problem Statement

This thesis aims to develop guidelines for resource-efficient Finite Element Analysis of bolted joints. To achieve this, the work focuses on one central research question:

> *How can guidelines for finite element modeling of bolted joints be defined to optimize accuracy per cost with respect to fatigue analysis and phenomena caused by random vibration?*

The thesis will test the following hypothesis:

> *Practical guidelines for selecting an FEA bolt representation under random-vibration fatigue can be formulated as two complementary decision aids: a phenomenon-method matrix and a decision flowchart, driven by the relevant physical phenomena, the required fatigue accuracy, and the computational cost.*

To support the main research question, the study considers three sub-questions:

1. Which physical phenomena under random vibration that contribute to fatigue require a high-fidelity bolt representation?

2. For which response quantities are simplified bolt models sufficiently accurate?

3. How should computational cost and predictive accuracy be compared in a practical engineering workflow?

Sub-questions 1 and 2 are addressed through the phenomenon-method matrix (Table [5.16](#tab-phenomenaMethodMatrix)) and the numerical comparison in Chapter [5](#chp-results). Sub-question 3 is addressed by comparing the signed stress deviation of each model with its solver time. The Ranking Index and the efficiency ratio of the original thesis are recomputed and assessed in Sections [5.5](#sec-Tornado) and [5.6](#sec-EfficiencyMetric).

Here *cost* refers strictly to the computational cost of the FE simulation. Preprocessing and meshing are excluded, and the formal cost metric is defined in Section [4.9](#sec-costMetric).

<a id="s-1-3"></a>

### 1.3 Thesis objectives

The thesis aims to provide a matrix of phenomena observed in bolted joints under random vibration excitation, explaining which FE modeling method is required and which analysis is needed. The thesis also aims to quantify how accuracy and computational cost relate for the studied bolt models.

The objective of the thesis is to deliver engineering guidelines for computational engineers to follow when working on bolted joints subjected to random vibration.

The phenomenon-method matrix is literature-based, while the computational study is benchmark-based. The matrix maps what information each representation can provide, while the benchmarking compares how accurately the studied simplified models reproduce fatigue-related response in the present single-bolt benchmark.

<a id="sec-limitations"></a>

### 1.4 Limitations and Scope

The field of bolted-joint analysis resembles a jungle: dense, interconnected, and full of distinct species: different bolt sizes and grades, different clamped-member materials, different excitation environments, different failure modes, and different analysis methods. A single thesis cannot survey the whole jungle. The present work clears and studies one small grove: a single M10 steel bolt joining steel plates, excited by two standardized vibration profiles, analyzed for fatigue using four FE bolt representations. The resulting guidelines are intended to be defensible within that grove and to motivate further exploration of the surrounding terrain, not to map the jungle as a whole.

The analysis considers only random vibration loading characterized by PSD functions and bolt pretension, with two standardized load cases following NASA-STD-7001B and MIL-STD-810G. Temperature effects are excluded, all simulations assume room-temperature conditions. This is justified because the focus is on the relative accuracy of different bolt modeling strategies, and thermo-mechanical effects would affect all modeling strategies similarly.

The excitation is applied in one direction at a time rather than as combined multi-axial loading. A simple estimate shows the possible size of the effect. Combining the solid model's 95th-percentile RMS stresses as independent contributions gives $\sqrt{6.84^2 + 1.21^2} \approx 6.95$ MPa for NASA, 1.6 % above the axial case alone, and $\sqrt{8.76^2 + 0.43^2} \approx 8.77$ MPa for T43A, 0.1 % above. With the SN-curve used here, 1.6 % higher stress shortens the life by about 6 %. The estimate assumes statistically independent inputs and that both percentiles occur at the same place, which is not known. Multi-axial excitation therefore remains future work.

All components were assigned the same isotropic linear-elastic material properties ($E = 200$ GPa, $\nu = 0.30$). The objective is to compare bolt modeling approaches under identical assumptions, so that differences in the results are due to the bolt representation itself, rather than from changes in the material input. The ranking should therefore be interpreted as a comparative ranking for structures made from similar metallic materials with comparable elastic properties. The calculated fatigue lives depend on the chosen SN data and are not material-independent life predictions.

The main limitation is that the comparison is strongest in the clamped members, where all models give comparable stresses. In the bolt itself, only the solid model has a body to evaluate. The proposed guidelines are intended to support, not replace, engineering judgment. The remaining scope limitations are:

1. Geometric scope: one joint was studied, a single-lap joint with one M10 bolt and two equally thick steel plates (Chapter [4](#chp-method)). Multi-bolt patterns and flange joints are not represented. The recommendations, and in particular the bonded-area rule in Section [4.3](#sec-FEmodel), must be checked before they are used on other joints. Other plate thicknesses were tested for the bonded-area rule, which did not hold for them (Section [5.3.3](#s-5-3-3)).

2. Dynamic scope: a linear perturbation frequency-domain analysis was used, with the contact state frozen at the end of the nonlinear preload step. The effect of freezing the contact was tested against real frictional contact for axial loading, and in a more limited form for transverse loading (Section [5.3](#sec-contactCheck)).

3. Excitation scope: only the NASA-STD-7001B Workmanship and the MIL-STD-810G T43A profiles were tested, with an assumed damping of 1 % in all modes.

4. Model scope: a half model with a symmetry plane was used. Side-bending and torsional modes are therefore not included. The one exception is the comparison with the test in Section [4.6](#sec-validity), which also uses a full model.

5. Validation scope: only the natural frequencies are compared with a physical test. No stress, damping, or fatigue life has been measured. The reference is a numerical model, and Section [5.3](#sec-contactCheck) shows that it is itself uncertain.

<a id="s-1-5"></a>

### 1.5 Contribution

This thesis delivers two decision aids for FEA of bolted joints under random-vibration fatigue:

1. A phenomenon-method matrix (Table [5.16](#tab-phenomenaMethodMatrix)) linking the physical phenomena and response quantities of bolted joints under random vibration to the FE representations that can capture them.

2. A decision flowchart (Figure [5.7](#fig-decisionTree)) that walks an engineer from the engineering question to a recommended model type and analysis setup.

These are supported by a comparative computational benchmark of four bolt representations in a single-bolt joint under two PSD excitations and two loading directions. The contribution is intended to complement engineering judgment rather than to replace it: it is a scoped engineering decision aid, not a universal set of rules.

<a id="s-1-6"></a>

### 1.6 Ethical, Societal, and Sustainability Aspects

The work in this thesis concerns engineering decisions where simplification is necessary but, in many cases, must not compromise trust in the results.

A simplified bolt representation can save significant computational time, but it may lose effects that are critical to fatigue life. The engineer has an ethical responsibility to select the simplest model that can still answer the intended engineering question, rather than the cheapest model in general. The guidelines proposed in this thesis are not intended to justify aggressive simplification without reflection, but to make the assumptions, scope, and limits of each choice more transparent. In that sense, the phenomenon-method matrix and decision flowchart support more traceable and more defensible engineering judgment. From a societal perspective, more robust engineering workflows can improve products and shorten development time without lowering computational quality. This can support faster iteration, clearer communication between analysts and decision makers, and better prioritization of where detailed analysis is truly needed. High-fidelity finite element analysis is not only expensive in engineering time but also in computational resources. Repeated use of over-detailed models increases energy use and hardware demand. A more resource-efficient modeling strategy can therefore contribute to more sustainable engineering practice.

<a id="s-1-7"></a>

### 1.7 Outline

The thesis is outlined as:

- Chapter [2](#chp-theory) presents the theoretical background for bolted joints, preload, stiffness models according to VDI 2230 and Sandia SAND2008-0371, vibration-related fatigue phenomena, modal and random-vibration analysis, and the frequency-domain fatigue methods used later.

- Chapter [3](#chp-relatedwork) reviews the related literature on bolt modeling fidelity, spectral fatigue methods, and experimental validation, and identifies the gap that this thesis addresses.

- Chapter [4](#chp-method) describes the comparative experiment: the four modeling strategies, the load cases, the extraction regions, and the accuracy and cost measures.

- Chapter [5](#chp-results) presents the results of the comparison and derives the practical guidelines.

- Chapter [6](#chp-discussion) discusses what the results support, their limitations, and how they relate to previous work.

- Chapter [7](#chp-conclusions) answers the research question, states whether the hypothesis is supported, summarises the contribution, and outlines future work.

<a id="chp-theory"></a>

## Chapter 2. Theory

This chapter presents the theoretical background required to analyze bolted joints under random vibration. The chapter covers bolt mechanics, preload, stiffness modeling, vibration-related fatigue phenomena, fundamentals of modal analysis, random vibration, and finite element analysis. The purpose is to establish the concepts and relationships that are later used in the method, results, and discussion.

<a id="s-2-1"></a>

### 2.1 Bolt Theory

<a id="s-2-1-1"></a>

#### 2.1.1 Bolt Geometry

The geometry of bolts is simple, but different standards use different words for the same dimension. In this thesis, the following geometry names are used:

1. $d$: Nominal bolt diameter, the main shaft diameter, see Figure [2.1](#fig-Bolt1).

2. $d_1$: Basic minor diameter of the thread profile, see Figure [2.2](#fig-Threads).

3. $d_2$: Pitch diameter, the diameter at which the thread and the groove are equally wide. It lies on the flanks, between the crest and the root, see Figure [2.2](#fig-Threads).

4. $d_3$: Root diameter of the external thread, slightly smaller than $d_1$. It gives the smallest cross-section of the bolt.

5. $d_h$: Hole diameter.

6. $d_w$: Bearing diameter of the bolt (The diameter of the surface under the bolt head or nut).

7. $d_{wa}$: Bearing diameter of the largest area that is between the bolt, nut, or washer and the clamped members. Usually, if a washer is used, this is the washer diameter, see Figure [2.3](#fig-wNut).

8. $d_{w, eff}$: Effective bearing diameter used in the analytical stiffness models. For the joint analysed here, $d_w = 15$ mm, $d_{wa} = 20$ mm, and $d_{w,eff} = 17.56$ mm.

9. $A_s$: The Tensile stress area of the bolt, the effective cross-sectional area of the threaded section that resists tensile loading, which is less than the nominal area of the shank, see Figure [2.1](#fig-Bolt1).

<a id="fig-Bolt1"></a>

![Figure 2.1. Geometry of a bolt. The stress area A_s refers to the threaded part, not to the shank.](figures/original/bolt_geometry.png)

**Figure 2.1.** Geometry of a bolt. The stress area $A_s$ refers to the threaded part, not to the shank.

<a id="fig-Threads"></a>

![Figure 2.2. The most important dimensions of an M10x1.5 external thread. Redrawn.](figures/thread_geometry.png)

**Figure 2.2.** The most important dimensions of an M10x1.5 external thread. Redrawn.

The equation to compute the tensile stress area is found in handbooks on bolted joints and also in SS-EN-ISO898-1-2013 \[[44](#ref-44)\]:

<a id="eq-TensileStressArea"></a>

$$
A_s = \frac{\pi}{4} \left( \frac{d_2 + d_3}{2} \right)^2
\tag{2.1}
$$

<a id="fig-wNut"></a>

![Figure 2.3. The most important dimensions of a bolt with a nut.](figures/original/bolt_nut_geometry.png)

**Figure 2.3.** The most important dimensions of a bolt with a nut.

<a id="s-2-1-2"></a>

#### 2.1.2 Preload

The preload, or pretension, is the tensile force $F_M$ in the bolt that sets the clamp force on the members. It is what makes the bolted joint so strong - it creates the friction that carries shear loads, and it is the reason why the bolt only experiences a fraction of the external axial load. Typically, the preload is specified as a fraction of yield or UTS. The VDI 2230 standard recommends using 90 percent of the bolt's yield strength \[[46](#ref-46)\], but common practice is between 70 and 90 percent. For joints subjected to cyclic loading and for joints using bolts of high-strength materials, the MIL-HDBK-60 recommends a maximum preload of 75 - 90 % of yield strength \[[16](#ref-16)\]. One intuitive way of explaining the importance of preload is a bolt diagram, as seen in Figure [2.4](#fig-Joint-Diagram):

<a id="fig-Joint-Diagram"></a>

![Figure 2.4. Bolt (joint) diagram for a preloaded joint. The bolt-force line and the member-force line are plotted against deformation. Their intersection sets the preload F_M, which fixes the bolt elongation and the member compression at assembly. Left: the two lines plotted from a common origin. Right: the member line has been shifted to begin at the end of the bolt line, making the load sharing easier to read.](figures/original/bolt_diagram.png)

**Figure 2.4.** Bolt (joint) diagram for a preloaded joint. The bolt-force line and the member-force line are plotted against deformation. Their intersection sets the preload $F_M$, which fixes the bolt elongation and the member compression at assembly. Left: the two lines plotted from a common origin. Right: the member line has been shifted to begin at the end of the bolt line, making the load sharing easier to read.

When a preload is applied, it causes the bolt to stretch (positive displacement) and the clamped members to compress (negative displacement), as seen in the left diagram in Figure [2.4](#fig-Joint-Diagram). It is common to move the plot of the compressed members to be directly after the plot for the stretched bolt since it makes visualizing easier (the right diagram in Figure [2.4](#fig-Joint-Diagram)).

When an external tensile load $F_L$ is applied to the joint, the bolt stretch increases (change of bolt force $\Delta F_S$), while the members' compression decreases (change of member force $\Delta F_P$). Since the members are (preferably) much stiffer than the bolt, the reduced clamping absorbs most of the applied load. This is seen in the left diagram in Figure [2.5](#fig-Joint-Diagrams-Loaded):

<a id="fig-Joint-Diagrams-Loaded"></a>

![Figure 2.5. Joint Diagrams with external load.](figures/original/bolt_diagram_loaded.png)

**Figure 2.5.** Joint Diagrams with external load.

If an external compressional load $F_L$ pushes the members closer together, the bolt stretch decreases and the members' compression increases. Still, the member's compression takes the hit, but another problem arises - if the bolt force (displacement) becomes zero, it's no longer tightened and might loosen \[[13](#ref-13)\]. This is visualized in the right diagram in Figure [2.5](#fig-Joint-Diagrams-Loaded). The quantitative load-sharing relationship is given by the preload efficiency factor $\Phi$ in Equation [2.12](#eq-PreloadFactor), and is dependent on the bolt stiffness $k_S$ and clamped-member stiffness $k_m$.

<a id="sec-VDI"></a>

#### 2.1.3 Analytical Standard VDI 2230

The VDI 2230 standard provides an analytical method for bolted-joint design \[[46](#ref-46)\]. It models clamped-member compliance with an equivalent cone, distributes applied torque among bearing friction, thread friction, and useful preload, and captures load sharing through the preload efficiency factor $\Phi$. In this thesis, VDI 2230 is used as an analytical reference for bolt compliance, clamped-member compliance, and the load-sharing factor $\Phi$. The complete set of formulas used in this thesis, including the cone angle $\varphi$, the substitution cylinder, the member compliance $\delta_P$, and the torque distribution, is reproduced in Appendix [C](#app-bolt-derivations), Section [C.1](#sec-VDIApp).

<a id="s-2-1-4"></a>

#### 2.1.4 Sandia National Laboratories SAND2008-0371

The Sandia National Laboratories SAND2008-0371 *Guideline for Bolted Joint Design and Analysis: Version 1.0* includes several methods for computing bolted joint stiffness \[[11](#ref-11)\]. One of these is Shigley's frustum approach, which is very similar to the VDI 2230. There is the Cylindrical Stress Field Method (Q Factor), and, lastly, the empirical method recommended by the Sandia report.

<a id="sec-QFactor"></a>

##### Q-factor

The simplest Sandia method assumes that the stress field is distributed as a cylinder of diameter $D_c$ \[[11](#ref-11)\]. A factor $q_i$ is defined as the ratio between the hole diameter $d_h$ and the bolt diameter $d$, taking clearance into account. The factor $Q$ can be defined in different ways. This is described in more detail in Appendix [C.2](#app-QFactor).

<a id="fig-QFactorDimensions"></a>

![Figure 2.6. Dimensions used in the Q-factor approach to formulate bolted joint stiffness.](figures/original/sandia_dimensions.png)

**Figure 2.6.** Dimensions used in the Q-factor approach to formulate bolted joint stiffness.

<a id="sec-DMP"></a>

##### Sandia DMP Empirical Method

Another method that is described in the Sandia report is the DMP formulation \[[11](#ref-11)\]. The member stiffness $k_m$ for a two-layer joint is written as in Equation [2.2](#eq-DMB-Member1) - [2.5](#eq-DMB-Member4):

<a id="eq-DMB-Member1"></a>

$$
E_{eff} = (E_{max}^{-1} + n\cdot(E_{min}^{-1} - E_{max}^{-1}))^{-1}
\tag{2.2}
$$

<a id="eq-DMB-Member2"></a>

$$
N_k = 0.9991 x_G + 0.2189n + 0.5234
\tag{2.3}
$$

<a id="eq-DMB-Member3"></a>

$$
x_G = \frac{d_b}{l_k}\left[\frac{d_c^2 - d_h^2}{1.25 d_b^2} \right]
\tag{2.4}
$$

<a id="eq-DMB-Member4"></a>

$$
k_m = E_{eff} d_b N_k,
\tag{2.5}
$$

where:

- $n = \tfrac{l_{ls}}{l_k}$ is the ratio of "less stiff" (subscript ls) material length divided by the total clamping length.

- $E_{max}$ and $E_{min}$ are the largest and smallest Young's moduli of the materials.

- $x_G$ is a factor dependent on bolt diameter $d_b$, hole diameter $d_h$, clamp length, and head bearing diameter $d_c$. The original thesis printed the difference in Equation [2.4](#eq-DMB-Member3) with the opposite sign. The form given here, with $d_c = 15$ mm and $n = 0.5$, reproduces the original value $k_m = 2163.38$ kN/mm exactly.

- $N_k$ is a non-dimensional stiffness representation.

According to the standard, the DMP method is valid only if $\tfrac{d}{l_k} \in [0.167; 1.786]$ and has a standard error of 0.065 in the curve-fitting relative to the FE-based dimensionless stiffness data $N_k = \tfrac{k_m}{E_{eff}d}$ it was generated with (it is not a percentage error in $k_m$ or as against experimental measurements). The Sandia report recommends using the DMP method when the validity condition is met and falling back to the frustum approach when it is not \[[11](#ref-11)\].

<a id="s-2-1-5"></a>

#### 2.1.5 Axial- and Bending Stiffness

A bolt resists axial, bending, shear, and torsional loads, and has a stiffness for each.

To compute the bending stiffness, the second moment of area (also called the area moment of inertia) must be determined. For circular shapes such as a bolt shank, it is defined by Equation [2.6](#eq-moment-Area) \[[12](#ref-12)\]:

<a id="eq-moment-Area"></a>

$$
I = \frac{\pi}{64} d^4.
\tag{2.6}
$$

The moment of area is then used to compute the bending stiffness:

$$
k_{bend} = \frac{EI}{L}.
\tag{2.7}
$$

For both the VDI cone model and the Sandia methods, this is performed for each bolt section (Figure [C.2](#fig-Bolt-Nut-Young-compl)), and the results are then summed. The only difference is the definition of $d^4$ in the Q-factor, see Appendix [C](#app-bolt-derivations).

$$
\delta_{bend} = \sum_i \frac{L_i}{E_i I_i},
\tag{2.8}
$$

$$
k_{bend} = \delta_{bend}^{-1}
\tag{2.9}
$$

where $I_i$ is evaluated by Equation [2.10](#eq-I-VDI) for the VDI 2230 approach and Equation [2.11](#eq-Sandia-moment-inertia) for the Sandia approach.

The bending stiffness per layer follows from $k_{bend, i} = E_iI_i/L_i$, and combining these layers in series yields the total bending stiffness. The Sandia report warns that this approach may be non-conservative \[[11](#ref-11)\].

<a id="eq-I-VDI"></a>

$$
I_i = \frac{\pi}{64} d_i^4
\tag{2.10}
$$

<a id="eq-Sandia-moment-inertia"></a>

$$
I_i = \frac{\pi}{64} \left[ (Qd)^4 - (q_id)^4 \right] = \frac{\pi d^4 (Q^4 - q_i^4)}{64}
\tag{2.11}
$$

<a id="s-2-1-6"></a>

#### 2.1.6 Shear Stiffness from Timoshenko Beam Theory and Torsional Stiffness from Saint-Venant torsion

Neither the VDI 2230 nor the Sandia report addresses shear or torsional stiffness.

The Timoshenko beam theory accounts for shear deformation. Its shear stiffness derivation is reproduced in Appendix [C](#app-bolt-derivations), Section [C.3](#sec-Timoshenko). The theory was developed to extend beam theory to shorter beams, where the shear deformation matters \[[24](#ref-24)\]. For slender beams the shear term is small and ordinary beam theory is enough. For the M10 bolt in this thesis, the slenderness ratio is $\tfrac{8.46\cdot 2 + 1.6}{10} = 1.85$ (Figure [4.2](#fig-Drawing1)). That is very short even for Timoshenko theory, since the ends of the shank are strongly affected by the head and the nut. The shear stiffness is therefore an analytical estimate. It is used in the CBUSH bolt representation (a six-degree-of-freedom spring element, introduced in Section [2.6](#sec-FEA)).

The Saint-Venant theory accounts for torsion. Its torsion stiffness is reproduced in Appendix [C](#app-bolt-derivations), Section [C.4](#sec-SaintVenant). The theory assumes a bar in pure uniform torsion with unrestrained end warping. For a circular bolt shank loaded only by tightening torque, this is reasonable since the cross-section can warp freely and the shank is approximately a bar between the head and threads \[[12](#ref-12)\].

<a id="s-2-1-7"></a>

#### 2.1.7 Preload Efficiency Factor

One important concept in bolted joints is the preload efficiency factor $\Phi$, which describes how external loads are distributed between the bolt and clamped components \[[46](#ref-46)\], \[[11](#ref-11)\]. In both Sandia and VDI 2230, it is defined as per Equation [2.12](#eq-PreloadFactor):

<a id="eq-PreloadFactor"></a>

$$
\Phi = \frac{k_S}{k_S+k_m} = \frac{\delta_P}{\delta_S + \delta_P}.
\tag{2.12}
$$

This dimensionless factor, called the load factor in VDI 2230, indicates that when an external tensile load is applied to a preloaded joint, the load is shared between the bolt and the clamped components in proportion to their relative stiffnesses, provided the joint remains closed. The factor is used to find the bolt load due to an external load $F_e$ by multiplying the Preload Efficiency Factor by the external load as in Equation [2.13](#eq-deltaFs):

<a id="eq-deltaFs"></a>

$$
\Delta F_S = \Phi \cdot F_e
\tag{2.13}
$$

This is especially important when working with fatigue, since the alternating stress range experienced by the bolt is only $\Phi$ times the alternating external load. A stiffer joint (a higher $k_m$ relative to $k_S$) results in a smaller preload efficiency factor, and less of the external load is transferred to the bolt. A very compliant joint (low $k_m$ relative to $k_S$) gives a higher $\Phi$-value, and more of the external load directly stresses the bolt. This is also addressed and confirmed by Okorn \[[37](#ref-37)\].

<a id="sec-fatiguePhenomena"></a>

### 2.2 Fatigue phenomena for bolted joints under vibration

When a bolted joint is subjected to vibration, several interacting physical phenomena affect it. Understanding these phenomena is necessary to determine whether each is worth modeling in FEA, since each imposes different demands on model fidelity and required analysis.

For each phenomenon, four questions are useful: *1) What is the phenomenon?*, *2) What does the phenomenon cause?*, *3) How can it be modeled in FEA?*, and *4) when can it be handled analytically rather than in FEA?*.

The capability of the four FE-modeling methods in this thesis (bonded, CBUSH, beam, threadless solid), together with the fully threaded solid, to capture each phenomenon is summarised in the phenomenon-method matrix in Table [5.16](#tab-phenomenaMethodMatrix).

The eight phenomena are presented in an order that reflects their causal tendencies. First is slipping, because it acts as a gatekeeper for several other phenomena. Second are slip-dependent phenomena such as stage-2 self-loosening and hole elongation. Third is independent mechanisms such as embedding, bolt bending, torsion, and stress concentration. Last is the final cumulative outcome, fatigue failure.

<a id="s-2-2-1"></a>

#### 2.2.1 Slipping

Slipping in a bolted joint happens when a transverse (shear) load exceeds the friction force holding the clamped plates together \[[48](#ref-48)\]. That friction limit is given by Equation [2.14](#eq-Friction):

<a id="eq-Friction"></a>

$$
F_{Friction} = F_M\times \mu,
\tag{2.14}
$$

where $F_M$ is preload and $\mu$ is friction coefficient between the clamped members. Slipping occurs when $F_{shear} \ge F_M\mu$. Three combinations of parameters can drive the joint across the slip condition:

1. Insufficient preload.

2. Low friction coefficient $\mu$, typically from smooth or lubricated surfaces.

3. High transverse load $F_{shear}$.

Once slipping starts, the bolt may begin to bear against the hole wall, adding shear and bending stresses to the bolt. Repeated micro-slips can accumulate into nut rotation (stage-2 self-loosening). The rubbing interface can develop fretting wear.

Slipping can be captured in FEA using surface-to-surface frictional contacts between the clamped members. The key requirement is that the contact pressure distribution (normal force) and the friction coefficient are correctly represented where slipping may occur. Slip modeling is largely independent of how the bolt is represented, as long as the model correctly transfers the clamping force to the clamped parts. A bonded surface is not appropriate when slip is the question, as it removes friction entirely and eliminates the slip degree of freedom.

When only a binary answer is needed, whether the joint can slip at all, the slip condition can be evaluated analytically without FEA using the nominal shear load, preload, and a tabulated friction coefficient.

<a id="s-2-2-2"></a>

#### 2.2.2 Self-Loosening

Jiang *et al.* describe self-loosening as a two-stage process \[[25](#ref-25)\]. In *stage 1*, the clamping force drops without nut-bolt rotation, driven by other mechanisms such as embedding at the contact surfaces or between threads. In *stage 2*, the nut rotates relative to the bolt. Small angular displacements per vibration cycle accumulate to a significant amount over thousands of cycles.

Both stages reduce the bolt's preload. Since preload clamps the joint and resists opening or slipping, lower preload increases cyclic stress in the bolt and reduces friction between the parts, which together accelerate fatigue failure.

The two stages have different modeling requirements. Stage 1 can be treated as a preload reduction: the preload is reduced analytically (see Embedding, Section [2.2.4](#sec-embedding)) before the simulation is run. Stage 2 requires nonlinear transient analysis with frictional contacts between the threads, the nut bearing surface, and the clamped members \[[43](#ref-43)\]. Only the fully threaded 3D solid with frictional contacts can simulate stage 2, and the analysis must be performed in the time domain, since the frequency-domain random-vibration analysis used in this thesis assumes linear behavior. Zhang *et al.* used ABAQUS infinitesimal-sliding contact at the threads and confirmed that a full 3D thread model is necessary to capture stage-2 rotation \[[49](#ref-49)\].

Stage 2 self-loosening is conditional on slipping: if the slip condition (Equation [2.14](#eq-Friction)) is not met, stage 2 cannot occur. Stage 1 is independent of slip and can occur even in a non-slipping joint.

<a id="s-2-2-3"></a>

#### 2.2.3 Hole Elongation

Hole elongation is a permanent deformation of the bolt hole in the clamped members, caused by bearing contact between the bolt shank and the hole wall \[[31](#ref-31)\]. It occurs after the joint has slipped and the bolt has been driven against the hole.

Hole elongation changes the effective clearance and introduces additional stress concentrations at the hole edge, which can initiate fatigue cracks. In multi-bolt configurations, it also redistributes load between fasteners. Under random vibration, progressive hole elongation increases the relative motion available at the joint, which can in turn promote further slipping.

Capturing hole elongation in FEA requires contact between the bolt shank and the hole wall, combined with an elasto-plastic material model for the clamped members. Only the solid models have a physical shank that can bear against the hole.

Hole elongation requires both slip and a bearing stress high enough to yield the hole material. The slip condition is therefore a necessary but not sufficient condition for hole elongation. The bearing stress can be estimated analytically using Equation [2.15](#eq-hole-elong):

<a id="eq-hole-elong"></a>

$$
\sigma_{bearing} = \frac{F_{shear}}{d_{bolt} \cdot t},
\tag{2.15}
$$

where $d_{bolt}$ is the bolt-shank diameter and $t$ is the thickness of the thinnest (or weakest) clamped plate. Comparing $\sigma_{bearing}$ with the yield strength of the plate material gives an indicator of whether hole elongation can occur \[[31](#ref-31)\].

<a id="sec-embedding"></a>

#### 2.2.4 Embedding

Embedding is a small-scale plastic deformation that smooths the microscopic surface roughness of the contact surfaces between the bolt head, nut, clamped members, and threads. It occurs mainly during initial tightening and in the early service life, as high pressure flattens irregularities in the surface finishes \[[46](#ref-46)\], \[[13](#ref-13)\] and is illustrated in Figure [2.7](#fig-Embedding):

<a id="fig-Embedding"></a>

![Figure 2.7. The embedding process. Compression in the clamped members (and bolt) smooths microscopic surface irregularities, reducing the total grip length.](figures/original/embedding.png)

**Figure 2.7.** The embedding process. Compression in the clamped members (and bolt) smooths microscopic surface irregularities, reducing the total grip length.

Under vibration loading, embedding can develop earlier than under static conditions. The resulting preload loss reduces joint stiffness and increases the alternating stress on the bolt, shortening fatigue life. According to *Handbok om Skruvförband* (Colly Components AB) and VDI 2230, a joint's ability to handle embedding scales with the slenderness ratio $\tfrac{l_k}{d}$: a more slender bolt tolerates embedding better because the same amount of surface deformation represents a smaller fraction of the total bolt elongation \[[46](#ref-46)\], \[[13](#ref-13)\].

Embedding permanently shortens the total grip length, producing a loss of preload $F_Z$. VDI 2230 and the Colly Handbook quantify this using the bolt diagram in Figure [2.8](#fig-Embedding-Diagram), where the change in length $f_Z$ due to embedding translates into a force loss according to Equation [2.16](#eq-Preload-loss-embedding):

<a id="eq-Preload-loss-embedding"></a>

$$
F_Z = \frac{f_Z}{\delta_S + \delta_P},
\tag{2.16}
$$

where $\delta_S$ is the bolt compliance and $\delta_P$ is the clamped part compliance.

<a id="fig-Embedding-Diagram"></a>

![Figure 2.8. Bolt diagram visualizing the effect of embedding in a bolted joint.](figures/original/embedding_bolt_diagram.png)

**Figure 2.8.** Bolt diagram visualizing the effect of embedding in a bolted joint.

From an FEA perspective, embedding is straightforward in principle but expensive in practice, because a fine mesh and an elasto-plastic material model are required to capture these small deformations. A more economical approach is to compute $F_Z$ analytically using Equation [2.16](#eq-Preload-loss-embedding) and reduce the applied preload by this amount before running the simulations.

<a id="s-2-2-5"></a>

#### 2.2.5 Bolt bending

Bolt bending occurs when a bolt is subjected to a moment, placing one side in tension and the opposite side in compression. In bolted joints, bending can occur from several sources, including misalignment of the clamped surfaces, loads that do not pass strictly through the bolt axis, and transverse vibrations. Under random vibration, bending moments are generated whenever the mode shapes involve rotational motion at the joint.

Bending stresses increase the peak stress at the most loaded thread, reducing fatigue life. Bending is naturally captured by any FEA model that contains bolt geometry. The bonded representation has no bolt geometry, so bending stress cannot be read directly from bolt-body stress. An approximate bending moment can instead be provided by using the interface grid forces at the bonded surfaces with Equation [2.17](#eq-bendingStress):

<a id="eq-bendingStress"></a>

$$
\sigma_{bend} = \frac{M}{W},
\tag{2.17}
$$

where $W = \pi d_s^3 \cdot \tfrac{1}{32}$ is the elastic section modulus of the bolt shank and $d_s$ is the shank diameter \[[12](#ref-12)\]. Comparing $\sigma_{bend}$ with the preload stress $\sigma_z = \tfrac{F_M}{A_S}$ indicates whether or not bending is a significant contribution to the bolt stress state.

<a id="s-2-2-6"></a>

#### 2.2.6 Torsion in the Bolt

Torsional stress in the bolt is primarily a consequence of tightening. When a torque is applied to the nut and bolt head, only a portion of the torque is converted to axial preload, while the remainder results in residual torsional stress in the bolt shank. According to the VDI 2230, approximately 50 % of the applied torque is consumed by bearing-surface friction under the head, around 40 % by thread friction, and only about 10 % generates the desired axial preload \[[46](#ref-46)\]. Bickford makes the equivalent statement in energy terms, noting that roughly 10 % of the input work is stored as potential energy in the bolt and joint while most of the rest is lost as heat at the bearing and thread interfaces \[[6](#ref-6)\].

Residual torsion adds a shear component to the bolt stress state, which raises the equivalent (von Mises) stress, reducing the margin to fatigue failure and potentially contributing to self-loosening.

In FEA, torsion is captured only when threaded geometry is modeled with frictional contacts and a rotational displacement or torque applied to the nut. The bolt representations and analyses used in this thesis apply preload as a direct axial force and therefore do not capture residual torsion. It can, however, be estimated analytically in post-processing using Equation [2.18](#eq-torsionStress):

<a id="eq-torsionStress"></a>

$$
\tau_M = \frac{M_G}{W_P},
\tag{2.18}
$$

where $M_G$ is the thread torque (approximately 50 % of the applied torque, that is, the thread friction plus the part that creates the preload) and $W_P$ is the polar section modulus of the bolt shank according to Shoberg \[[42](#ref-42)\]. Residual torsion can therefore be added to the FEA stress result analytically when needed.

<a id="s-2-2-7"></a>

#### 2.2.7 Stress Concentration

Stress concentrations occur where the local geometry abruptly changes the load path, causing local stresses much higher than the nominal stress. In bolted joints, this happens at the transition between the bolt head and shank, and at the threads. The nominal stress is the stress computed from a simplified or averaged cross-sectional load assumption, whereas the local stress is the actual geometric stress peak.

According to Okorn *et al.*, stress concentration factors at the thread root can reach 4-5 times the nominal stress \[[37](#ref-37)\].

A simplified model may reproduce the global force distribution correctly, but still fail to capture the local stress concentration responsible for crack initiation.

Stress concentrations indicate where fatigue cracks are likely to initiate. Fatigue life decreases rapidly as stress amplitude increases (as shown on the S-N curve), so even a moderate SCF can substantially reduce the predicted life. It must therefore be included in fatigue analysis.

Capturing stress concentrations in FEA requires solid models in regions with stress peaks. Therefore, the solid model without threads can partially capture these concentrations, whereas a solid model with threads can capture stress concentrations at the threads. It could, however, be estimated using post-process calculations, as described in Section [2.5](#sec-SCF) and [4.6](#sec-validity), by multiplying the nominal stress by an SCF. Stress concentration effects can sometimes be estimated analytically in post-processing, but direct FEA capture requires solid modeling of the relevant geometric details and a fine mesh.

<a id="s-2-2-8"></a>

#### 2.2.8 Fatigue failure

Fatigue failure is the progressive structural damage caused by cyclic loading. The phenomena described above all contribute to fatigue failure, but are just a few examples. Fatigue failure is the final way the joint can break. When a crack initiates and grows to a certain size, the bolt can no longer carry the load.

To capture fatigue failure in FEA, a combination of SN-curve analysis, cumulative damage theory, and detailed FE modeling is typically employed. This enables the prediction of fatigue cracks in both the bolt and the clamped members under various loading conditions. A static or dynamic FEA is first performed to determine the stress distribution throughout the joint, including regions of high stress concentration. This typically requires refined meshes around critical features such as threads and contact interfaces.

For random vibration loading, frequency-domain methods based on the stress PSD tensor can be used. A stress-PSD does not directly provide a cycle count. Instead, the stress PSD is first used to compute spectral moments and statistics of the random process. These are then used to estimate an expected stress-range distribution, which is finally combined with an SN-curve and, often, with Miner's rule, to estimate fatigue life without requiring complete time histories. The Steinberg and the Dirlik frequency-domain models used in this thesis are examples of such methods \[[19](#ref-19)\].

A joint that does not slip avoids several of the phenomena that contribute to fatigue failure. When slip is prevented, the bolt stress state is dominated by axial preload plus elastic bending. A linear perturbation analysis can then describe the global response. It does not automatically give the right local stress, because the frozen contact makes the joint stiffer than real contact does. This is quantified in Section [5.3](#sec-contactCheck). These observations motivate the phenomenon-method matrix and decision flowchart presented in Section [5.8](#sec-Deliverables).

<a id="s-2-3"></a>

### 2.3 Modal analysis

Modal analysis decomposes the dynamic response of a structure into a set of independent modes, each characterized by a natural frequency $f_n$, a mode shape $\varphi_n$, and a modal damping ratio $\zeta_n$. For an undamped system, Equation [2.19](#eq-modalEigen) can be used to extract the natural frequencies (eigenvalues) and mode shapes (eigenvectors) \[[9](#ref-9)\].

<a id="eq-modalEigen"></a>

$$
[K]\varphi_n = \omega^2_n[M]\varphi_n,
\tag{2.19}
$$

where $[K]$ is the stiffness matrix, $[M]$ is the mass matrix and $\omega_n = 2\pi f_n$.

<a id="s-2-3-1"></a>

#### 2.3.1 Pre-stressed Modal Analysis

When the structure carries a static preload, in this thesis, bolt pretension, the stiffness changes due to stress stiffening. The eigenvalue problem is then modified to Equation [2.20](#eq-prestressedModal):

<a id="eq-prestressedModal"></a>

$$
[K+K_\sigma]\varphi_n = \omega_n^2[M]\varphi_n,
\tag{2.20}
$$

where $K_\sigma$ is the stress-stiffening matrix computed from the preload state (known as the nonlinear strain, geometric, or initial stress incremental stiffness matrix in finite element literature \[[4](#ref-4)\]). If the prestress analysis is nonlinear, the contact status needs to be frozen at the converged state, which is necessary because the modal analysis is linear. Tensile prestress increases stiffness and raises natural frequencies, whereas compressive stress decreases them. An illustrative analogy would be a guitar string, where the pitch is proportional to the square root of the tension, $f_n \propto \sqrt{T/\mu}$.

<a id="s-2-3-2"></a>

#### 2.3.2 Frequency Response Function

The FRF $H(f)$ is the transfer function from input to output: it describes how a structure responds to a unit harmonic excitation at each frequency. When a random vibration characterized by a PSD $S_{FF}(f)$ is applied, the response PSD $S_{xx}(f)$ follows from Equation [2.21](#eq-Transfer) \[[35](#ref-35)\], \[[5](#ref-5)\]:

<a id="eq-Transfer"></a>

$$
S_{xx}(f) = |H(f)|^2\thinspace  S_{FF}(f).
\tag{2.21}
$$

For a system with mass, damping and stiffness matrices $[M]$, $[C]$ and $[K+K_\sigma]$, the FRF is the inverse of the dynamic stiffness (Equation [2.22](#eq-FRFdirect)), with $\omega = 2\pi f$:

<a id="eq-FRFdirect"></a>

$$
H(\omega) = \left( [K+K_\sigma] - \omega^2[M] + i\omega[C] \right)^{-1}.
\tag{2.22}
$$

Forming this inverse at every frequency is the Direct Frequency Response Analysis and is expensive. In Modal Frequency Response Analysis the FRF is instead assembled by modal superposition from the eigenpairs $(\omega_n, \varphi_n)$ of the prestressed modal problem (Equation [2.20](#eq-prestressedModal)), as given in Equation [2.23](#eq-FRFmodal):

<a id="eq-FRFmodal"></a>

$$
H(\omega) = \sum_n \frac{\varphi_n \varphi_n^{\mathsf{T}}}
{\omega_n^2 - \omega^2 + i\thinspace 2\zeta_n \omega_n \omega},
\tag{2.23}
$$

where $\zeta_n$ is the modal damping ratio of mode $n$. Each mode contributes a single resonant term, and truncating the sum to the retained modes is what makes the modal approach much cheaper than inverting the full system matrices at every frequency. The overall process is illustrated in Figure [2.9](#fig-FRF):

<a id="fig-FRF"></a>

![Figure 2.9. The process of using a Frequency Response Function.](figures/original/transfer.png)

**Figure 2.9.** The process of using a Frequency Response Function.

Because $H(f)$ is a purely structural property, computed once from the modal solution, it can be reused for any input PSD at very low additional cost \[[22](#ref-22)\]. Once the displacement response PSD is known, the stress response PSD at any location follows from the strain-displacement relation (Equation [2.24](#eq-sigma-BDU)):

<a id="eq-sigma-BDU"></a>

$$
\lbrace \sigma\rbrace  = [D][B]\lbrace u\rbrace
\tag{2.24}
$$

where $[B]$ is the strain-displacement matrix, so that $\lbrace \epsilon\rbrace  = [B]\lbrace u\rbrace $, and $[D]$ is the material stiffness matrix, so that $\lbrace \sigma\rbrace  = [D]\lbrace \epsilon\rbrace $ \[[4](#ref-4)\].

In this thesis the excitation is a base acceleration with PSD $S_{aa}(f)$. The modal stress shapes $\Psi^\sigma_n$ are combined with the modal coordinates

<a id="eq-baseModal"></a>

$$
q_n(\omega) = \frac{-\Gamma_n}{\omega_n^2 - \omega^2 + i\thinspace 2\zeta_n\omega_n\omega},
\tag{2.25}
$$

where $\Gamma_n$ is the participation factor of mode $n$ in the excited direction for mass-normalized modes, and $q_n$ is given per unit base acceleration.

<a id="s-2-4"></a>

### 2.4 Random vibration analysis

Random vibration represents a type of signal where amplitude, frequency, and phase cannot be predicted at any given time - it's non-deterministic. Unlike deterministic vibrations, such as harmonic motion, a mathematical equation cannot describe random vibration but is instead described by a PSD \[[9](#ref-9)\].

<a id="s-2-4-1"></a>

#### 2.4.1 Power Spectral Density

The PSD describes how the power of a signal is distributed across frequency. It is usually denoted $S_{xx}$, where the subscript $xx$ indicates the signal, for example, the acceleration PSD is normally denoted $S_{aa}$. The units are $EU^2/Hz$, where $EU$ stands for Engineering Unit \[[9](#ref-9)\], \[[5](#ref-5)\]. For acceleration, the engineering unit is normally $ms^{-2}$ or $g$.

The PSD function shows which frequencies contain the most vibration energy. A peak in the PSD at a particular frequency indicates significant energy content at that frequency. The area under the PSD curve over a frequency range equals the signal's mean-square value, i.e., the square of its RMS in that range \[[20](#ref-20)\], \[[9](#ref-9)\], \[[35](#ref-35)\], \[[5](#ref-5)\]. The RMS is the "average" intensity of the vibration, while the PSD is the distribution of intensity across the spectrum.

The spectral moments (not to be confused with statistical moments) are computed by Equation [2.26](#eq-moments) \[[20](#ref-20)\], \[[22](#ref-22)\]:

<a id="eq-moments"></a>

$$
m_n = \sum^N_{i=1} f_i^n \cdot S_{\sigma, i} \cdot \delta f
\tag{2.26}
$$

<a id="s-2-4-2"></a>

#### 2.4.2 Application of PSD in Fatigue Analysis

The stress-component PSDs for each member of the stress tensor $S$ can be computed from the frequency response, along with some structural computations, where $S = [S_{xx}, S_{yy}, S_{zz}, S_{xy}, S_{yz}, S_{xz}]$. The next step is to compute an equivalent stress PSD, such as the von Mises stress. There are several ways of doing this. One of the most common ways is the Segalman approach, which is described in *"An Efficient Method for Calculating RMS von Mises Stress in a Random Vibration Environment"* \[[41](#ref-41)\]. When a single scalar equivalent stress PSD is computed, there are several ways to perform "Rainflow counting". Since the regular Rainflow algorithm needs a time history, approximations of what Rainflow counting would yield from an equivalent time-domain signal are performed in the frequency domain \[[21](#ref-21)\].

Two common methods are the Dirlik and the Steinberg methods. Both are statistical methods based on the same theory, but with different computational costs and accuracies. Once the equivalent stress PSD and Rainflow counting are performed, the data are used in a damage model, the most commonly used of which is the Miner's Damage Model. The full chain from the multiaxial stress tensor PSD to damage and time-to-failure is summarized in Figure [2.10](#fig-StressToDamage):

<a id="fig-StressToDamage"></a>

![Figure 2.10. The process of computing damage from the multiaxial stress tensor PSDs. Note that one of Dirlik or Steinberg would be used, not both.](figures/original/stress_tensor_to_damage.png)

**Figure 2.10.** The process of computing damage from the multiaxial stress tensor PSDs. Note that one of Dirlik *or* Steinberg would be used, not both.

##### Why principal stresses cannot be taken from the PSD matrix

The original thesis also presented a simpler route: take the eigenvalues of the $3\times3$ matrix of stress-component auto-PSDs at each frequency, treat them as principal stresses, and insert them in the von Mises formula. That route is not valid and has been removed. It was not used in any calculation.

An auto-PSD is a mean-square quantity, not a stress. It does not transform as a stress tensor, and it carries no information about the phase and correlation between the components. A simple counterexample is three uncorrelated normal stresses with the same PSD $G(f)$ and no shear. The eigenvalues are then equal, so the route gives zero equivalent stress and no damage. The correct von Mises PSD is $3G(f)$, because the cross terms vanish. If the three stresses were instead identical and in phase, the state would be hydrostatic and the correct value would be zero. The auto-PSDs are the same in both cases, so they cannot be sufficient. The cross-spectra are needed.

##### Segalman method to compute Equivalent Stress PSD

The Segalman method operates on the full Cross-Power-Spectral-Density (CPSD) matrix of stress components, so the correlation between them is kept \[[41](#ref-41)\].

The Segalman approach uses a quadratic form that directly maps the stress tensor PSD to a scalar equivalent stress PSD.

To perform the Segalman method, some variables are introduced:

1. $p(t)$: von Mises stress at time $t$.

2. $k$: Mode index.

3. $\sigma(t)$: vector of the six non-redundant stress components at time $t$, $\sigma = [\sigma_{xx}, \sigma_{yy}, \sigma_{zz}, \sigma_{xy}, \sigma_{yz}, \sigma_{xz}]^T$.

4. $A_J$: constant matrix of the quadratic form that maps the stress vector to the squared von Mises stress.

5. $q_k(t)$: the $k$th modal coordinate at time $t$.

6. $\Psi_k^\sigma$: column vector of stress components for mode $k$ at a specific node.

Segalman computes the stress vector function in the time domain $\sigma(t)$ by taking the sum of modal coordinates times the stress tensor column vector for each mode. The stress vector at time $t$ is then:

$$
\sigma(t) = \sum_k q_k(t) \Psi^\sigma_k
\tag{2.27}
$$

The von Mises stress equation becomes:

<a id="eq-SegalmanVM"></a>

$$
p^2(t) = \sigma_{xx}^2+\sigma_{yy}^2 + \sigma_{zz}^2 - (\sigma_{xx}\sigma_{yy}+\sigma_{xx}\sigma_{zz}+\sigma_{yy}\sigma_{zz}) + 3(\sigma_{xy}^2+\sigma_{xz}^2+\sigma_{yz}^2),
\tag{2.28}
$$

and is the result of the quadratic form in the stress components:

$$
p^2(t) = \sigma^T(t) A_J \sigma(t)
\tag{2.29}
$$

where $A_J$ is a constant symmetric $6 \times 6$ matrix. For the standard von Mises definition that is given by Equation [2.28](#eq-SegalmanVM), $A_J$ has the form:

$$
A_J =
\begin{pmatrix}
1 & -0.5 & -0.5 & 0 & 0 & 0 \\
-0.5 & 1 & -0.5 & 0 & 0 & 0 \\
-0.5 & -0.5 & 1 & 0 & 0 & 0 \\
0 & 0 & 0 & 3 & 0 & 0 \\
0 & 0 & 0 & 0 & 3 & 0 \\
0 & 0 & 0 & 0 & 0 & 3
\end{pmatrix}
\tag{2.30}
$$

In the frequency domain, the quadratic form is applied to the $6\times 6$ matrix of stress auto- and cross-spectra $S_{\sigma\sigma}(f)$:

<a id="eq-SegalmanTrace"></a>

$$
S_{VM}(f) = \mathrm{trace}\left( A_J\thinspace  S_{\sigma\sigma}(f) \right).
\tag{2.31}
$$

The area under $S_{VM}(f)$ is the mean square of the von Mises stress. The equivalent PSD keeps the energy of the multiaxial stress but not its sign or direction, so its use in a fatigue calculation is an engineering approximation.

##### Dirlik method to perform Rainflow counting in the frequency domain

The Dirlik method builds a semi-empirical PDF to approximate rainflow counting. The PDF $p(S)$ describes the stress *range* $S$. It is given by Equation [2.32](#eq-Dirlik) \[[22](#ref-22)\]:

<a id="eq-Dirlik"></a>

$$
p(S) = \frac{1}{2\sqrt{m_0}} \big( \frac{D_1}{Q}e^{-\frac{Z}{Q}} + \frac{D_2Z}{R^2}e^{-\frac{Z^2}{2R^2}}+D_3Ze^{-\frac{Z^2}{2}} \big),
\tag{2.32}
$$

where the variables are defined by:

1. $x_m = \frac{m_1}{m_0} \sqrt{\frac{m_2}{m_4}}$

2. $\nu_p = \sqrt{\frac{m_4}{m_2}}$ (peak rate), $\nu_0 = \sqrt{\tfrac{m_2}{m_0}}$ (zero-upcrossing rate)

3. $\gamma = \frac{\nu_0}{\nu_p} = \frac{m_2}{\sqrt{m_0m_4}} = \frac{\text{number of upward zero crossings}}{\text{number of peaks}}$ (irregularity factor, equal to 1 for a narrowband process and lower for a broadband one).

4. $R=\frac{\gamma-x_m-D_1^2}{1-\gamma-D_1+D_1^2}$

5. $Z = \frac{S}{2\sqrt{m_0}}$, the stress range normalized by twice the RMS stress

6. $D_1 = \frac{2(x_m-\gamma^2)}{1+\gamma^2}$, $D_2 = \frac{1-\gamma - D_1+D_1^2}{1-R}$, $D_3 = 1-D_1-D_2$

7. $Q = \frac{1.25(\gamma-D_3-D_2R)}{D_1}$

<a id="fig-DirlikMoments"></a>

![Figure 2.11. The spectral moments used in the Dirlik method.](figures/original/peaks.png)

**Figure 2.11.** The spectral moments used in the Dirlik method.

Once $p(S)$ is known, the expected damage during the exposure time $T$ is according to Equation [2.33](#eq-damage) \[[20](#ref-20)\]:

<a id="eq-damage"></a>

$$
D = \nu_p T\int^\infty_0 \frac{p(S)}{N_f(S)}dS.
\tag{2.33}
$$

The SN-curve in this thesis is written for the stress *amplitude* $S_a = S/2$, as $N_f(S_a) = C S_a^{-m}$. The damage per time is then

<a id="eq-damageRate"></a>

$$
\dot{D} = \nu_p \int^\infty_0 \frac{(S/2)^m}{C}p(S)dS.
\tag{2.34}
$$

The fatigue life is $T_f = \tfrac{1}{\dot{D}}$.

##### Steinberg method to perform Rainflow counting in the frequency domain

The Steinberg method does not compute a specific PDF, but assumes a Gaussian distribution of stress cycles, and uses stress levels derived from the RMS stress response \[[22](#ref-22)\]. This means that:

- 68.27 % of cycles fall within the $\pm 1\sigma$ band (one standard deviation, $k=1$) stress level,

- 27.18% of cycles fall within the $\pm 1\sigma$ to $\pm 2\sigma$ band (two standard deviations, $k=2$) stress level and

- 4.28 % fall within the $\pm 2\sigma$ to $\pm 3\sigma$ band (three standard deviation, $k=3$) stress level.

The three ratios sum up to 68.27 + 27.18 + 4.28 = 99.73 %, the remaining 0.27 % of cycles that exceed the $3\sigma$ level are neglected. This "Three-band technique" needs only a sum over three stress levels instead of an integral.

The number of cycles within each stress level $k\cdot\sigma$, where $k = 1, 2, 3$, depends on the statistical frequency $f_0$ and the exposure time $T$. For example, the number of cycles counted at the $1\sigma$ level is

$$
n_{1\sigma} = 0.6827\cdot f_0 \cdot T.
\tag{2.35}
$$

The statistical frequency is computed as

<a id="eq-statisticalFrequency"></a>

$$
f_0 = \frac{1}{2\pi}\frac{\dot{\sigma}_{RMS}}{\sigma_{RMS}} = \sqrt{\frac{m_2}{m_0}},
\tag{2.36}
$$

where $\dot{\sigma}_{RMS} = 2\pi\sqrt{m_2}$ is the RMS of the stress rate, and $\sigma_{RMS}$ is the RMS stress.

The total damage is then computed with Miner's rule for the three bands:

$$
D = \frac{n_{1\sigma}}{N_{1\sigma}} + \frac{n_{2\sigma}}{N_{2\sigma}} + \frac{n_{3\sigma}}{N_{3\sigma}},
\tag{2.37}
$$

where $N_{k\sigma}$ is read from the SN-curve at stress level $k\cdot \sigma_{RMS}$.

##### Mean Stress Correction

Most standard fatigue analysis methods assume the mean stress is zero, but this is rarely true. Especially for a bolted joint, a pretension is already determined. Therefore, an equivalent "zero-mean" stress must be computed, and there are different ways of doing this here as well. Two common ways to perform mean stress correction are the Goodman and Gerber models \[[12](#ref-12)\]. Both are based on the same variables and the same theory, but with different approaches. The relationship in Equation [2.38](#eq-Goodman) explains the linear Goodman curve, and Equation [2.39](#eq-Gerber) explains the quadratic Gerber curve. Both are seen in Figure [2.12](#fig-Haigh).

<a id="eq-Goodman"></a>

$$
\frac{S_a}{S_e} + \frac{S_m}{S_u} = 1,
\tag{2.38}
$$

<a id="eq-Gerber"></a>

$$
\frac{S_a}{S_e} + \left(\frac{S_m}{S_u}\right)^2 = 1,
\tag{2.39}
$$

where for random vibration the mean stress $S_m$ is the static stress around which the structure vibrates. At a given point it is the local static stress from the preload. The nominal value in the threaded part of a bolt is the pretension divided by the tensile stress area, taken from tables or computed using Equation [2.1](#eq-TensileStressArea). The alternating stress $S_a$ is derived from the stress PSD, if using Steinberg, it is one of $1\sigma$, $2\sigma$, or $3\sigma$ RMS stress levels.

If the Dirlik approach is being used, the mean stress correction is typically applied by modifying the fatigue coefficient $C$ before calculating the expected damage rate. This yields an effective fatigue coefficient $C_{eff}$ that accounts for the static preload (Equation [4.4](#eq-C-eff-Goodman)). The correction is only as good as the mean stress that is put into it. It must come from the preload step, and it loses its meaning when the local linear-elastic stress approaches the ultimate strength.

<a id="fig-Haigh"></a>

![Figure 2.12. Illustration of the difference in Gerber and Goodman formulations. Goodman is simpler and more conservative. Conditions within the striped area are not subject to fatigue failure, but may still exhibit other effects from random vibration.](figures/original/haigh.png)

**Figure 2.12.** Illustration of the difference in Gerber and Goodman formulations. Goodman is simpler and more conservative. Conditions within the striped area are not subject to fatigue failure, but may still exhibit other effects from random vibration.

##### Miner Damage Model in the frequency domain

Miner's rule has been mentioned and used in the explanation of the "rainflow approximation methods", but also deserves its own section. Miner's rule is a theory of damage accumulation under variable-amplitude loading. It claims that the sum of ratios of cycles per the fatigue life at some amplitude determines the total damage, as seen in Equation [2.40](#eq-miners):

<a id="eq-miners"></a>

$$
D = \sum_i \frac{n_i}{N_i}
\tag{2.40}
$$

where $n_i$ is the number of cycles experienced, and $N_i$ is the number of cycles to failure at the ith stress amplitude level. Fatigue failure is predicted when $D\ge 1$.

The Sandia report refers to Bannantine's work "Fundamentals of Metal Fatigue Analysis" \[[3](#ref-3)\], and explains that the theory is generally accurate, but can in some cases be non-conservative.

> *"Bannantine notes that Miner's rule can be non-conservative for two-level tests where the initial level is a high amplitude and the second level is a low amplitude. Bannantine also notes that tests using random histories with several stress levels show very good correlation with Miner's rule."* - Sandia National Laboratories \[[11](#ref-11) p.32\].

The non-conservativeness stems from the assumption that the damage contribution from each stress cycle is independent of the loading sequence. For random vibrations, the stress history is not deterministic and should not be interpreted as a set of independent constant-amplitude cycles taken directly from individual PSD frequency bins. A stress PSD describes how the variance of the stress is distributed over frequency. Spectral fatigue methods therefore first reduce the PSD to spectral moments and characteristic rates, such as the zero-upcrossing rate and peak rate (Figure [2.11](#fig-DirlikMoments)). These quantities are then used to estimate an expected stress range or stress amplitude distribution. Fatigue damage is computed from this expected distribution using Miner's rule. For the three-band method, the number of cycles to failure in each band follows from Equation [2.41](#eq-stressCycles). Dirlik's method estimates the probability density of the rainflow range from spectral moments and combines it with the SN-curve to obtain an expected damage rate.

<a id="eq-stressCycles"></a>

$$
N_k = N_r\left(\frac{\sigma_r}{k\sigma_1}\right)^m
\tag{2.41}
$$

where

- $N_k$ is the number of cycles to failure at the stress amplitude $k\sigma_1$.

- $N_r$ is the number of cycles to failure at a reference point, usually $N_r = 10^3$.

- $\sigma_1$ is the $1\sigma$ (one standard deviation) RMS stress from the frequency analysis.

- $\sigma_r$ is the stress to fail at the reference point $(N_r; \sigma_r)$.

- $m$ is the exponent of the SN-curve. The slope of the curve in log-log scale is $b = -1/m$.

- $k$ is the number of standard deviations - k=1 means $1\sigma$.

The three regions of the SN-curve and the fatigue limit FL separating finite-life from infinite-life behavior are illustrated in Figure [2.13](#fig-SN-curve):

<a id="fig-SN-curve"></a>

![Figure 2.13. SN-curve showing the three fatigue life regions. b is the slope in the finite-life (high-cycle) region and FL is the fatigue limit separating finite-life from infinite-life behavior.](figures/original/sn_curve.png)

**Figure 2.13.** SN-curve showing the three fatigue life regions. $b$ is the slope in the finite-life (high-cycle) region and FL is the fatigue limit separating finite-life from infinite-life behavior.

It is not correct to treat each frequency line of a stress PSD as a separate constant-amplitude load and to sum the damage of the lines. The amplitude of such a "line" depends on the chosen frequency resolution, and the peaks of the real signal arise from all frequencies together. The original thesis contained a derivation of that kind (its Equations 2.44-2.48). It was not used in the calculations and has been removed here. The damage rates in this thesis come from Equation [2.34](#eq-damageRate) for Dirlik and from the three-band sum for Steinberg.

<a id="sec-SCF"></a>

### 2.5 Stress Concentration Factors

According to *"Numerical and theoretical studies of bolted joints under harmonic shear displacement"* by Liu *et al.*, the stress concentration factor varies with thread type. In their computational analysis, they found that, for their specific model, the stress concentration factors were $4$ for the first thread, $2$ for the second, $1.5$ for threads 3-6, and $1$ for the seventh used thread. This means that the first active thread experiences 400 % of the nominal stress \[[29](#ref-29)\].

The NASA report *"Stress Concentrations in Screw Threads"* by G. Peter O'Hara shows that Heywood's equation matches results from fully detailed Nastran models \[[36](#ref-36)\]. This theory is presented here for completeness. It requires detailed thread geometry that is not part of the threadless solid bolt model used in this thesis. The cross-validation in Section [4.6](#sec-validity), therefore, used the tabulated SCF $K_t = 3.8$ from Shigley rather than computing Heywood's formula numerically. The Heywood equation is a semi-empirical equation that is defined by Equation [2.42](#eq-Heywood):

<a id="eq-Heywood"></a>

$$
\sigma_F = \left[1 + 0.26\left(\frac{e}{R}\right)^{0.7}\right]\cdot \left[ \frac{1.5a}{e^2} + \sqrt{\frac{0.36}{be}} (1+\frac{1}{4})\sin(\gamma) \right] \frac{W}{T}
\tag{2.42}
$$

According to Brennan (*"Fatigue and Fracture Mechanics Analysis of Threaded Connections"*), the Heywood formulation of SCF is derived from studies of tensile fillet stresses in loaded projections \[[10](#ref-10)\]. He found that the proximity of the applied load to the fillet significantly affected the tensile stresses and derived an empirical formula of the form:

$$
K_{T, total} = K_{T, bend} + \frac{K_{T, \sigma}}{\sqrt{1 + constant\cdot K_{T, \sigma}}},
\tag{2.43}
$$

where the value of the constant differs for various thread forms. A parametric equation for the stress concentration factor was derived as a function of pitch, tooth height, wall thickness, and the fraction of the overall applied load carried by the tooth.

The approach that Brennan explains follows:

1. Compute axial load on the thread ($F_S = \Phi\cdot F_L \rightarrow F_{tooth} = \alpha_1F_S$), where $\alpha_1$ is the load fraction carried by the first engaged thread, typically $\alpha_1 \approx 0.30 - 0.38$ according to Sopwith's thread load distribution \[[10](#ref-10)\].

2. Compute the thread-root SCF using Heywood's formula ($K_{T, total}$).

3. Combine preload and dynamic axial load, the total local stress at the first engaged thread is $\sigma_{local} = K_{T, total} \cdot \frac{F_{tooth}}{A_{thread\thickspace  root}}$.

This is also compliant with *Shigley's Mechanical Engineering Design*, where table 8-16 states that the stress concentration of metric threaded fasteners is 3.0 for rolled threads and 3.8 for cut threads of metric grade 10.9 \[[12](#ref-12) p.437\] (rolled and cut are manufacturing techniques for bolts). They also provide a stress concentration factor of 2.3 for the under-head fillet.

<a id="sec-FEA"></a>

### 2.6 Finite Element Analysis

When the FEM is used to perform an analysis, the resulting analysis is called a Finite Element Analysis (FEA). It is a method for discretizing complex equations into a set of simpler equations that together define a distribution that approximates the original equation (the numerical model). A finite element solution resolves only that model and cannot solve information the model does not contain \[[4](#ref-4)\].

The accuracy and cost of the analysis depend on the element type, mesh density, the mathematical model, and the contact assumptions. Real-world responses are generally nonlinear, whereas many efficient analyses (such as frequency response) assume linearity. The prestressed linear perturbation method handles this by first running a nonlinear static step to establish the preloaded contact state, then linearising the system about that step for subsequent dynamic analyses.

The choice of how to represent the bolt itself substantially changes both the cost and the response quantities the model can produce.

<a id="s-2-6-1"></a>

#### 2.6.1 Bolt representations in FEA

The bonded, beam and solid representations below follow the bolt modeling techniques compared by Montgomery \[[30](#ref-30)\] and benchmarked against experiment by Kim *et al.* \[[27](#ref-27)\].

**Bonded surface representation.** The bolt is replaced by a bond between the clamped members, with no bolt body that carries load. There is no bolt geometry to extract stress from, and no degree of freedom for friction. The bonded representation cannot capture phenomena that depend on bolt-body stress or relative motion between the clamped members \[[30](#ref-30)\]. The size of the bonded area is a modeling choice. It decides how stiff the joint is and where the load is transferred, and it should correspond to the area that the preload actually keeps closed.

**Beam representation.** The bolt shank is represented by a CBAR beam element with the cross-sectional properties of the shank (area, second moment of area, polar moment). The beam is connected to the clamped members at the head and nut-bearing surfaces, typically via rigid couplings or distributed coupling elements. The beam element itself is very cheap and captures the axial and bending response of the shank. The model still needs contact and preload between the clamped members, and that part can dominate the cost. The beam does not resolve local stress concentrations at the head fillet or the threads.

**CBUSH representation.** A scalar CBUSH element is a 6-DOF spring. Each of the six stiffness coefficients (three translational, three rotational) is assigned according to a derivation procedure described in Section [4.5](#sec-CBUSH-Stiffness). The CBUSH representation costs the same as the beam when the rest of the model is the same. It gives bolt forces and moments, but it lacks a physical bolt body and therefore cannot directly produce bolt-region stresses.

**Threadless 3D solid representation.** The bolt is modeled using three-dimensional solid elements that resolve the head, shank, and nut geometry, but the shank is modeled as a smooth cylinder without any threaded geometry. Preload is applied as a tensile load across a cut section in the shank. The threadless solid captures bolt-body stresses, including head-fillet stress concentration if the fillet radius is modeled and resolved, but it cannot capture thread-root stress concentration or thread-engagement load distribution \[[30](#ref-30)\].

**Fully threaded 3D solid.** A complete representation with threaded geometry, frictional thread contact, and frictional contact at the nut bearing surface. It is included in the phenomenon-method matrix because it is the only representation capable of capturing thread-root SCFs and stage-2 self-loosening, but it is not part of the four-model computational benchmark.

<a id="sec-standards"></a>

### 2.7 Vibration test standards

Two standards are used in this thesis to define the random vibration input. These are described in Subsection [2.7.1](#NASA) and [2.7.2](#T43A).

<a id="NASA"></a>

#### 2.7.1 NASA-STD-7001B

The NASA-STD-7001B (Payload Vibroacoustic Test Criteria) establishes testing requirements for spaceflight hardware, providing acceleration PSD specifications that define minimum test levels across different frequency ranges \[[34](#ref-34)\].

<a id="T43A"></a>

#### 2.7.2 MIL-STD-810G

The MIL-STD-810G, Method 514.6 (Vibration), defines vibration exposure environments for military equipment. It provides PSD profiles organized by vehicle category (common carrier trucks, wheeled vehicles, aircraft), derived from field measurements \[[17](#ref-17)\].

Both standards express the vibration environment as acceleration PSD curves, making them directly applicable as input to the frequency-domain analysis chain adopted in this thesis.

<a id="chp-relatedwork"></a>

## Chapter 3. Related Work

Research on bolted joints is a vital area within structural and mechanical engineering. Yet, a significant gap is found in the review of related work. There is no universal, efficiency-aware guideline for selecting a bolt modeling strategy in finite element analysis for random-vibration fatigue. The literature presents different bolt modeling approaches: bonded contacts, beam elements, 3D solids without threads, and 3D solids with threads, each with different accuracy and cost.

<a id="s-3-1"></a>

### 3.1 Submodelling techniques and dimension reduction

Submodelling is a common way to buy local accuracy without paying for it globally: a coarse global model supplies displacement or force boundary conditions to a refined local model of the detail of interest (reducing domain) \[[14](#ref-14)\]. The method is well established for static loading, much less for dynamics. An RMS deformation is not a physically meaningful deformation that can be used in a submodel the way a static one can. Workarounds exist, but none validated for threaded joints was found, so thread submodelling has been left out of scope for this thesis.

An alternative to reducing the domain is to reduce the dimensionality. In *"Analysis of the stress and load distribution of an assembled screw including threaded contact"*, C. Hollenbeck let the threaded joint be represented as a fully 2D axisymmetric model, allowing an extremely fine mesh through the thread profile while keeping material nonlinearity and all mechanical contacts \[[23](#ref-23)\]. The catch is that it only holds when geometry and loading are near axisymmetric. It would not be useful for the bending and transverse loads that characterize a random vibration environment. It is therefore discarded for this thesis.

###### Relation to this thesis.

While submodelling and dimensionality reductions are approaches worth investigating further, they are not within scope for this thesis since it would shift the aim from practical guidelines, into establishing a defensible submodelling scheme for the frequency domain.

<a id="sec-bolt-modeling"></a>

### 3.2 Bolt modeling fidelity and the accuracy-cost Trade-Off

The FEA of bolted joints involves a fundamental trade-off between model fidelity and computational cost. High-fidelity models that represent the bolt, nut, and clamped members using three-dimensional solid elements can capture complex nonlinear contact phenomena, including slipping, joint opening, and preload loss under dynamic loading \[[23](#ref-23)\], \[[27](#ref-27)\]. Ahmad *et al.*, for instance, used 3D FEA with the Extended Finite Element Method (XFEM) to predict bearing strength and failure modes in composite joints \[[1](#ref-1)\], demonstrating that detailed solid models can serve as an accuracy baseline, but for structures that contain many fasteners, full solid modeling becomes computationally expensive. Simplified techniques using beam elements, springs, or bonded contacts have therefore been developed.

Hollenbeck compared a fully detailed 2D axisymmetric thread model with a simplified 3D thread for a single screw. Material nonlinearity and all mechanical contact pairs were included. The comparison showed that geometric thread fidelity measurably affects the head-fillet stress concentration and the load distribution along the engaged threads, and that 2D axisymmetric models reach a level of detail impractical to mesh in 3D \[[23](#ref-23)\].

Kim *et al.* compared four modeling configurations - solid bolt, coupled bolt, spider bolt, and no-bolt models - and validated them against static experiments and modal tests \[[27](#ref-27)\] on a single-bolt specimen. They found that the solid bolt model yields the most accurate stress and dynamic response. Still, the coupled bolt model achieves similar global behavior while requiring significantly less computational time and memory. This study is directly relevant to this thesis because it demonstrates that bolt representation can trade accuracy for cost. However, Kim *et al.* limited their work to static loading and modal analysis and did not consider random-vibration fatigue. The geometry used in this thesis is directly taken from this reference, see Chapter [4](#chp-method) and Figure [4.2](#fig-Drawing1).

Kang *et al.* extended this accuracy-cost question to random fatigue loading, comparing a solid bolt model with a simplified bolt model on a wind turbine. They confirmed that the simplified bolt representation is significantly more efficient in computational time and memory, and used it with an SN-curve and the Palmgren-Miner linear damage rule to predict fatigue life under random loads. Their work supports the use of simplified bolt representations for global fatigue assessment, but used a single load case and does not benchmark several fidelities against each other \[[26](#ref-26)\].

Naruse and Shibutani \[[33](#ref-33)\] used 3D FE models of bolted joints to evaluate the equivalent axial and bending stiffness of the clamped plates and compared the results with the VDI 2230 analytical prediction. They found that VDI 2230 gives slightly larger stiffness than the FE results, which makes evaluations based on the standard non-conservative for the bolt internal force. A simplified shell-and-beam modeling technique that builds on the same VDI compliance framework was developed in earlier work by the same group \[[32](#ref-32)\]. Ding and Elkady found in *"Generalized spring model for steel bolts in tension considering uncertainty and loading speed"* that the VDI 2230 stiffnesses could be as much as 50 - 70 % higher than experimental data \[[18](#ref-18)\]. This finding is important for the present work because it motivates using FEA as a complement to analytical baselines rather than only replicating them.

Omar *et al.* addressed the same problem from a model-updating perspective. They proposed two FE representations of a bolted joint structure for predicting dynamic behavior and updated their parameters against experimental modal data, showing that the choice of element type at the joint location strongly affects the predicted natural frequencies even after updating \[[38](#ref-38)\].

An *et al.* reviewed fatigue behavior and failure modes in composite and metal bolted joints \[[2](#ref-2)\]. Their review covers a broad range of theoretical models but does not address the trade-off between computational efficiency and prediction accuracy in sufficient detail to support a decision framework.

According to *Handbok om skruvförband* \[[13](#ref-13)\], the external load is generally not applied at the surface of the clamped members but somewhere inside them, which causes a decrease in internal residual clamp force in the joint.

###### Relation to this thesis.

The studies above establish that different bolt representations produce different accuracy and cost outcomes. However, none of them extend the comparison to random-vibration fatigue loading with several bolt representations. This thesis addresses that gap by comparing four representations under PSD excitation, with stress deviation, relative life, and cost from the same solver, and by guiding the user in selecting a model that captures the critical phenomena at acceptable cost.

<a id="sec-spectral-fatigue"></a>

### 3.3 Spectral fatigue life prediction methods

Frequency-domain fatigue methods avoid the computational expense of time-domain cycle counting by deriving a stress amplitude PDF directly from the stress PSD. All spectral methods rely on the spectral moments $m_0, m_1, m_2, m_4$ of the stress PSD to calculate the expected zero-crossing and peak rates. The cumulative damage is then computed using the Palmgren-Miner linear damage rule in combination with the material SN-curve.

Halfpenny reviewed some frequency-domain fatigue methods, including the Steinberg and Dirlik approaches that are used in this thesis. He showed, by comparison with rainflow-counted time-domain results, that the Dirlik method yields the closest agreement across narrow- and broadband-PSD cases \[[21](#ref-21)\]. Demirel and Kayran provided a detailed implementation of the Dirlik damage model for vibration fatigue analysis \[[15](#ref-15)\]. Together, these two references provide the algorithmic basis for the fatigue post-processing used in the present thesis.

For multiaxial random vibration, the 6x6 stress PSD tensor must be reduced to a scalar equivalent before a spectral method can be applied. Segalman *et al.* derived an efficient expression for the RMS von Mises stress in linear structures excited by random loads, expressed in terms of the auto- and cross-spectral densities of the stress components \[[41](#ref-41)\].

###### Relation to this thesis.

The reviewed spectral methods form the fatigue post-processing stage of the analysis chain used in this work. The Segalman von Mises is used to construct the equivalent stress PSD, the spectral moments are computed from that PSD, and the Dirlik method is then applied to all four bolt representations. By keeping the algorithm constant across all four bolt representations and load cases, this thesis isolates the effect of bolt representation on the predicted fatigue life.

<a id="sec-experimental"></a>

### 3.4 Experimental validation of nonlinear joint dynamics

Roettgen *et al.* conducted an experimental-analytical study using the Brake-Reuß Beam to validate two approaches for predicting the dynamic behavior of structures with nonlinear joints in *"Substructuring of a nonlinear beam using a modal Iwan framework Part I"* and *Part II*. The first approach was a finite element model with discrete Iwan joints. Three separate Iwan elements (nonlinear elements designed to reproduce bolt slip) were placed at the bolt locations, each described by four parameters calibrated by comparing model predictions with measurements of the physical structure. The second approach was experimental-analytical substructuring with modal Iwan models. Modal testing on the physical model with the same geometry yielded the first two elastic modes of vibration, each fitted with an Iwan element that captures the modal response as a function of amplitude. Coupling these Iwan modal models enabled accurate prediction of the response \[[39](#ref-39)\], \[[40](#ref-40)\].

Brake *et al.* review the state of the art in modeling friction and slip in jointed structures in *"Testing and Modeling of Friction and Slip in Mechanical Interfaces: State of the Art and Perspectives for the Next Decade"*, and found that jointed interfaces can strongly affect the nonlinear dynamics of structures even though the relevant contact features are much smaller than the global structure \[[8](#ref-8)\]. In particular, they noted that bolted lap joints typically exhibit only weak stiffness nonlinearities, seen as small amplitude-dependent shifts in natural frequency, but much stronger nonlinear damping due to frictional micro-slip at the interface. This behavior was illustrated by a reduction in natural frequency of approximately 1-2% and an increase in damping of roughly 5-10 times the low-amplitude value. This supports the use of Iwan-type models, which are well-suited to capturing micro-slip behavior, while also highlighting that macro-slip, wear evolution, and the underlying interface physics remain difficult to validate and remain open challenges in joint modeling.

Lacayo *et al.* compared a time-domain whole-joint Iwan approach (a single lumped Iwan element representing the global nonlinear response of the entire bolted joint, rather than one Iwan element per node-pair) with a frequency-domain multi-harmonic balance approach for the Brake Reuß Beam in *"Nonlinear modeling of structures with bolted joints: a comparison of two approaches based on a time-domain and frequency-domain solver"* and found that the two methods predict the experimental nonlinear response with comparable accuracy \[[28](#ref-28)\]. This supports the broader use of frequency-domain solvers for jointed-structure dynamics. However, both methods are nonlinear and therefore complement rather than directly justify the linear prestressed modal analysis used in the present thesis.

###### Relation to this thesis.

The Iwan-based approaches capture amplitude-dependent damping and stiffness, phenomena that are *not* represented by the method used in this thesis.

The comparison between the linear perturbation results of this thesis and the nonlinear experimental data from Roettgen *et al.* and Lacayo *et al.* \[[28](#ref-28)\], therefore, provides a natural validity boundary. When the excitation amplitude is large enough for micro-slip and contact-state changes to dominate the response, the linear perturbation assumption becomes inadequate, and nonlinear methods are required. The slip check in Section [5.2.4](#sec-slip) shows how far the studied load cases are from that boundary.

<a id="Analytical-Standards"></a>

### 3.5 Analytical baselines

The VDI 2230 is a standard that provides a systematic calculation framework for bolted joints, including the equivalent cone model for clamped-member compliance, the torque-tension relationship, and the load factor \[[46](#ref-46)\]. As discussed, several FE studies have shown that VDI 2230 over-predicts axial stiffness by a margin large enough to be relevant for fatigue assessment \[[33](#ref-33)\], \[[18](#ref-18)\].

The Sandia guideline (SAND2008-0371) reviews three clamped-member stiffness models, the Bickford Q-factor approach, the VDI conical frustum, and the DMP correlation and recommends DMP for its close agreement with detailed axisymmetric FE results across a wide range of joint geometries \[[11](#ref-11)\]. In the original thesis, the DMP method was said to enter the axial CBUSH stiffness $K_3$. The value that was used contains only the bolt (see Section [4.5](#sec-CBUSH-Stiffness)).

###### Relation to this thesis.

The VDI 2230 bolt compliance provides the axial and bending stiffness of the CBUSH bolt representation. The clamped-member stiffness methods are used for comparison only. The vibration test standards supply the PSD load cases that drive the dynamic analysis and, ultimately, the fatigue life prediction.

<a id="sec-summary"></a>

### 3.6 Summary and research gap

The sections above show that individual elements of the bolt-fatigue-FEA problem are well covered in the literature:

1. Spectral fatigue methods (Halfpenny, Dirlik, Segalman, Steinberg)

2. Bolt modeling fidelity in static and modal analysis (Kim *et al.*, Naruse *et al.*, Omar *et al.*)

3. Experimental characterization of nonlinear joint dynamics (Lacayo *et al.*).

4. Test standards and analytical frameworks provide both the loading environment and the stiffness/ preload references needed for verification.

No existing study, however, systematically maps physical phenomena in bolted joints under random vibration to the cheapest adequate FE-model, nor provides a quantitative accuracy-cost indicator for that mapping. This thesis reduces that gap in three ways:

1. By testing four bolt representations of different fidelity: Bonded, Beam, CBUSH, and threadless Solid.

2. By reducing the results to a phenomenon-method matrix and a decision flowchart

3. By quantifying the accuracy-cost trade-off across two standardized random-vibration profiles and two loading directions.

The literature establishes effective methods for simplified stiffness modeling \[[32](#ref-32)\] and different fatigue life predictions under random loads \[[50](#ref-50), [26](#ref-26), [41](#ref-41), [15](#ref-15)\]. However, no study in the reviewed literature quantifies the trade-off between bolt modeling fidelity and predictive accuracy *specifically* for random vibration fatigue.

While Kim *et al.* compared bolt models under static and modal conditions \[[27](#ref-27)\], Demirel and Kayran \[[15](#ref-15)\], and Segalman *et al.* \[[41](#ref-41)\] demonstrated spectral fatigue methods, no comparison of accuracy and solver cost in the frequency domain was found. This thesis reduces the identified gap by combining the Bonded, Beam, CBUSH, and threadless Solid bolt representations with the spectral fatigue analysis chain and evaluating them under two different acceleration PSD loadings.

The literature demonstrates substantial expertise in bolted-joint design, preload analysis, and fatigue assessment under dynamic loading. It also shows that several modeling strategies are available. However, the reviewed work does not provide clear engineering guidelines for selecting model fidelity in FEA, specifically for random-vibration fatigue applications. In particular, there is a lack of practical guidance that relates 1) the physical phenomenon of interest, 2) the required modeling fidelity, and 3) the resulting trade-off between computational cost and predictive accuracy. Addressing this gap is the main contribution of this thesis.

In summary, the literature provides information about all three problems: 1) Analytical bolt-stiffness, 2) Spectral fatigue damage, and 3) Non-linear joint dynamics under test standards.

It does, however, not bring them together into a systematic comparison of competing finite-element bolt representations for random-vibration fatigue in terms of accuracy and cost. The specific gap that this thesis addresses is the lack of a quantitative, reproducible method for selecting a finite-element bolt representation based on the physical phenomenon of interest, the required fatigue accuracy, and the computational cost of the simulation.

The thesis reduces this gap in two ways. First, it constructs a phenomenon-method matrix that maps relevant physical phenomena to the minimum useful model fidelity and to analysis based on prior theory and literature. Second, it constructs a four-model comparative computational experiment (Chapter [4](#chp-method)) that evaluates each model against a solid reference under two standardized PSDs and two loading directions (Chapter [5](#chp-results)). Together, these two parts provide a structured basis for engineering model selection before any simulations are run.

<a id="chp-method"></a>

## Chapter 4. Method

The method combines a qualitative, literature-based capability map with a quantitative, comparative finite-element benchmark. The capability map identifies which physical phenomena in bolted joints under random vibration require which analysis type and model fidelity. The benchmark evaluates several bolt modeling strategies against each other with respect to fatigue-relevant response and computational cost in one single-bolt joint. Both are used to support the phenomenon-method matrix (Table [5.16](#tab-phenomenaMethodMatrix)) and the decision flowchart (Figure [5.7](#fig-decisionTree)).

The method is designed to answer the research question:

> *How can guidelines for finite element modeling of bolted joints be defined to optimize accuracy per cost with respect to fatigue analysis and phenomena caused by random vibration?*

and to test the hypothesis in Section [1.2](#sec-problemStatement).

<a id="s-4-1"></a>

### 4.1 Research method

The qualitative part is a literature- and theory-based study that identifies which physical phenomena are relevant, the level of model fidelity required, and the type of analysis needed to capture them.

The quantitative part (Figure [4.1](#fig-researchMethod)) is a controlled computational study. One independent variable, the bolt representation, is varied. Geometry, plate mesh, preload, solver, damping, and evaluation region are the same for all models. Two PSDs (NASA and T43A) and two loading directions (transverse and axial) give four load cases. With four representations this gives 16 main cases, as in the original thesis. The bonded representation was run with three different bonded areas, so that the effect of that choice could be separated from the effect of the method.

*Transverse* loading acts along the plates, perpendicular to the bolt axis. *Axial* loading acts parallel to the bolt axis. Since it is applied to the plates, it bends them and loads the joint mainly with a bending moment.

<a id="fig-researchMethod"></a>

![Figure 4.1. Flowchart of the comparative computational experiment.](figures/research_method.png)

**Figure 4.1.** Flowchart of the comparative computational experiment.

Three checks were added that the original thesis did not contain: a mesh study for all models and load cases, a second friction value, and a comparison between frozen and real frictional contact.

The model definition, the evaluation region, the measures, and most acceptance limits were written down before the first solution. Later changes are recorded in the project files. The following definitions are used:

- Reference: the threadless solid bolt with friction contact in the preload step and frozen contact in the vibration step.

- Main measure: the volume-weighted 95th percentile (P95) of the RMS von Mises stress in the clamped members, relative to the reference. The sign of the deviation is kept.

- Life measure: the life at the volume-weighted 95th percentile of the Dirlik damage rate in the same region, relative to the reference.

- Reported but not used for selection: maximum nodal RMS stress, minimum nodal life, and the Ranking Index of the original thesis.

- Cost: solver wall-clock time and CPU time from the same solver, computer, and mesh level as the stresses.

- A difference between two models is only interpreted if it is larger than the change in the ratio caused by mesh refinement.

<a id="sec-justification"></a>

### 4.2 Justification of reference model

The comparative experiment requires a reference against which the simplified bolt models are compared. Four candidates were considered: a physical test, a fully threaded 3D solid bolt with frictional contacts, an analytical solution, and a threadless 3D solid bolt.

<a id="s-4-2-1"></a>

#### 4.2.1 Why not a physical test

A measured stress or fatigue life would be the strongest form of reference. It would require specimen and fixture design, preload control, vibration test planning, and strain measurement. This is outside the scope of the thesis and is the most important future work. Only the natural frequencies measured by Kim *et al.* \[[27](#ref-27)\] could be used.

<a id="s-4-2-2"></a>

#### 4.2.2 Why not a fully threaded solid

A solid with threads and frictional thread contact captures more phenomena than the other candidates. It requires a much finer mesh and more contact calculations. Combined with frozen contact it would behave much like the threadless solid outside the thread, so the extra cost would only be justified together with a nonlinear transient analysis.

<a id="s-4-2-3"></a>

#### 4.2.3 Why not an analytical solution

Analytical solutions are quick and free from discretization error, and they are used here to check preload, nominal stress, and stiffness. They are based on simplified geometry and load paths and do not give the stress field in the clamped members.

<a id="s-4-2-4"></a>

#### 4.2.4 Why the threadless solid

The threadless solid represents the head, washer, shank, nut, and both plates as separate bodies, so the bearing surfaces and the contact between the plates are part of the solution. It is also the most detailed model that is commonly used in practice.

The threadless solid is not the truth. It has frozen contact during vibration, no thread, and linear material. Therefore it is called a reference in this thesis, and it was tested against real contact (Section [5.3](#sec-contactCheck)).

<a id="sec-FEmodel"></a>

### 4.3 Finite element model

The geometry comes from Kim *et al.* \[[27](#ref-27)\] and is shown in Figure [4.2](#fig-Drawing1). Two steel plates, each 8.46 mm thick, are joined in a single lap by one M10 bolt with a nut and a 1.6 mm washer under the head. The end of the lower plate is fixed and the end of the upper plate is free. The base acceleration is applied in one direction at a time.

<a id="fig-Drawing1"></a>

![Figure 4.2. The joint geometry, boundary condition, and excitation directions. Dimensions in mm. Drawn from the model data.](figures/joint_drawing.png)

**Figure 4.2.** The joint geometry, boundary condition, and excitation directions. Dimensions in mm. Drawn from the model data.

The model was built and solved in CalculiX 2.23 \[[52](#ref-52)\]. It is a half model with symmetry in the plane through the bolt axis along the plates, since geometry, preload, and the studied load directions are symmetric about that plane. All solid parts use twenty-node hexahedral elements (C3D20). At a given number of degrees of freedom, hexahedral elements are generally less stiff in bending and shear than linear tetrahedral elements \[[45](#ref-45)\]. The common input data are given in Table [4.1](#tab-inputs).

<a id="tab-inputs"></a>

**Table 4.1.** Common input data for all models.

| Quantity | Value | Status |
|---|---|---|
| Young's modulus, Poisson's ratio, density | 200 GPa, 0.30, 7.85·10⁻⁹ t/mm³ | Assumed steel data, from the original |
| Preload | 38 164 N (70 % of the yield strength of class 10.9 over the stress area) | Prescribed |
| Friction coefficient | 0.2, with 0.1 as a check | Assumed |
| Damping ratio | 1 % in all modes | Assumed |
| Modes | 20, all modes below 2 000 Hz included | Chosen |
| Tensile and yield strength of the bolt | 1040 MPa and 940 MPa | Class 10.9 |
| SN-curve (amplitude in MPa) | $C = 4.6435\cdot10^{13}$, $m = 4.0191$ | Assumed, fitted in the original |

The analysis has two steps, as in the original thesis:

1. A nonlinear static step applies the preload. Friction contact acts under the head, under the washer, at the nut, and between the plates. The nut is bonded to the bolt shank, since the thread is not modeled. The whole preload was applied in one increment. Appendix [G](#app-solver) shows that this leaves a small local error in the contact, and what it means for the results.

2. A linear modal analysis is made around the preloaded state. Contact surfaces with pressure are locked and open surfaces are free. Stress stiffening from the preload ($K_\sigma$ in Equation [2.20](#eq-prestressedModal)) is not included, so the preload affects the vibration through the contact state only. The size of that omission was not tested separately.

The response to the vibration PSD is then calculated by modal superposition (Equations [2.21](#eq-Transfer) and [2.25](#eq-baseModal)) with log-log interpolation of the PSD between its breakpoints. The four representations are:

- **Solid.** Head, washer, shank, nut, and plates are meshed. The preload is applied across a cut in the shank.

- **Beam.** The shank is replaced by an elastic beam with diameter 10 mm between two rigid couplings, one to the washer area under the head and one to the bore of the nut. The beam is entered as its equivalent stiffness: axial $EA/l_k$, bending $EI/l_k$, and transverse $12EI/l_k^3$. The washer, the nut, and the contact and preload between the plates are kept.

- **CBUSH.** As the beam, but with the axial, bending, and shear stiffness in Table [4.2](#tab-CBUSHstiffness).

- **Bonded.** There is no bolt. The plates are bonded to each other within a chosen radius, and the washer and nut are bonded to the plates. The model is linear and needs no contact iterations. The bolt force is applied as a static load to give the mean stress.

**Bonded area.** The preload keeps the plates closed only near the bolt. A simple estimate of that area is a pressure cone with the angle $30^\circ$ from the edge of the head bearing surface, through the washer and the upper plate:

<a id="eq-cone"></a>

$$
r_c = \frac{d_w}{2} + (t_{plate} + t_{washer})\tan 30^\circ = 7.5 + (8.46+1.6)\cdot 0.577 = 13.3\ \mathrm{mm}
\tag{4.1}
$$

The computed model bonds whole element faces only, and the meshes have a ring boundary at 13.0 mm. Unless stated otherwise, the results for this cone are therefore for a radius of 13.0 mm. In a later sensitivity study on the fine mesh, with a ring boundary placed at the requested radius, 12.0, 12.6, 13.0, 13.3 and 14.0 mm were compared with frictional contact. Radii from 12.6 to 13.3 mm stayed within ±10 % in the 95th-percentile plate stress for both loading directions and all three evaluation radii, while 12.0 and 14.0 mm did not. The computed 13.3 mm gave 2–8.5 % lower stress than frictional contact. Starting instead from the nut, with bearing radius 10 mm and no washer, gives $10 + 8.46\cdot0.577 = 14.9$ mm (the mesh ties whole element faces out to 14.85 mm; referred to as the 14.9 mm cone below). Both were tested. The third variant is a ring out to 7.5 mm, which is the area that was bonded in the original thesis. The solid's own closed contact area corresponds to a radius of 13.5 mm with $\mu = 0.2$ and 12.7 mm with $\mu = 0.1$.

**Model with real radii.** The reference model has sharp edges. A separate solid model was made for the bolt fillet and the contact edges. It has the 1.0 mm under-head fillet of the original CAD model and small rounded edges on the washer, nut, and hole (assumed 0.3 mm, with 0.6 mm as a check, and 0.2 mm where the head and the washer meet). In this model, the vibration load was applied both with frozen contact and with real frictional contact. Figure [4.3](#fig-mesh) shows both meshes.

<a id="fig-mesh"></a>

![Figure 4.3. Section through the finest meshes. (a) Reference solid with the evaluated region in blue. (b) The model with real radii at the head fillet and the washer.](figures/mesh_section.png)

**Figure 4.3.** Section through the finest meshes. (a) Reference solid with the evaluated region in blue. (b) The model with real radii at the head fillet and the washer.

<a id="sec-extraction"></a>

### 4.4 Extraction from FEA

**Evaluation region.** All models are evaluated in exactly the same volume: both plates within a radius of 18 mm from the bolt axis (Figure [4.3](#fig-mesh)a). Two parts are excluded in all models: a zone of 1.5 mm around the outer edge of the washer and nut contact, and a zone of 1.5 mm around the interface between the plates outside a radius of 12 mm. Frozen contact gives a stress singularity there, and the nodal peak depends on the mesh. The original thesis used a different region for each model, with an outer radius between 12.2 and 18.4 mm.

**Percentile instead of maximum.** The P95 is weighted by the volume that each node represents. It is less sensitive to single nodes than the maximum, and it does not depend on how densely a part of the region is meshed.

**Equivalent stress.** The $6\times6$ stress PSD matrix is reduced to a scalar PSD with the Segalman formulation (Equation [2.31](#eq-SegalmanTrace)), which written out is:

<a id="eq-SegalmanVMFreq"></a>

$$
\begin{aligned}
S_{VM}(f) &= S_{xx} + S_{yy} + S_{zz} - \mathrm{Re}(G_{xx,yy}) - \mathrm{Re}(G_{xx,zz}) - \mathrm{Re}(G_{yy,zz}) \\
&\quad + 3S_{xyxy} + 3S_{yzyz} + 3S_{xzxz}
\end{aligned}
\tag{4.2}
$$

where $S$ are auto-spectral densities and $G$ are cross-spectral densities, all functions of $f$. Only the real part of the cross-spectra contributes. The spectral moments are

<a id="eq-momentsInt"></a>

$$
m_n = \int_0^\infty f^n S_{\mathrm{VM}}(f)\thinspace  df.
\tag{4.3}
$$

**Mean stress.** The static stress comes from the preload step. The mean stress $\sigma_m$ at each node is the largest principal stress, set to zero in compression. The Goodman correction is

<a id="eq-C-eff-Goodman"></a>

$$
C_{eff} = C\cdot\left( 1- \frac{\sigma_m}{\sigma_{UTS}} \right)^m.
\tag{4.4}
$$

In the original thesis, the exported static stress was in fact the stress shape of vibration mode 50, not the preload stress. The mean stress was therefore practically zero in most of its cases.

**Life.** The damage rate is calculated with Dirlik's method (Equation [2.34](#eq-damageRate)) and compared with Steinberg's three-band method in Section [5.4](#sec-steinberg).

<a id="sec-CBUSH-Stiffness"></a>

### 4.5 Stiffness derivation for the CBUSH model

The CBUSH model represents the bolt with a single spring element with six independent stiffnesses. The stiffnesses must be calculated analytically before the model can be used. This section shows how the methods in Sections [2.1.3](#sec-VDI), [2.1.4](#sec-QFactor), and [2.1.4](#sec-DMP) apply to the M10x1.5 joint. The local Z-direction is the bolt axis, so that $K_1$ and $K_2$ are shear, $K_3$ is axial, $K_4$ and $K_5$ are bending, and $K_6$ is torsion.

The axial stiffness $K_3$ is the stiffness of the bolt alone:

<a id="eq-K3"></a>

$$
K_3 = k_b = \delta_S^{-1}
\tag{4.5}
$$

The original thesis stated that $K_3$ was the bolt and member stiffness in series, $(1/k_b + 1/k_m)^{-1}$. That would give 305 kN/mm. The value that was used, 354.7 kN/mm, is the bolt alone. This is also the physically correct choice, because the clamped members are meshed. Including $k_m$ in the spring would count their compliance twice.

The shear stiffnesses come from Timoshenko beam theory (Appendix [C.3](#sec-Timoshenko)). The bending stiffnesses come from the VDI 2230 bolt model, with the bending compliance $\beta_S = 6.52 \times 10^{-7}$ rad/(N mm). The torsional stiffness is $GJ/l_k$ (Appendix [C.4](#sec-SaintVenant)). The clamping length is $l_k = 18.52$ mm. Table [4.2](#tab-CBUSHstiffness) gives the values.

<a id="tab-CBUSHstiffness"></a>

**Table 4.2.** CBUSH stiffness values for the joint, from the original thesis.

| DOF | Description | Value | Unit |
|---|---|---:|---|
| $K_1$, $K_2$ | Lateral shear, local X and Y | 1.874·10⁵ | N/mm |
| $K_3$ | Axial, local Z | 3.547·10⁵ | N/mm |
| $K_4$, $K_5$ | Bending about local X and Y | 1.535·10⁶ | N mm/rad |
| $K_6$ | Torsion about local Z | 2.168·10⁶ | N mm/rad |

The torsional stiffness does not enter the results here, because the half model has no torsional modes. The settings actually found in the original model files for the T43A cases were slightly different: 193 067 N/mm in shear and 365 373 N/mm axially.

<a id="sec-validity"></a>

### 4.6 Validity and reliability of the approach

The computational experiment is designed to isolate the effect of the bolt representation. The same geometry, material, plate mesh, boundary conditions, and PSD inputs are used for all models. Four measures are taken to increase the reliability of the results:

1. The natural frequencies are compared between the models and with the test by Kim *et al.*

2. The plate mesh is identical in all models, node by node, on each mesh level.

3. Acceptance limits for bolt force, weak-spring force, mesh change, and slip were set in advance.

4. The frozen contact in the reference is tested against real contact.

Table [4.3](#tab-compareEigen) compares the free-free bending frequencies with the test. This comparison was made with an earlier half model of the same joint with the same preload and frozen contact, on a medium mesh, and not with the final reference mesh. The test values were taken from Table 4.2 of the original thesis and have since been checked against Table 4 of the article by Kim *et al.* \[[27](#ref-27)\]. The article also lists a mode at 424 Hz. The matching mode of the model bends the plates in their own plane. It is antisymmetric about the symmetry plane, so a half model with symmetry does not contain it. Its value therefore comes from a full model, made by mirroring the half mesh and the closed contact faces, and solved with CalculiX 2.23. The full model gave the same four other frequencies as the half model. The article does not give the mode shapes, so the 424 Hz mode is matched by frequency and order. The original thesis has no value for it.

<a id="tab-compareEigen"></a>

**Table 4.3.** Free-free bending frequencies compared with the test by Kim *et al.* \[[27](#ref-27)\].

| Bending mode | Test [Hz] | This thesis [Hz] | Difference | Original thesis [Hz] | Difference |
|---|---:|---:|---:|---:|---:|
| 1 | 120 | 119.9 | 0.0 % | 117.3 | −2.3 % |
| 2 | 332 | 333.8 | +0.6 % | 333.7 | +0.5 % |
| 3 | 424 | 427.5 | +0.8 % | – | – |
| 4 | 640 | 636.8 | −0.5 % | 625.7 | −2.2 % |
| 5 | 1060 | 1064.8 | +0.5 % | 1063.3 | +0.3 % |

Modes 1 and 4 bend the joint, while modes 2 and 5 hardly do. Mode 3 bends the plates sideways, in their own plane. The test supports the stiffness and mass of the model. It does not support the stress, the damping, or the fatigue life. Figure [4.4](#fig-modes) shows the mode shapes, all drawn from the full model.

<a id="fig-modes"></a>

![Figure 4.4. The five free-free bending modes of the full model, seen from the side and from above. Grey is the undeformed mesh. The deformation is scaled arbitrarily. Mode 3 (orange) is the only one that bends the plates sideways.](figures/free_free_modes.png)

**Figure 4.4.** The five free-free bending modes of the full model, seen from the side and from above. Grey is the undeformed mesh. The deformation is scaled arbitrarily. Mode 3 (orange) is the only one that bends the plates sideways.

A limitation of the approach is that the linear perturbation method freezes the contact state. Contact opening, micro-slip, and amplitude-dependent damping are not captured during vibration.

A null test was added afterwards: a second load step in which nothing changes should give the same solution as the first. It did not, because the preload was applied in a single increment. The cause, the effect on the results, and a comparison between CalculiX 2.23 and 2.24 are given in Appendix [G](#app-solver).

<a id="sec-cross"></a>

#### 4.6.1 Analytical cross-validations

**Stress area.** Equation [2.1](#eq-TensileStressArea) gives

$$
A_s = \frac{\pi}{4} \left( \frac{9.026 + 8.16}{2} \right)^2 = 57.99\ \mathrm{mm}^2,
\tag{4.6}
$$

which agrees with 58 mm² in SS-EN ISO 898-1 \[[44](#ref-44)\].

**Nominal bolt stress.** The preload gives $38\thinspace 164/57.99 = 658$ MPa in the threaded section, which is 70 % of the yield strength. In the modeled 10 mm shank it gives $38\thinspace 164/78.54 = 486$ MPa. The model gives 482 MPa.

**Under-head fillet.** With $k_t = 2.3$ from Section [2.5](#sec-SCF), the hand estimate of the linear-elastic peak from the preload is $2.3\cdot 486 = 1118$ MPa. The model with a 1.0 mm fillet gives 1393 MPa, 25 % above the hand estimate and 36 % above the 1022.5 MPa of the original thesis. The value is stable in the mesh study (Appendix [A](#app-MeshConvergence)). Shigley gives no fillet radius for the factor 2.3, so the hand estimate is only a rough check. The reason for the difference from the original has not been established.

All three values exceed the yield strength of 940 MPa. These linear-elastic peaks suggest possible local yielding at the fillet. The model cannot predict plastic strain or the resulting stress redistribution.

**Thread root.** The corresponding elastic estimate for cut threads is $3.8\cdot 658 = 2500$ MPa. This is also not a real stress. The thread is not part of the model and is checked with VDI 2230 instead (Section [5.1.2](#sec-boltRegions)).

**Plate bending.** The bending stress in the plate 20 mm from the bolt axis was compared with a hand calculation of 38.12 MPa for the moment used in the contact check. The solutions gave 1.00 times the hand value in one load direction and 1.07-1.08 times in the other, within the limit of 10 %.

**Fatigue calculation.** The Dirlik calculation was checked against the MATLAB logs of the original thesis, for the five highest-ranked nodes in each of 32 regional cases. All 160 lives agreed within 0.1 % of the rounded log values. Steinberg lives are not in the logs and were checked against a separate band-by-band summation for the same spectra. The check covers the calculation at nodes that MATLAB had already selected, not the selection of nodes. The evaluation of the reference models uses the same Dirlik function.

<a id="s-4-6-2"></a>

#### 4.6.2 Cross-Validation between Stiffness standards

Table [4.4](#tab-StandardCompare) compares the clamped-member stiffness from three methods, with the DMP method as the basis for comparison. The load factor is $\Phi = k_b/(k_b+k_m)$ with $k_b = 354.7$ kN/mm.

<a id="tab-StandardCompare"></a>

**Table 4.4.** Clamped-member stiffness and load factor from the standards.

| Method | $k_m$ [kN/mm] | Load factor $\Phi$ | Stiffness vs DMP | Load factor vs DMP |
|---|---:|---:|---:|---:|
| Sandia DMP | 2163.38 | 0.1409 | 0 | 0 |
| VDI 2230 cone | 2711.06 | 0.1157 | +25.3 % | −17.9 % |
| Sandia, Bickford Q-factor | 1034.76 | 0.2553 | −52.2 % | +81.2 % |

The Q-factor load factor is 81 % above DMP and 121 % above VDI. The differences should not be interpreted as errors, since no measured stiffness is available. They show the uncertainty of the analytical member stiffness.

<a id="s-4-6-3"></a>

#### 4.6.3 Defending the choice of excitation PSDs

Two standardized environments were selected: a spacecraft workmanship environment and an aircraft transport environment (Figure [4.5](#fig-ChosenPSDs) and Table [4.5](#tab-psd)).

<a id="fig-ChosenPSDs"></a>

![Figure 4.5. The chosen PSD curves. Figure from the original thesis.](figures/original/excitation_psd.png)

**Figure 4.5.** The chosen PSD curves. Figure from the original thesis.

<a id="tab-psd"></a>

**Table 4.5.** Breakpoints of the excitation PSDs, with straight lines in log-log scale between them.

| Profile | Frequency [Hz] | PSD [g²/Hz] | Overall level |
|---|---|---|---:|
| NASA-STD-7001B Workmanship | 20 / 80 / 500 / 2000 | 0.01 / 0.04 / 0.04 / 0.01 | 6.8 g RMS |
| MIL-STD-810G T43A | 10 / 20 / 34.3 / 46.7 / 80.1 / 500 / 2000 | 0.015 / 0.015 / 0.003 / 0.003 / 0.015 / 0.015 / 0.00094 | 3.5 g RMS |

The NASA profile defines a minimum random-vibration level for spaceflight payload components below 50 kg \[[34](#ref-34)\]. The T43A profile represents the vibration of cargo in jet transport aircraft \[[17](#ref-17)\]. The breakpoints are those used in the original model files. They were checked against Table 1 of NASA-STD-7001B and Table 514.6C-VII of MIL-STD-810G. The NASA profile agrees. The T43A profile in the standard has 34.263, 46.698 and 80 Hz and ends at 0.00095 g²/Hz, where this study used 34.3, 46.7, 80.1 Hz and 0.00094. The two T43A spectra differ by at most 1.1 % at any frequency, and the results were not recalculated.

Both profiles are broadband. The important difference for this joint is where they start. The first natural frequency of the assembly is 19 Hz. T43A starts at 10 Hz and excites it, while NASA starts at 20 Hz, just above it.

<a id="s-4-7"></a>

### 4.7 Mesh convergence

Three meshes were used for all four main models and all four load cases. The solid had about 35 000, 47 000, and 90 000 nodes. The simplified models have the same plate mesh and fewer nodes in total. The limits were 5 % for the main measure and 1 % for the natural frequencies up to 2 000 Hz, from the medium to the fine mesh. The model with real radii had its own study, where the edges and the fillet were refined. The results are found in Appendix [A](#app-MeshConvergence).

<a id="s-4-8"></a>

### 4.8 Ranking index

The Ranking Index was introduced in the original thesis as a comparison aid. It is kept here so that the results can be compared, but it is not used alone to select a model. It combines three errors:

<a id="eq-ErrorMetric"></a>

$$
E_{combined} = 0.50E_{life} + 0.30 E_{max\thinspace  RMS} + 0.20E_{95\thinspace  RMS}
\tag{4.7}
$$

The life error is measured on a logarithmic scale and the RMS errors as relative deviations from the reference:

<a id="eq-Elife"></a>

$$
E_{life} = \left| \log_{10}\left( \frac{T_{model}}{T_{ref}} \right) \right|
\tag{4.8}
$$

<a id="eq-E95RMS"></a>

$$
E_{max\thinspace  RMS} = \left| \frac{\sigma_{max,\thinspace  model} - \sigma_{max,\thinspace  ref}}{\sigma_{max,\thinspace  ref}} \right|, \qquad
E_{95\thinspace  RMS} = \left| \frac{\sigma_{95,\thinspace  model} - \sigma_{95,\thinspace  ref}}{\sigma_{95,\thinspace  ref}} \right|
\tag{4.9}
$$

The index is

<a id="eq-AccuracyMetric"></a>

$$
RI = 100e^{-E_{combined}},
\tag{4.10}
$$

so that a perfect match gives 100. Two versions are reported:

- *Peak measures*, as in the original: minimum life, maximum RMS stress, and P95 of the RMS stress.

- *Robust measures*: life at the P95 of the damage rate, P95 of the RMS stress within 12.2 mm, and P95 of the RMS stress within 18 mm.

The index has no sign. A model that gives too low stress gets the same score as one that gives equally much too high stress.

<a id="sec-costMetric"></a>

### 4.9 Cost metric

The cost is the solver time for the preload step plus the modal step, on the fine mesh. All runs used CalculiX with 8 threads on the same computer, one run at a time. Wall-clock time and CPU time are normalized with the solid, and the cost is their mean:

<a id="eq-CostFunction"></a>

$$
C_{i} = 100\cdot\frac{1}{2}\left(\frac{WC_i}{WC_{ref}}+\frac{CPU_i}{CPU_{ref}}\right)
\tag{4.11}
$$

The efficiency ratio of the original thesis is

<a id="eq-eta"></a>

$$
\eta = \frac{RI}{C}.
\tag{4.12}
$$

Pre-processing time is not included. In the original thesis, the costs and the stresses came from different solvers and meshes. Its cost and accuracy therefore did not belong to the same models.

<a id="chp-results"></a>

## Chapter 5. Results and Analysis

This chapter presents the comparison of the models and uses it to develop practical guidelines. The phenomenon-method matrix is a literature- and theory-based capability map. The simulation results are quantitative evidence for the narrower benchmark problem studied here. All stresses and lives are simulated. Only the natural frequencies have been compared with a test.

Unless something else is stated, the values are from the fine mesh, with $\mu = 0.2$ and 1 % damping.

<a id="s-5-1"></a>

### 5.1 Stress PSD comparison

<a id="sec-psdMembers"></a>

#### 5.1.1 Clamped Members

Figure [5.1](#fig-psd) shows the equivalent stress PSD in one node of the plates for each load case. The node is the one where the solid's RMS stress is closest to its regional P95. The same node is used for all models.

<a id="fig-psd"></a>

![Figure 5.1. Equivalent (Segalman) stress PSD in the clamped members at one node per load case, for the solid and the simplified models.](figures/stress_psd.png)

**Figure 5.1.** Equivalent (Segalman) stress PSD in the clamped members at one node per load case, for the solid and the simplified models.

The PSD contains only the vibration part of the stress. The static stress from the preload is not visible in it and is handled separately through the mean stress correction. The two can differ by more than an order of magnitude at the same point, as Xiao *et al.* also reported for a pipeline \[[47](#ref-47)\].

The models have their resonances at nearly the same frequencies (Table [5.1](#tab-freq)), and the curves differ mainly in level. The narrow ring differs most.

<a id="tab-freq"></a>

**Table 5.1.** Natural frequencies of the assembly with one fixed plate end, fine mesh.

| Mode [Hz] | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Solid | 18.9 | 114.4 | 333.6 | 636.0 | 1050.4 | 1580.6 | 1849.4 |
| Beam | 19.0 | 116.2 | 333.8 | 642.4 | 1052.1 | 1590.6 | 1854.3 |
| CBUSH | 19.0 | 116.2 | 333.8 | 642.4 | 1052.1 | 1590.6 | 1854.2 |
| Bonded, 13.0 mm cone | 19.0 | 115.8 | 333.8 | 640.2 | 1052.1 | 1585.1 | 1853.1 |
| Bonded, 14.9 mm cone | 19.0 | 116.5 | 333.9 | 644.5 | 1053.1 | 1596.7 | 1864.9 |
| Bonded, 7.5 mm ring | 18.9 | 112.1 | 333.7 | 616.7 | 1048.9 | 1519.2 | 1799.0 |

The frequencies differ by at most 1.2 % between the solid and the 13.0 mm cone, and by at most 3.9 % between the solid and the narrow ring. A model can therefore have correct frequencies and still give a wrong local stress.

The mode that dominates the stress is different in the four cases. Table [5.2](#tab-share) shows how much of the mean-square stress in the nodes of Figure [5.1](#fig-psd) comes from low and high frequencies.

<a id="tab-share"></a>

**Table 5.2.** Share of the mean-square stress of the solid at the nodes in Figure [5.1](#fig-psd).

| Load case | Below 60 Hz | 60-1400 Hz | Above 1400 Hz |
|---| ---: | ---: | ---: |
| NASA transverse | <0.1 % | 10 % | 90 % |
| NASA axial | 6.4 % | 93 % | 0.2 % |
| T43A transverse | 6.3 % | 17 % | 77 % |
| T43A axial | 81 % | 19 % | <0.1 % |

For NASA axial, the second bending mode at 114 Hz dominates. For T43A axial, the first mode at 19 Hz dominates, because T43A has energy there and NASA does not. In the transverse cases, a mode at about 1850 Hz dominates, where the plates move along their length. The transverse stresses are therefore sensitive to the damping and to the high-frequency part of the input.

<a id="sec-boltRegions"></a>

#### 5.1.2 Bolt Regions: Under-head and Thread

The bonded and CBUSH models have no bolt body, and the beam model gives section forces only. The bolt was therefore evaluated with the solid that has a real fillet. The load is the bending moment from the first mode at $3\sigma$ in the worst case, T43A axial (8151 N mm in the half model).

<a id="fig-fillet"></a>

![Figure 5.2. Peak von Mises stress at the fillet and the contact edges for three meshes. Open symbols: edge radius 0.6 mm instead of 0.3 mm.](figures/fillet_convergence.png)

**Figure 5.2.** Peak von Mises stress at the fillet and the contact edges for three meshes. Open symbols: edge radius 0.6 mm instead of 0.3 mm.

<a id="tab-fillet"></a>

**Table 5.3.** Peak von Mises stress in MPa on the coarse / medium / fine mesh of the model with real radii.

| Location | Preload | Vibration 3σ, frozen contact | Vibration 3σ, real contact | Assessment |
|---|---|---|---|---|
| Under-head fillet | 1381 / 1387 / 1393 | 103 / 147 / 39 | 31.8 / 32.8 / 32.0 | Converged with real contact |
| Washer outer edge | 159 / 178 / 160 | not reported | 43.8 / 43.4 / 43.5 | Vibration converged, preload not settled |
| Washer inner edge | 718 / 1163 / 1289 | not reported | 35.9 / 56.7 / 67.5 | Not settled |
| Nut outer edge | 219 / 308 / 313 | not reported | 73.7 / 123.8 / 118.7 | Within the limit, but depends on the assumed radius |
| Hole edge at the nut | 606 / 801 / 929 | not reported | 39.5 / 53.2 / 62.6 | Not settled |

**Under-head fillet.** The vibration stress at $3\sigma$ is 32-33 MPa on all three meshes when the contact is real. With frozen contact it varies between 39 and 147 MPa without converging (Figure [5.2](#fig-fillet)). A solid bolt with a fillet is therefore necessary but not sufficient: real contact is also needed during the vibration load. With 0.6 mm edge radii instead of 0.3 mm, the value is 35.1 MPa (+7 %).

The original thesis compared the solid and the beam in this region and reported that the beam gave up to 1418 times longer life under the head. That ratio should not be used. The solid had frozen contact, the peak had not converged, and different mean stresses were used for the two models.

**Thread.** The thread is not modeled. The bolt bending and axial force from the vibration at $3\sigma$ give a nominal stress of 8-10 MPa at the 8.16 mm root diameter. VDI 2230 allows an amplitude of 51 MPa for rolled threads of this size. The margin is five to six for axial vibration. This is a handbook check, not a simulated thread stress.

<a id="sec-FatigueLifeCompare"></a>

### 5.2 Fatigue life comparison

Table [5.4](#tab-P95) gives the main measure and Table [5.5](#tab-life) the corresponding lives. Figure [5.3](#fig-ratio) shows the stress ratios for both friction values.

<a id="tab-P95"></a>

**Table 5.4.** P95 of the RMS von Mises stress in the clamped members, $\mu = 0.2$. Solid in MPa, other models relative to the solid.

| Model | NASA transverse | NASA axial | T43A transverse | T43A axial |
|---| ---: | ---: | ---: | ---: |
| Solid [MPa] | 1.21 | 6.84 | 0.43 | 8.76 |
| Beam | 1.08 | 1.01 | 1.08 | 1.03 |
| CBUSH | 1.08 | 1.01 | 1.08 | 1.03 |
| Bonded, 13.0 mm cone | 1.11 | 1.07 | 1.10 | 1.05 |
| Bonded, 14.9 mm cone | 0.95 | 0.97 | 0.95 | 0.99 |
| Bonded, 7.5 mm ring | 1.99 | 1.49 | 1.95 | 1.50 |

<a id="tab-life"></a>

**Table 5.5.** Life at the P95 of the Dirlik damage rate, $\mu = 0.2$. Solid in seconds, other models relative to the solid.

| Model | NASA transverse | NASA axial | T43A transverse | T43A axial |
|---| ---: | ---: | ---: | ---: |
| Solid [s] | 1.44·10⁹ | 1.86·10⁷ | 1.23·10¹¹ | 2.15·10⁷ |
| Beam | 0.73 | 0.95 | 0.74 | 0.93 |
| CBUSH | 0.72 | 0.95 | 0.73 | 0.93 |
| Bonded, 13.0 mm cone | 0.65 | 0.76 | 0.66 | 0.79 |
| Bonded, 14.9 mm cone | 1.22 | 1.10 | 1.23 | 1.04 |
| Bonded, 7.5 mm ring | 0.06 | 0.20 | 0.06 | 0.19 |

<a id="fig-ratio"></a>

![Figure 5.3. Plate stress relative to the solid with frozen contact, for four load cases and two friction values. CBUSH was not run with µ = 0.1.](figures/p95_ratio.png)

**Figure 5.3.** Plate stress relative to the solid with frozen contact, for four load cases and two friction values. CBUSH was not run with µ = 0.1.

The lives are equivalent durations under uninterrupted excitation with an assumed SN-curve and assumed damping. They serve only to compare the models.

<a id="s-5-2-1"></a>

#### 5.2.1 Transverse Loading

The beam and CBUSH models are 8 % above the solid in stress, which gives 0.72-0.74 of its life. This difference is also uncertain, because the ratio changed from 1.16 to 1.08 between the two finest meshes (Appendix [A](#app-MeshConvergence)). The 13.0 mm cone is 10-11 % above, with 0.65-0.66 of the life. The 14.9 mm cone is about 5 % below the solid and gives 1.2 times its life. It is the only variant on the non-conservative side of the solid at this friction value. The narrow ring gives about twice the stress and 0.06 of the life.

<a id="s-5-2-2"></a>

#### 5.2.2 Axial Loading

The beam and CBUSH models are 1-3 % above the solid. This is less than the change of the ratio with the mesh, so the three cannot be ranked. The 13.0 mm cone is 5-7 % above and the 14.9 mm cone 1-3 % below. The narrow ring is 49-50 % above, with 0.19-0.20 of the life.

<a id="sec-friction"></a>

#### 5.2.3 Effect of friction

Lowering the friction coefficient from 0.2 to 0.1 increases the solid's P95 stress by 12 % in the transverse cases and by 5-6 % in the axial cases. The life at the P95 of the damage falls by 37 % and 17-19 %. The closed contact radius decreases from 13.5 to 12.7 mm.

The bonded models do not change with friction, so their ratios change with the reference. With $\mu = 0.1$ the 13.0 mm cone is within 1.4 % of the solid, the beam within 1.5 %, and the 14.9 mm cone 6-15 % below. The real friction coefficient is normally not known within a factor of two. This uncertainty is as large as the difference between the beam and the 13.0 mm cone.

<a id="sec-slip"></a>

#### 5.2.4 Slip check

Frozen contact is only reasonable if the joint does not slip. The shear force over the joint at $3\sigma$ was compared with the friction limit $\mu$ times the remaining clamp force. The highest value is 0.08 of the limit with $\mu = 0.2$ and 0.17 with $\mu = 0.1$, both for NASA transverse. Gross slip is therefore not expected in the studied cases. Local micro-slip at the edge of the contact is not excluded.

<a id="sec-contactCheck"></a>

### 5.3 Reference check and nodewise trends

<a id="s-5-3-1"></a>

#### 5.3.1 Frozen against real contact

The solid with real radii was loaded with the same bending moment ($3\sigma$ of the first mode, axial vibration), with real frictional contact and in both directions. Figure [5.4](#fig-contact) and Table [5.6](#tab-contact) compare the plate stress from each model with this solution, in three evaluation regions.

<a id="fig-contact"></a>

![Figure 5.4. Plate stress of the models with frozen contact or bonded plates, relative to the solid with real frictional contact, at the same axial-vibration moment.](figures/frozen_vs_contact.png)

**Figure 5.4.** Plate stress of the models with frozen contact or bonded plates, relative to the solid with real frictional contact, at the same axial-vibration moment.

<a id="tab-contact"></a>

**Table 5.6.** P95 of the plate stress relative to real contact.

| Model | r ≤ 12.2 mm | r ≤ 15 mm | r ≤ 18 mm |
|---| ---: | ---: | ---: |
| Solid, real contact [MPa] | 19.3 | 22.5 | 24.8 |
| Solid, frozen contact | 0.79 | 0.83 | 0.94 |
| Beam | 0.87 | 0.90 | 0.98 |
| CBUSH | 0.87 | 0.90 | 0.98 |
| Bonded, 13.0 mm cone | 0.94 | 0.94 | 0.99 |
| Bonded, 14.9 mm cone | 0.81 | 0.84 | 0.94 |
| Bonded, 7.5 mm ring | 1.93 | 1.60 | 1.43 |

- The solid with frozen contact is 6-21 % below real contact. It is not a safe reference.

- The 13.0 mm cone is closest to real contact, 1-6 % below. The beam and CBUSH models are 2-13 % below.

- Every model except the narrow ring is below real contact. They are therefore not conservative in this comparison, even when they are above the frozen solid.

- The real-contact result is stable: 24.6-24.9 MPa within 18 mm on five meshes.

- The stress per unit moment with real contact is the same at 0.3, 1, and 3 times $\sigma$, within about 4 % (tested on a small mesh). A linear vibration calculation is therefore reasonable. It is the freezing that makes the joint too stiff. A likely reason is that whole element faces are locked when only part of them is in contact, but this has not been proven.

- The plate result does not depend on how the preload is divided. On the coarsest mesh with real radii, ten increments instead of one changed P95 by at most 0.04 % (Appendix [G](#app-solver)). The washer inner edge changed by 13 %.

Two limitations apply to Table [5.6](#tab-contact). It covers axial vibration only. The frozen reference solid lacks the small edge radii that the real-contact model has, so part of the difference may come from the geometry. On the coarsest mesh with the same edge radii in both contact states, the frozen-to-real ratio was 0.72, 0.78, and 0.89 (Appendix [G.3](#s-G-3)), so the underestimate does not disappear when the geometry matches.

**Transverse vibration.** The longitudinal mode at about 1,850 Hz carries 97 % of the shear force over the joint under the NASA profile. Its inertia forces, scaled to $3\sigma$, were applied statically in both directions to the solid with real and with frozen contact, on the coarse, medium, and fine meshes. These meshes have no edge radii (Table [5.7](#tab-transverse)).

<a id="tab-transverse"></a>

**Table 5.7.** P95 of the plate stress amplitude relative to real contact, NASA transverse.

| P95 of the plate stress amplitude, NASA transverse | r ≤ 12.2 mm | r ≤ 15 mm | r ≤ 18 mm |
|---| ---: | ---: | ---: |
| Solid, real contact, coarse / medium / fine [MPa] | 4.04 / 4.00 / 3.95 | 3.88 / 4.03 / 3.90 | 4.02 / 4.27 / 4.04 |
| Frozen / real, coarse mesh | 0.75 | 0.78 | 0.79 |
| Frozen / real, medium mesh | 0.79 | 0.80 | 0.80 |
| Frozen / real, fine mesh | 0.87 | 0.87 | 0.89 |
| Bonded 13.0 mm cone / real (fine) | 1.00 | 1.00 | 0.99 |
| Beam / real (fine) | 0.97 | 0.96 | 0.97 |
| Bonded 14.9 mm cone / real (fine) | 0.84 | 0.84 | 0.85 |
| Bonded 7.5 mm ring / real (fine) | 2.25 | 2.01 | 1.73 |

The main result is the same as for axial vibration: the 13.0 mm cone is closest to real contact. The frozen solid and the 14.9 mm cone swap places on the fine mesh. From the medium to the fine mesh the real-contact result changes by -1.4, -3.2, and -5.5 %, so it misses the 5 % target within 18 mm, and it does not change monotonically. The underestimate from freezing the contact shrinks with refinement and has not converged. The check covers one mode, one load cycle, and no base acceleration. At the lower T43A level the frozen-to-real ratio on the coarse mesh was the same.

**Sensitivity to the bonded radius.** On the fine mesh, a ring boundary was placed at the requested radius, and five radii were compared with real contact (Table [5.8](#tab-radius-sens)).

<a id="tab-radius-sens"></a>

**Table 5.8.** Sensitivity of the plate stress (P95 relative to real contact) to the bonded radius on the fine mesh.

| Bonded radius [mm] | Bonded / real, axial (r ≤ 12.2 / 15 / 18 mm) | Bonded / real, transverse |
|---:|---|---|
| 12.0 | 1.05 / 1.05 / 1.07 | 1.17 / 1.15 / 1.12 |
| 12.6 | 0.99 / 0.99 / 1.02 | 1.07 / 1.05 / 1.04 |
| 13.0 | 0.94 / 0.94 / 0.99 | 1.00 / 1.00 / 0.99 |
| 13.3 | 0.92 / 0.92 / 0.98 | 0.97 / 0.96 / 0.96 |
| 14.0 | 0.85 / 0.87 / 0.97 | 0.88 / 0.89 / 0.90 |

Radii from 12.6 to 13.3 mm stay within ±10 % in all six measures, while 12.0 and 14.0 mm do not. Within 12.2 mm the ratio changes by about 10 (axial) to 14 (transverse) percentage points per millimeter of radius, so the radius has to be chosen with care.

<a id="s-5-3-2"></a>

#### 5.3.2 Where the peak stresses are

The maximum nodal stress is located at the edge of the frozen contact. In the reference solid, the maximum RMS stress for NASA transverse is 2.2 MPa in the evaluated region but 6.4 MPa if the excluded edge zones are included. Such peaks depend on the mesh and on the exact position of the region boundary, and they are not a property of the bolt representation. The original thesis used the minimum life and the maximum RMS stress for 80 % of its Ranking Index, in regions of different size.

<a id="s-5-3-3"></a>

#### 5.3.3 Does the cone rule hold for other plate thicknesses?

The bonded radius from Equation [4.1](#eq-cone) was tested on four joints where only the plate thicknesses differ, with the studied joint rerun as a control. The limit was set before the runs: the P95 plate stress of the bonded model within ±10 % of the solid with real frictional contact, for axial and transverse vibration and all three evaluation radii. These runs use the medium mesh, and the bending moment is scaled with the square of the thinnest plate thickness (Table [5.9](#tab-thicknesses)).

<a id="tab-thicknesses"></a>

**Table 5.9.** Cone-rule test on other plate thicknesses, medium mesh (preset limit: 0.90–1.10 in all six measures).

| Plates, head side / nut side [mm] | Radius [mm] | Bonded / real, axial (r ≤ 12.2 / 15 / 18 mm) | Bonded / real, transverse | Within limit |
|---|---:|---|---|---|
| 8.46 / 8.46 (control) | 13.3 | 0.95 / 0.94 / 1.01 | 0.95 / 0.95 / 0.94 | yes |
| 4 / 4 | 10.7 | 0.95 / 1.04 / 1.05 | 1.00 / 0.94 / 0.88 | no, one measure |
| 5 / 12 | 11.3 | 1.23 / 1.18 / 1.14 | 1.09 / 1.08 / 1.07 | no |
| 12 / 5 | 15.4 | 0.63 / 0.78 / 0.86 | 0.85 / 0.84 / 0.84 | no |
| 6 / 14 | 11.9 | 1.19 / 1.17 / 1.11 | 1.12 / 1.14 / 1.09 | no |

For unequal plates the deviation goes both ways. A thin plate under the head gave too high stress, and a thick plate under the head gave too low stress, which is the unsafe direction.

After these results, a radius based on the mean plate thickness was proposed. It was then tested with a limit set in advance on 6 / 14 and 14 / 6 mm (14.2 mm) and failed in both: 0.85 to 0.99 for 6 / 14 and 0.88 to 0.97 for 14 / 6. No thickness rule has therefore passed for unequal plates.

All of this is simulated. Mesh convergence was not tested for these joints, and several values are within 0.03 of the limit.

<a id="sec-steinberg"></a>

### 5.4 Steinberg vs Dirlik fatigue life

Figure [5.5](#fig-steinberg) compares the two methods node by node.

<a id="fig-steinberg"></a>

![Figure 5.5. Steinberg life against Dirlik life for 1500 random nodes in the clamped members, for three models. The dashed line is equal life.](figures/steinberg_dirlik.png)

**Figure 5.5.** Steinberg life against Dirlik life for 1500 random nodes in the clamped members, for three models. The dashed line is equal life.

<a id="tab-steinberg"></a>

**Table 5.10.** Steinberg life divided by Dirlik life in the clamped members.

| Load case | Solid, life at damage P95 | All models, life at damage P95 | Solid, range over nodes |
|---| ---: | ---: | ---: |
| NASA transverse | 0.89 | 0.88-0.90 | 0.47-0.92 |
| NASA axial | 0.74 | 0.73-0.74 | 0.38-0.78 |
| T43A transverse | 0.73 | 0.73-0.78 | 0.12-0.87 |
| T43A axial | 0.53 | 0.53-0.53 | 0.22-0.56 |

Steinberg gives a shorter life than Dirlik in every node, since all ratios are below one. The methods agree best for NASA transverse and least for T43A axial. The ratio is nearly the same for all models except in single nodes, so the choice of method does not change the comparison between the models.

The original thesis explained the difference between the profiles by calling NASA narrowband and T43A broadband. Both are broadband inputs. The agreement depends on the stress response at each node, that is, on how many modes contribute and how far apart they are in frequency.

<a id="sec-Tornado"></a>

### 5.5 Ranking Index, cost and efficiency results

The Ranking Index was recomputed with the four weight scenarios of the original thesis (Table [5.11](#tab-RI-weight-compare)), for both friction values. The results per load case are given in Appendix [B](#app-RI-tables).

<a id="tab-RI-weight-compare"></a>

**Table 5.11.** Weight scenarios for the sensitivity check.

| Scenario | Life | Max RMS (robust: P95, r ≤ 12.2 mm) | P95 RMS |
|---|---:|---:|---:|
| Fatigue-first | 0.50 | 0.30 | 0.20 |
| RMS-first | 0.20 | 0.50 | 0.30 |
| Equal weights | 1/3 | 1/3 | 1/3 |
| Life-only | 1.00 | 0.00 | 0.00 |

<a id="s-5-5-1"></a>

#### 5.5.1 Ranking Index for the different cases

<a id="tab-RI"></a>

**Table 5.12.** Ranking Index, mean over four load cases with fatigue-first weights and $\mu = 0.2$. The span in parentheses covers all weight scenarios and both friction values.

| Model | RI, peak measures | RI, robust measures |
|---| ---: | ---: |
| Solid | 100 | 100 |
| Beam | 86 (60-88) | 93 (92-99) |
| CBUSH | 88 (85-90) | 93 (92-93) |
| Bonded, 13.0 mm cone | 96 (92-97) | 87 (86-98) |
| Bonded, 14.9 mm cone | 98 (93-98) | 96 (82-96) |
| Bonded, 7.5 mm ring | 10 (8-13) | 34 (31-45) |

<a id="fig-index"></a>

![Figure 5.6. Ranking Index against solver time. The bars show the span over weight scenarios and friction values.](figures/index_cost.png)

**Figure 5.6.** Ranking Index against solver time. The bars show the span over weight scenarios and friction values.

The order between the models depends on which measures are used. With the peak measures, both cones score higher than the beam and CBUSH. With the robust measures, the 14.9 mm cone scores highest, followed by the beam and CBUSH and then the 13.0 mm cone, and the spans overlap. Only the narrow ring is clearly worst in both versions.

The index therefore does not settle which of the reasonable models is best. The 14.9 mm cone has the highest index, but it is non-conservative relative to the solid and 6-19 % below real contact. The index does not show this because it has no sign and because it measures agreement with a reference that is itself too low.

<a id="s-5-5-2"></a>

#### 5.5.2 Evaluating the cost-metrics

<a id="tab-WC-CPU"></a>

**Table 5.13.** Solver time for preload plus modal step on the fine mesh, 8 threads.

| Model | Wall-clock [s] | CPU [s] | Wall-clock, solid = 100 | CPU, solid = 100 |
|---| ---: | ---: | ---: | ---: |
| Solid | 1065 | 5343 | 100.0 | 100.0 |
| Beam | 829 | 4211 | 77.8 | 78.8 |
| CBUSH | 829 | 4211 | 77.8 | 78.8 |
| Bonded, 13.0 mm cone | 94 | 500 | 8.8 | 9.4 |
| Bonded, 14.9 mm cone | 90 | 486 | 8.5 | 9.1 |
| Bonded, 7.5 mm ring | 94 | 500 | 8.8 | 9.4 |

The CBUSH model uses the same preload solution as the beam and differs from it only in the stiffness values. The narrow ring has the same solver time as the 13.0 mm cone. Neither was timed separately in this comparison.

The contact iterations in the preload step dominate the cost. The beam and CBUSH models still have friction contact between the plates, washer, and nut, and the measured saving for the beam was only 22 %. The same saving is assumed for CBUSH. The bonded models are linear and take about 9 % of the solid's time.

These times are for CalculiX 2.23 with the SPOOLES equation solver. With CalculiX 2.24 and PARDISO, the preload step was 3-5 times faster on the same computer with 8 threads (Appendix [G](#app-solver)). The times in Table [5.13](#tab-WC-CPU) were not measured again, so the relative costs may change with the solver.

<a id="sec-EfficiencyMetric"></a>

### 5.6 Efficiency Metric

The efficiency ratio $\eta = RI/C$ is given in Table [5.14](#tab-eta).

<a id="tab-eta"></a>

**Table 5.14.** Cost and efficiency ratio.

| Model | Cost $C$ | $\eta$, peak measures | $\eta$, robust measures |
|---| ---: | ---: | ---: |
| Solid | 100.0 | 1.00 | 1.00 |
| Beam | 78.3 | 1.10 | 1.18 |
| CBUSH | 78.3 | 1.12 | 1.18 |
| Bonded, 13.0 mm cone | 9.1 | 10.58 | 9.60 |
| Bonded, 14.9 mm cone | 8.8 | 11.13 | 10.88 |
| Bonded, 7.5 mm ring | 9.1 | 1.10 | 3.80 |

The ratio is dominated by the cost. With the robust measures, the narrow ring gets three times the $\eta$ of the beam, although it overestimates the stress by 49-99 %. A cheap and wrong model can thus look efficient. For this reason the ratio is not used for the recommendation.

A better procedure is to first decide which deviation is acceptable for the question at hand, with sign, and then choose the cheapest model that meets it. On a Pareto plot of index against cost (Figure [5.6](#fig-index)), only the solid and the 14.9 mm cone are on the front. The 13.0 mm cone is 3-4 % slower than the 14.9 mm cone and has a lower index, but it is recommended because its deviation from real contact is smaller.

<a id="sec-design"></a>

### 5.7 Designing the Guidelines

The guidelines are meant to help an engineer choose a model before any simulation is run. Table [5.15](#tab-catalog) maps each phenomenon to the cheapest type of analysis that can treat it.

<a id="tab-catalog"></a>

**Table 5.15.** Catalog of the analysis needed for different phenomena.

| Analytical, no FEA geometry needed | Linear vibration analysis around the preloaded state | Nonlinear analysis with real contact |
|---|---|---|
| Embedding: preload loss from VDI 2230 | Natural frequencies and mode shapes | Under-head fillet stress from vibration (static load cycle) |
| Residual torsion from tightening | Stress PSD in the clamped members | Plate stress near the contact (static load cycle) |
| Mean stress correction | Relative life in the clamped members | Micro-slip and fretting |
| Slip check: shear force against µ times clamp force | Bolt forces and moments (beam, CBUSH, solid) | Joint separation and gapping |
| Separation check: clamp force against external load | | Self-loosening (helical thread, transient) |
| Thread fatigue: nominal stress against the VDI 2230 limit | | Hole elongation (elasto-plastic) |

<a id="s-5-7-1"></a>

#### 5.7.1 How the Guidelines should be used / Practical Implications for Engineering Work

1. **Decide what must be predicted**, and where. The bolt representation follows from that question (Figure [5.7](#fig-decisionTree)).

2. **Set the acceptable deviation**, with sign. Too low stress is the unsafe direction.

3. **For plate stress, choose the bonded area deliberately.** Use the pressure cone from the head (Equation [4.1](#eq-cone)) for a joint like the one studied. For other or unequal plate thicknesses, use a solid with real contact (Section [5.3.3](#s-5-3-3)). Do not bond only a ring under the head. Do not use the larger cone from the nut without a check, since it was non-conservative here.

4. **Test the area on one joint.** If the joint differs from the one in this thesis, run one solid with contact and preload and compare the plate stress before the simplified model is used on the assembly.

5. **Evaluate all models in the same volume**, away from contact edges, with a volume-weighted percentile. Do not compare maximum nodal values.

6. **Take the mean stress from the preload step** and check that the exported result really is that step.

7. **Vary the friction coefficient.** If the conclusion changes between a low and a high value, it is not robust.

8. **Check slip** at $3\sigma$ before frozen contact is accepted.

9. **Apply the preload in several increments**, 5-10 as a start, and add an empty load step as a null test. If the solution changes in that step, the contact has not settled (Appendix [G](#app-solver)).

10. **Do not change solver version within a comparison**, and repeat one modal run to see that the frequencies are the same.

The deviations between the models are largest near the natural frequencies, where the response is highest. If the input PSD has no energy at any natural frequency of the structure, the differences matter less for the total damage. This was not tested separately.

<a id="sec-limitsConclusions"></a>

#### 5.7.2 Limitations of the conclusions

1. Geometric scope: one M10 joint, two equally thick steel plates, one preload level. The cone rule met the ±10 % limit for this joint, but not for the other plate thicknesses tested (Section [5.3.3](#s-5-3-3)).

2. Dynamic scope: linear vibration around a frozen contact state. The check against real contact covers axial vibration, and transverse vibration only for one mode on meshes without edge radii.

3. Excitation scope: two profiles, one direction at a time, 1 % assumed damping.

4. Model scope: half model without side-bending and torsional modes, linear-elastic material, no fretting.

5. Validation scope: natural frequencies only. No stress, damping, or life has been measured.

6. Numerical scope: the preload was applied in one increment. The effect was checked on three models, not on all of them (Appendix [G](#app-solver)).

<a id="sec-Deliverables"></a>

### 5.8 The Guidelines

The guidelines consist of a phenomenon-method matrix (Table [5.16](#tab-phenomenaMethodMatrix)), a decision flowchart (Figure [5.7](#fig-decisionTree)), and a table of recommendations with their numerical support (Table [5.17](#tab-recommendation)).

The matrix is based on theory and literature. The simulations support the rows on clamped-member stress and under-head fillet stress. The other rows have not been tested here.

<a id="tab-phenomenaMethodMatrix"></a>

**Table 5.16.** Phenomenon-method matrix.

| Phenomenon / quantity | Bonded | Beam | CBUSH | Threadless solid | Threaded solid |
|---|:---:|:---:|:---:|:---:|:---:|
| Global response, natural frequencies | • | • | • | • | • |
| Clamped-member stress away from contact edges | • (cone area) | • | • | • | • |
| Preload effect on the closed contact area | (assumed area) | • | • | • | • |
| Bolt axial force, bending, and shear | | • | • | • | • |
| Under-head fillet stress | | | | • (real fillet and real contact) | • |
| Thread-root stress | (VDI 2230 check with loads from another model) | (VDI 2230 check) | (VDI 2230 check) | (VDI 2230 check) | • |
| Slipping (binary check) | (analytical) | (analytical) | (analytical) | (analytical) | (analytical) |
| Slipping (full resolution) | | | | • (frictional contact) | • (frictional contact) |
| Hole elongation | | | | • (plastic) | • (plastic) |
| Self-loosening (stage II) | | | | | • (nonlinear transient) |
| Residual torsional bolt stress | (analytical) | (analytical) | (analytical) | (analytical) | • (nonlinear) |

A dot means that the model can represent the phenomenon, under the condition in parentheses. Text in parentheses without a dot is a separate hand calculation. An empty cell means that the model cannot represent it.

<a id="fig-decisionTree"></a>

![Figure 5.7. Decision flowchart for selecting a bolt FE modeling strategy.](figures/decision_flowchart.png)

**Figure 5.7.** Decision flowchart for selecting a bolt FE modeling strategy.

<a id="tab-recommendation"></a>

**Table 5.17.** Recommended models for the studied joint.

| Question | Use | Deviation of the plate stress from the solid (frozen), both friction values | From real contact, axial | Solver time relative to the solid |
|---|---|---|---|---:|
| Plate stress and relative life | Bonded with head-side cone (tested at 13.0 mm) | −1 to +11 % | −1 to −6 % | 9 % |
| Bolt forces in a larger assembly | Beam or CBUSH | −2 to +8 % | −2 to −13 % | 78 % |
| Under-head fillet stress | Solid with real fillet and real contact | not applicable | reference | above 100 % |
| Thread fatigue | VDI 2230 with bolt loads from FEA | not applicable | not applicable | not applicable |
| Not recommended | Bonded with 7.5 mm ring | +40 to +99 % | +43 to +93 % | 9 % |
| Not recommended without a check | Bonded with 14.9 mm nut-side cone | −15 to −1 % | −6 to −19 % | 8-9 % |

<a id="chp-discussion"></a>

## Chapter 6. Discussion

The purpose of this thesis was to investigate how guidelines for FEA modeling of bolted joints under random vibration can be formulated so that accuracy is balanced against computational cost. The answer is not one universally best model. The most suitable model depends on the response quantity and on where the critical damage is expected. This conclusion is the same as in the original thesis. What has changed is which simplified model to use for the clamped members, and how much the reference can be trusted.

The simplest models may work well when the question is global or concerns the clamped members. Their success depends less on whether the bolt is a beam or a spring than on how large an area of the plates is held together. The stiffness of the bolt itself matters little here: the beam and the CBUSH model have axial stiffnesses that differ by more than a factor of two (848 and 355 kN/mm), yet their plate stresses differ by less than 0.5 %. The preloaded contact carries the vibration load past the bolt.

This is also consistent with the literature. Kim *et al.* found that simplified bolt models reproduce the global behavior at lower cost \[[27](#ref-27)\]. Omar *et al.* reported that CBUSH outperformed CBEAM for modal analysis of their two-bolt structure, with 86 % against 79 % accuracy \[[38](#ref-38)\]. They used stiffness values that differ greatly from the analytical ones in this thesis, for example 947 400 N/mm axially against 413 121 N/mm from the same code with their geometry. For the joint studied here, neither element type is better than the other.

<a id="sec-SolidBeam"></a>

### 6.1 What the study supports

- **The bonded area decides the result of the bonded model.** The same method gives a deviation of 5-11 % with a 13.0 mm cone and 49-99 % with a 7.5 mm ring.

- **The beam and CBUSH models are equivalent** for plate stress in this joint, and 1-8 % above the frozen solid.

- **Simplified models are not always conservative.** The 14.9 mm cone gave up to 1.95 times the solid's life. Against real contact, all models except the narrow ring gave too low stress.

- **The friction coefficient matters as much as the choice of model**, as long as the bonded area is reasonable.

- **The under-head fillet needs real contact**, not only a solid bolt.

- **The Ranking Index and the efficiency ratio cannot select the model alone.**

<a id="s-6-2"></a>

### 6.2 What the study does not claim

1. The thesis does not claim that one modeling strategy is optimal for all joints, structures, or vibration environments.

2. It does not claim experimental validation of stress or fatigue life. Only the natural frequencies are supported by a test.

3. It does not claim that the lives can be used for design. They depend on an assumed SN-curve, assumed damping, and, in the bolt, on an uncertain mean stress at the fillet because local yielding is possible.

4. It does not claim validity for the full transverse random response with real contact, or validity for multi-axial excitation, multi-bolt joints, or joints that slip or separate.

5. It does not claim that the pressure-cone rule is general. It worked for one joint and failed the preset limit for the other plate thicknesses tested (Section [5.3.3](#s-5-3-3)).

6. It does not claim to have reproduced the original results. The model was built to be physically reasonable, not to copy them.

<a id="s-6-3"></a>

### 6.3 Interpretation of the Bolt-region findings

The original thesis concluded that local bolt stress requires a 3D solid. That still holds, but the condition is not sufficient. When the contact under the head is frozen, the load path near the fillet depends on which element faces happen to be locked, and the peak stress jumps between meshes. With real contact the peak is stable.

**The life at the fillet is not settled.** Two reasonable assumptions about the mean stress give completely different answers for axial vibration. With the local mean stress capped at the yield strength, 940 MPa, the calculated life is 960-1300 s for NASA and 1300-1700 s for T43A on the three meshes. With the nominal bolt stress, 658 MPa, it is about 220 times longer. The short lives are probably far too pessimistic, since a linear Goodman correction close to the ultimate strength of 1040 MPa is outside its normal range of use. The VDI 2230 check of the thread points in the other direction, with a margin of five to six. None of these values should be used for design.

What would settle the question is an elasto-plastic calculation of the tightening and the first load cycles, or a test.

<a id="s-6-4"></a>

### 6.4 Loading-direction effects

The axial cases give 6-20 times higher plate stress than the transverse cases, although the input is the same. Axial excitation bends the plates at 19 or 114 Hz, where the displacements are large. Transverse excitation mainly excites motion along the plates at about 1850 Hz.

The differences between the models are larger in the transverse cases, but the stresses there are low. The transverse results are also less certain, because they are dominated by one high-frequency mode with assumed damping and have been tested against real contact only for that mode and one load cycle (Section [5.3.1](#s-5-3-1)).

<a id="s-6-5"></a>

### 6.5 Excitation-signal effects

NASA has almost twice the overall level of T43A (6.8 against 3.5 g RMS), but T43A gives 28 % higher plate stress in the axial direction. The reason is that T43A excites the first mode at 19 Hz. The overall g RMS level is therefore a poor measure of severity for a given structure.

For the same direction, the stress ratios of the two profiles differ by at most 2 percentage points for all models except the narrow ring, where they differ by at most 4. The choice of model is thus not sensitive to which of the two profiles is used.

<a id="s-6-6"></a>

### 6.6 SN-curve assessment with Goodman correction

The preload gives a tensile mean stress that shortens the fatigue life. In the plates, the P95 of the largest static principal stress is 32 MPa in the solid. If a point had both this mean stress and the P95 vibration stress, Equation [4.4](#eq-C-eff-Goodman) would reduce its life by 12 %. The effect is small but not zero. In the threaded part of the bolt, the nominal 658 MPa would reduce the life by a factor of 56.

The original thesis reported mean stresses below 1 MPa in the plates and compared "nominal" and "nodewise" corrections that differed by a factor of 56. The nodewise values came from the wrong result set, as explained in Section [4.4](#sec-extraction). That comparison is therefore an artifact. It also explains part of the very large life ratios for the bolt, since a fallback of 658 MPa was used for some models and not for others.

<a id="tab-fatLifeRatio"></a>

**Table 6.1.** Life of the simplified models divided by the life of the reference, clamped members. The original values are minimum nodal lives, and the revised values are lives at the P95 of the damage.

| Load case | Beam, original | Beam, revised | CBUSH, original | CBUSH, revised | Bonded, original | Bonded 13.0 mm cone, revised |
|---| ---: | ---: | ---: | ---: | ---: | ---: |
| NASA transverse | 0.85 | 0.73 | 0.26 | 0.72 | 0.073 | 0.65 |
| NASA axial | 0.60 | 0.95 | 0.10 | 0.95 | 0.14 | 0.76 |
| T43A transverse | 0.30 | 0.74 | 0.33 | 0.73 | 0.026 | 0.66 |
| T43A axial | 0.70 | 0.93 | 0.15 | 0.93 | 0.0099 | 0.79 |

<a id="fig-orig"></a>

![Figure 6.1. Life ratios for the clamped members in the original thesis and in this revision.](figures/original_vs_revised.png)

**Figure 6.1.** Life ratios for the clamped members in the original thesis and in this revision.

Table [6.1](#tab-fatLifeRatio) and Figure [6.1](#fig-orig) show how the ratios have changed. The spread between the models is much smaller in the revision. The two sets use different measures, so the figure shows the overall change and not the effect of a single correction.

<a id="sec-RIreflection"></a>

### 6.7 Reflection on the Ranking Index

<a id="s-6-7-1"></a>

#### 6.7.1 Strengths

The index combines life and stress in one number, with the life on a logarithmic scale. The weights are visible and their influence can be tested. It identified the narrow ring as unsuitable regardless of weights and measures.

<a id="s-6-7-2"></a>

#### 6.7.2 Weaknesses

1. It has no sign. Unsafe and safe deviations get the same score.

2. It measures agreement with the reference, and the reference was 6-21 % below real contact.

3. The original version gives 80 % of the weight to extreme nodal values, which do not converge at contact edges.

4. The weights are an engineering judgment without an underlying risk or cost function.

5. Divided by the cost, it rewards cheap models even when they are wrong.

<a id="s-6-7-3"></a>

#### 6.7.3 How the Ranking Index could be improved

1. Penalize too low stress and too long life harder than the opposite.

2. Use regional percentiles in a common region instead of extreme values.

3. Use a reference with real contact, and test data when available.

4. Report the span over friction and other uncertain inputs together with the index.

5. Use the index to exclude unsuitable models, not to rank those that are close to each other.

<a id="s-6-7-4"></a>

#### 6.7.4 Relevance

The index is useful as a summary within one benchmark. The signed deviation from the reference is easier to interpret and should be reported first. The phenomenon-method matrix is the more transferable result, since it does not depend on this particular joint.

<a id="chp-conclusions"></a>

## Chapter 7. Conclusions and Future Work

<a id="s-7-1"></a>

### 7.1 Conclusions

The research question was how guidelines for finite element modeling of bolted joints can be defined to optimize accuracy per cost. The results show that such guidelines can be formulated as a phenomenon-method matrix (Table [5.16](#tab-phenomenaMethodMatrix)) and a decision flowchart (Figure [5.7](#fig-decisionTree)). The hypothesis is supported within the scope of one joint, with an important addition: the guidelines must also state how the clamped area is modeled and how the result is evaluated. Without that, the same model type can give a small or a very large error.

The sub-questions are answered as follows:

- **SQ1, which phenomena require a high-fidelity bolt representation:** Thread-root stress, stage-2 self-loosening, and residual torsion in FEA require a threaded solid. Under-head fillet stress requires at least a threadless solid with the real fillet and real contact during the vibration load. Resolved slip and hole elongation require a solid with frictional contact, and hole elongation also plasticity.

- **SQ2, for which quantities simplified models are sufficient:** For natural frequencies and for stress in the clamped members away from contact edges. The deviation from the frozen solid was at most 11 % for the 13.0 mm cone and 8 % for the beam and CBUSH models.

- **SQ3, how cost and accuracy should be compared:** Set an acceptable signed deviation for the quantity of interest, and then choose the cheapest model that meets it, with cost and accuracy from the same models and the same solver. A single efficiency ratio is misleading.

The main findings are:

1. A bonded model with a $30^\circ$ pressure cone from the bolt head gives plate stresses 5-11 % above the frozen solid with $\mu = 0.2$, within 1.4 % with $\mu = 0.1$, and 1-6 % below real contact, at about one eleventh of the solver time.

2. The poor result for the bonded model in the original thesis was caused by the small bonded ring, not by the method.

3. The beam and CBUSH models are equivalent here and save little time, because the contact calculation remains.

4. Simplified models are not always conservative. The sign of the deviation depends on the bonded area.

5. The solid with frozen contact underestimates the plate stress compared with real contact: by 6-21 % for axial vibration, and by 11-13 % for the dominant transverse mode on the fine mesh. The axial models also differ in edge radii. The transverse value has not converged.

6. The uncertainty in friction is as large as the difference between the reasonable models.

7. The fillet stress from vibration converges with real contact and does not converge with frozen contact.

8. The Dirlik and Steinberg methods rank the models in the same way. Steinberg always gives the shorter life here.

9. No calculated life in this thesis is suitable for design.

10. Applying the preload in one increment leaves a local contact error. It did not change the plate or fillet conclusions where it was checked, but the stress at the washer inner edge and the hole edge depends on it.

11. The cone rule does not carry over to the other plate thicknesses tested. It missed the preset ±10 % limit for all of them, by up to 37 % on the non-conservative side for unequal plates, and a rule based on the mean thickness also failed (Section [5.3.3](#s-5-3-3)).

<a id="s-7-2"></a>

### 7.2 Contributions

1. A phenomenon-method matrix and a decision flowchart that link the engineering question to a bolt representation and an analysis type.

2. A comparison of four bolt representations under two standardized random-vibration profiles and two directions, with the same solver, mesh, preload, and evaluation region.

3. A demonstration that the size of the bonded area controls the accuracy of the bonded model, with a simple rule for choosing it that worked for the studied joint.

4. A quantified test of the frozen-contact assumption for axial vibration and, for one mode, transverse vibration.

5. A corrected account of the original study, with open-source models that can be run again.

<a id="s-7-3"></a>

### 7.3 Future work

1. **Transverse vibration with real contact** with edge radii and more than one mode and load cycle.

2. **Experimental validation.** Strain gauges in the plates near the joint and measured damping would test the main results directly. A vibration fatigue test is needed before any life can be used.

3. **Other joints.** A bonded-area rule for other and unequal plate thicknesses is still missing (Section [5.3.3](#s-5-3-3)). Other bolt sizes, materials, preload levels, and multi-bolt joints have not been tested.

4. **Plasticity.** An elasto-plastic calculation of tightening and load cycles would give a realistic mean stress at the fillet.

5. **Fretting** at the contact edges, where the stress did not settle.

6. **Full model** with side-bending and torsional modes, and multi-axial excitation.

7. **Nonlinear dynamics.** Reduced models such as the Iwan model described by Brake \[[7](#ref-7)\] could include micro-slip and amplitude-dependent damping.

8. **Contact increments.** The finer meshes with real radii and the vibration load steps should be run with several increments, mainly to settle the washer inner edge and the hole edge.

<a id="h-References"></a>

## References

<a id="ref-1"></a>\[1\] H. Ahmad, A. D. Crocombe, and P. A. Smith. Strength prediction in CFRP woven laminate bolted double-lap joints under quasi-static loading using XFEM. Composites Part A: Applied Science and Manufacturing, 56:192–202, January 2014.

<a id="ref-2"></a>\[2\] Qinglong An, Chenguang Wang, Tai Ma, Fan Zou, Zhilei Fan, Entao Zhou, Ende Ge, and Ming Chen. Aeronautical composite/metal bolted joint and its mechanical properties: a review. Journal of Intelligent Manufacturing and Special Equipment, 5(1):70–91, July 2024.

<a id="ref-3"></a>\[3\] Julie A. Bannantine, Jess J. Comer, and James L. Handrock. Fundamentals of Metal Fatigue Analysis. Prentice Hall, 1990.

<a id="ref-4"></a>\[4\] Klaus-Jürgen Bathe. Finite Element Procedures. Prentice Hall, Upper Saddle River, NJ, 1996.

<a id="ref-5"></a>\[5\] Julius S. Bendat and Allan G. Piersol. Random Data: Analysis and Measurement Procedures. John Wiley & Sons, Hoboken, NJ, 2010.

<a id="ref-6"></a>\[6\] John H. Bickford. An Introduction to the Design and Behavior of Bolted Joints. Marcel Dekker, New York, 3 edition, 1995.

<a id="ref-7"></a>\[7\] M. R. W. Brake. A reduced Iwan model that includes pinning for bolted joint mechanics. Nonlinear Dynamics, 87(2):1335–1349, January 2017.

<a id="ref-8"></a>\[8\] M.R.W. Brake, M.S. Allen, D.D. Quinn, D.R. Roettgen, and D. Nowell. Testing and Modeling of Friction and Slip in Mechanical Interfaces: State of the Art and Perspectives for the Next Decade. Journal of Structural Dynamics, 2024.

<a id="ref-9"></a>\[9\] Anders Brandt. Noise and Vibration Analysis: Signal Analysis and Experimental Procedures. John Wiley & Sons, Chichester, U.K., 1st edition, 2011.

<a id="ref-10"></a>\[10\] Feargal Peter Brennan. Fatigue and Fracture Mechanics Analysis of Threaded Connections. PhD thesis, University College London, London, UK, September 1992.

<a id="ref-11"></a>\[11\] K. H. Brown, C. Morrow, S. Durbin, and A. Baca. Guideline for bolted joint design and analysis: Version 1.0. Technical Report SAND2008-0371, Sandia National Laboratories, Albuquerque, NM, USA, January 2008.

<a id="ref-12"></a>\[12\] Richard G. Budynas, Keith J. Nisbett, J. Keith Nisbett, and Joseph Edward Shigley. Shigley’s mechanical engineering design. McGraw-Hill series in mechanical engineering. McGraw-Hill Education, New York, NY, 10. ed. in SI units edition, 2015.

<a id="ref-13"></a>\[13\] Colly Company AB. Handbok om skruvförband. Colly Components AB, Kista, Sweden, 2nd edition, 1995.

<a id="ref-14"></a>\[14\] N. G. Cormier, B. S. Smallwood, G. B. Sinclair, and G. Meda. Aggressive sub-modelling of stress concentrations. International Journal for Numerical Methods in Engineering, 46(6):889–909, October 1999.

<a id="ref-15"></a>\[15\] Gurzap I. Demirel and Altan Kayran. Implementation of Dirliks damage model for the vibration fatigue analysis. Procedia Structural Integrity, 21:101–111, 2019.

<a id="ref-16"></a>\[16\] Department of Defense. MIL-HDBK-60: Threaded Fasteners - Tightening to Proper Tension. Military Handbook MIL-HDBK-60, United States Department of Defense, March 1990.

<a id="ref-17"></a>\[17\] Department of Defense. Environmental Engineering Considerations and Laboratory Tests. Test Method Standard MIL-STD-810G, Department of Defense, October 2008. Approved 2008-10-31; supersedes MIL-STD-810F.

<a id="ref-18"></a>\[18\] Zizhou Ding and Ahmed Elkady. Generalized spring model for steel bolts in tension considering uncertainty and loading speed. Journal of Constructional Steel Research, 231:109574, August 2025.

<a id="ref-19"></a>\[19\] Turan Dirlik. Application of computers in fatigue analysis. PhD thesis, University of Warwick, January 1985.

<a id="ref-20"></a>\[20\] Turan Dirlik and Denis Benasciutti. Dirlik and Tovo-Benasciutti spectral methods in vibration fatigue: A review with a historical perspective. Metals, 11(9):1333, 2021.

<a id="ref-21"></a>\[21\] Andrew Halfpenny. A Frequency Domain Approach for Fatigue Life Estimation from Finite Element Analysis. Key Engineering Materials, 167-168:401–410, June 1999.

<a id="ref-22"></a>\[22\] Andrew Halfpenny and Frédéric Kihm. Rainflow cycle counting and acoustic fatigue analysis techniques for random loading. In Proceedings of the 10th International Conference on Recent Advances in Structural Dynamics (RASD 2010), Southampton, UK, 2010. Paper 005.

<a id="ref-23"></a>\[23\] C. Hollenbeck. Analysis of the stress and load distribution of an assembled screw including threaded contact. In Proceedings of the COMSOL Conference 2023 Munich, Munich, Germany, 2023. COMSOL. IMAGINE Engineering GmbH, Bergheim, Germany.

<a id="ref-24"></a>\[24\] J. R. Hutchinson. Shear coefficients for Timoshenko beam theory. Journal of Applied Mechanics, 68(1):87–92, 2001.

<a id="ref-25"></a>\[25\] Yanyao Jiang, Ming Zhang, and Chu-Hwa Lee. A Study of Early Stage Self-Loosening of Bolted Joints. Journal of Mechanical Design, 125(3):518–526, September 2003.

<a id="ref-26"></a>\[26\] Ji Kang, Haipeng Liu, and Deyi Fu. Fatigue Life and Strength Analysis of a Main Shaft-to-Hub Bolted Connection in a Wind Turbine. Energies, 12:7, December 2018.

<a id="ref-27"></a>\[27\] Jeong Kim, Joo-Cheol Yoon, and Beom-Soo Kang. Finite element analysis and modeling of structure with bolted joints. Applied Mathematical Modelling, 31(5):895–911, May 2007.

<a id="ref-28"></a>\[28\] Robert Lacayo, Luca Pesaresi, Johann Groß, Daniel Fochler, Jason Armand, Loic Salles, Christoph Schwingshackl, Matthew Allen, and Matthew Brake. Nonlinear modeling of structures with bolted joints: A comparison of two approaches based on a time-domain and frequency-domain solver. Mechanical Systems and Signal Processing, 114:413–438, January 2019.

<a id="ref-29"></a>\[29\] Jianhua Liu, Huajiang Ouyang, Lijun Ma, Chaoqian Zhang, and Minhao Zhu. Numerical and theoretical studies of bolted joints under harmonic shear displacement. Latin American Journal of Solids and Structures, 12(1):115–132, January 2015.

<a id="ref-30"></a>\[30\] Jerome Montgomery. Methods for modeling bolts in the bolted joint. In Proceedings of the ANSYS 2002 Users Conference, Pittsburgh, PA, 2002.

<a id="ref-31"></a>\[31\] Primož Može and Darko Beg. A complete study of bearing stress in single bolt connections. Journal of Constructional Steel Research, 95:126–140, 2014.

<a id="ref-32"></a>\[32\] Tomohiro Naruse, Takeshi Kawasaki, and Toshio Hattori. Simple Modelling and Strength Evaluation Methods for Bolt Joints Using Shell Elements and Beam Elements. Journal of Computational Science and Technology, 3(1):22–33, 2009.

<a id="ref-33"></a>\[33\] Tomohiro Naruse and Yoji Shibutani. Equivalent Stiffness Evaluations of Clamped Plates in Bolted Joints under Loading. Journal of Solid Mechanics and Materials Engineering, 4(12):1791–1805, 2010.

<a id="ref-34"></a>\[34\] National Aeronautics and Space Administration. Payload Vibroacoustic Test Criteria. NASA Technical Standard NASA-STD-7001B, Office of the NASA Chief Engineer, National Aeronautics and Space Administration, November 2017. Approved 2017-11-07.

<a id="ref-35"></a>\[35\] D. E. Newland. An Introduction to Random Vibrations, Spectral & Wavelet Analysis. Dover Publications, Mineola, NY, 3 edition, 2005.

<a id="ref-36"></a>\[36\] G. Peter O’Hara. Stress concentrations in screw threads. In Eighth NASTRAN Users’ Colloquium. NASA Goddard Space Flight Center, May 1980. Conference paper; NASA NTRS Document ID 19800016160.

<a id="ref-37"></a>\[37\] Ivan Okorn, Marko Nagode, Jernej Klemenc, and Simon Oman. Examining the Effects on a Fatigue Life of Preloaded Bolts in Flange Joints: An Overview. Metals, 14:883, July 2024.

<a id="ref-38"></a>\[38\] R. Omar, M. N. Abdul Rani, and M. A. Yunus. Representation of bolted joints in a structure using finite element modelling and model updating. Journal of Mechanical Engineering and Sciences, 14(3):7141–7151, September 2020.

<a id="ref-39"></a>\[39\] Daniel Roettgen, Matthew S. Allen, Daniel Kammer, and Randall L. Mayes. Substructuring of a Nonlinear Beam Using a Modal Iwan Framework, Part I: Nonlinear Modal Model Identification. In Dynamics of Coupled Structures, Volume 4, pages 165–178. River Publishers, New York, 1 edition, August 2025.

<a id="ref-40"></a>\[40\] Daniel Roettgen, Matthew S. Allen, Daniel Kammer, and Randy Mayes. Substructuring of a nonlinear beam using a modal Iwan framework, part II: Nonlinear modal substructuring. In Proceedings of the International Modal Analysis Conference XXXV, Garden Grove, CA, 2017.

<a id="ref-41"></a>\[41\] Daniel J. Segalman, Clay W.G. Fulcher, Garth M. Reese, and Richard V. Field. An Efficient Method for Calculating RMS von Mises Stress in a Random Vibration Environment. Journal of Sound and Vibration, 230(2):393–410, February 2000.

<a id="ref-42"></a>\[42\] Ralph S. Shoberg. Engineering fundamentals of threaded fastener design and analysis. Technical report, RS Technologies, a Division of PCB Load & Torque, Inc., Farmington Hills, MI, USA, n.d.

<a id="ref-43"></a>\[43\] Siemens Digital Industries Software. Bolt slipping and loosening analysis in OptiStruct, February 2026. Siemens Community Knowledge Article.

<a id="ref-44"></a>\[44\] Swedish Standards Institute (SIS). Mechanical properties of fasteners made of carbon steel and alloy steel – part 1: Bolts, screws and studs with specified property classes – coarse thread and fine pitch thread. Technical Report SS-EN ISO 898-1:2013, Swedish Standards Institute (SIS), Stockholm, Sweden, January 2013. English version of EN ISO 898-1:2013, identical to ISO 898-1:2013.

<a id="ref-45"></a>\[45\] Srinivas C. Tadepalli, Ahmet Erdemir, and Peter R. Cavanagh. Comparison of hexahedral and tetrahedral elements in finite element analysis of the foot and footwear. Journal of Biomechanics, 44(12):2337–2343, August 2011.

<a id="ref-46"></a>\[46\] Verein Deutscher Ingenieure. VDI 2230 Blatt 1 / part 1: Systematische berechnung hochbeanspruchter schraubenverbindungen: Zylindrische einschraubenverbindungen = systematic calculation of high duty bolted joints: Joints with one cylindrical bolt. Technical Report VDI 2230, Verein Deutscher Ingenieure (VDI), Düsseldorf, Germany, February 2003. Ausg. deutsch/englisch (German/English issue). ICS 21.060.10. Available from Beuth Verlag GmbH (Berlin).

<a id="ref-47"></a>\[47\] Ce Xiao, Jinke Zhang, Yichen Han, Minglong Du, Zhe Li, Xionghui Li, Yuan Ma, Xiangyi Nan, Jinxin Liu, and Hongwei Mao. Fatigue failure analysis and life prediction of micro-pipelines under heterogeneous random vibration loads in aerospace engines. Thin-Walled Structures, 216:113645, November 2025.

<a id="ref-48"></a>\[48\] Long Yang, Bing Yang, Guangwu Yang, Yang Xu, Shoune Xiao, Shilin Jiang, and Jingsong Chen. Analysis of competitive failure life of bolt loosening and fatigue. Engineering Failure Analysis, 129:105697, November 2021.

<a id="ref-49"></a>\[49\] Ming Zhang, Yanyao Jiang, and Chu-Hwa Lee. Finite Element Modeling of Self-Loosening of Bolted Joints. Journal of Mechanical Design, 129(2):218–226, February 2007.

<a id="ref-50"></a>\[50\] Song Zhou, Bo Yang, Yichang Huang, and Xiaodi Wu. Fatigue analysis of composite bolted joints under random and constant amplitude fatigue loadings. Materials, 17(11):2740, June 2024.

<a id="ref-51"></a>\[51\] W. Hjulström. Guidelines for Resource Efficient Finite Element Analysis of Bolted Joints under Random Vibration Fatigue. Master's thesis, Blekinge Institute of Technology, Karlskrona, Sweden, May 2026. DiVA, diva2:2067092.

<a id="ref-52"></a>\[52\] Guido Dhondt. The Finite Element Method for Three-Dimensional Thermomechanical Applications. John Wiley & Sons, Chichester, 2004. (Theory of CalculiX. Version 2.23 was used here, and version 2.24 for the checks in Appendix [G](#app-solver).)

<a id="app-MeshConvergence"></a>

## Appendix A. Mesh Convergence

A stress error is amplified in the life. With the SN exponent $m = 4$, 10 % too high stress gives $1.1^{-4} = 0.68$ times the life, and 10 % too low stress gives $0.9^{-4} = 1.52$ times the life. Convergence limits must therefore be tighter than for a static analysis.

**Reference models.** Three meshes were used for the four main models. In this study, the bonded model used the closed contact area of the solid on the same mesh.

<a id="fig-conv"></a>

![Figure A.1. P95 of the RMS von Mises stress on three meshes.](figures/mesh_convergence.png)

**Figure A.1.** P95 of the RMS von Mises stress on three meshes.

<a id="tab-conv"></a>

**Table A.1.** P95 of the RMS von Mises stress in MPa on the coarse / medium / fine mesh.

| Model | NASA transverse | NASA axial | T43A transverse | T43A axial |
|---| ---: | ---: | ---: | ---: |
| Solid | 1.09 / 1.17 / 1.21 | 6.60 / 6.67 / 6.84 | 0.39 / 0.42 / 0.43 | 8.12 / 8.50 / 8.76 |
| Beam | 1.30 / 1.36 / 1.31 | 6.84 / 6.93 / 6.93 | 0.46 / 0.49 / 0.47 | 8.96 / 9.04 / 8.98 |
| CBUSH | 1.31 / 1.37 / 1.31 | 6.84 / 6.93 / 6.93 | 0.46 / 0.49 / 0.47 | 8.96 / 9.04 / 8.98 |
| Bonded, solid's contact area | 1.08 / 1.17 / 1.21 | 6.45 / 6.51 / 6.92 | 0.38 / 0.42 / 0.43 | 8.38 / 8.71 / 8.92 |

<a id="tab-checks"></a>

**Table A.2.** Checks of the reference models.

| Check | Limit | Result |
|---|---|---|
| Bolt force | 1 % | 0.01 % |
| Force in the weak springs during preload | 0.1 % of the preload | below 0.01 % |
| Main measure, medium to fine mesh | 5 % | at most 4.6 %, except bonded NASA axial **6.3 % (not approved)** |
| Natural frequencies up to 2000 Hz, medium to fine mesh | 1 % | at most 0.39 % |
| Slip at $3\sigma$ | below 1 | at most 0.08 |

The ratio between the beam and the solid in the transverse cases was still decreasing with refinement (1.20 / 1.16 / 1.08 for NASA). The true difference may therefore be smaller than 8 %. The two cones and the ring were only run on the fine mesh in that study. The 13.0 mm cone was later run on all three meshes: from the medium to the fine mesh its P95 within 18 mm changed by -4.3 % (NASA transverse), -1.2 % (NASA axial), -4.4 % (T43A transverse), and -1.2 % (T43A axial), within the 5 % limit but not monotonically. Fatigue life at the P95 of the damage rate is more sensitive to the mesh, changing by up to 19 % from the medium to the fine mesh across the models that passed the 5 % stress limit (+19 % for the 13.0 mm cone transversely, +18 % for beam and CBUSH, and −15 % for the solid). The 14.9 mm cone and the ring have still only been run on the fine mesh.

**Model with real radii.** The element size at the edges was 0.12, 0.07, and 0.04 mm, and in the fillet 0.25, 0.167, and 0.11 mm. The finest mesh had 111 735 nodes. The background mesh was the same in all three. The results are given in Figure [5.2](#fig-fillet) and Table [5.3](#tab-fillet). From the medium to the fine mesh, the fillet stress changed by 0.5 % for the preload and by −2 % for the vibration load with real contact. The washer inner edge and the hole edge changed by 11-19 % and are not settled. They also depend on the number of increments in the preload step (Appendix [G](#app-solver)).

**The original mesh study** covered T43A transverse loading only. The peak life in the bolt did not converge there, and NASA and axial loading were not studied.

<a id="app-RI-tables"></a>

## Appendix B. Ranking Index Results

The tables use the fatigue-first weights and $\mu = 0.2$. $E_1$ is the life error, $E_2$ the second error (peak measures: maximum RMS stress, robust measures: P95 within 12.2 mm), and $E_3$ the error in P95 within 18 mm.

<a id="tab-ri0topp"></a>

**Table B.1.** NASA transverse, peak measures. The life ratio of the narrow ring is rounded to one digit in the source, so its index is approximate.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.234 | 0.159 | 0.079 | 0.180 | 84 |
| CBUSH | 0.164 | 0.114 | 0.082 | 0.132 | 88 |
| Bonded, 13.0 mm cone | 0.017 | 0.021 | 0.107 | 0.036 | 96 |
| Bonded, 14.9 mm cone | 0.006 | 0.000 | 0.051 | 0.013 | 99 |
| Bonded, 7.5 mm ring | 3.000 | 4.082 | 0.992 | 2.923 | 5 |

<a id="tab-ri0robust"></a>

**Table B.2.** NASA transverse, robust measures.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.139 | 0.102 | 0.079 | 0.116 | 89 |
| CBUSH | 0.144 | 0.107 | 0.082 | 0.120 | 89 |
| Bonded, 13.0 mm cone | 0.187 | 0.145 | 0.107 | 0.158 | 85 |
| Bonded, 14.9 mm cone | 0.085 | 0.047 | 0.051 | 0.067 | 94 |
| Bonded, 7.5 mm ring | 1.194 | 1.674 | 0.992 | 1.298 | 27 |

<a id="tab-ri1topp"></a>

**Table B.3.** NASA axial, peak measures. The life ratio of the narrow ring is rounded to one digit in the source, so its index is approximate.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.230 | 0.144 | 0.013 | 0.161 | 85 |
| CBUSH | 0.227 | 0.142 | 0.013 | 0.159 | 85 |
| Bonded, 13.0 mm cone | 0.048 | 0.030 | 0.068 | 0.046 | 95 |
| Bonded, 14.9 mm cone | 0.051 | 0.036 | 0.027 | 0.042 | 96 |
| Bonded, 7.5 mm ring | 2.301 | 2.479 | 0.487 | 1.992 | 14 |

<a id="tab-ri1robust"></a>

**Table B.4.** NASA axial, robust measures.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.024 | 0.055 | 0.013 | 0.031 | 97 |
| CBUSH | 0.024 | 0.054 | 0.013 | 0.031 | 97 |
| Bonded, 13.0 mm cone | 0.121 | 0.166 | 0.068 | 0.124 | 88 |
| Bonded, 14.9 mm cone | 0.041 | 0.002 | 0.027 | 0.026 | 97 |
| Bonded, 7.5 mm ring | 0.706 | 1.383 | 0.487 | 0.865 | 42 |

<a id="tab-ri2topp"></a>

**Table B.5.** T43A transverse, peak measures. The life ratio of the narrow ring is rounded to one digit in the source, so its index is approximate.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.225 | 0.196 | 0.077 | 0.187 | 83 |
| CBUSH | 0.156 | 0.157 | 0.079 | 0.141 | 87 |
| Bonded, 13.0 mm cone | 0.023 | 0.018 | 0.100 | 0.037 | 96 |
| Bonded, 14.9 mm cone | 0.000 | 0.002 | 0.054 | 0.012 | 99 |
| Bonded, 7.5 mm ring | 3.000 | 4.060 | 0.954 | 2.909 | 5 |

<a id="tab-ri2robust"></a>

**Table B.6.** T43A transverse, robust measures.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.134 | 0.101 | 0.077 | 0.113 | 89 |
| CBUSH | 0.138 | 0.106 | 0.079 | 0.117 | 89 |
| Bonded, 13.0 mm cone | 0.180 | 0.141 | 0.100 | 0.152 | 86 |
| Bonded, 14.9 mm cone | 0.091 | 0.050 | 0.054 | 0.071 | 93 |
| Bonded, 7.5 mm ring | 1.201 | 1.705 | 0.954 | 1.303 | 27 |

<a id="tab-ri3topp"></a>

**Table B.7.** T43A axial, peak measures. The life ratio of the narrow ring is rounded to one digit in the source, so its index is approximate.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.127 | 0.055 | 0.025 | 0.085 | 92 |
| CBUSH | 0.125 | 0.054 | 0.025 | 0.084 | 92 |
| Bonded, 13.0 mm cone | 0.042 | 0.028 | 0.054 | 0.040 | 96 |
| Bonded, 14.9 mm cone | 0.027 | 0.018 | 0.008 | 0.021 | 98 |
| Bonded, 7.5 mm ring | 2.222 | 2.209 | 0.501 | 1.874 | 15 |

<a id="tab-ri3robust"></a>

**Table B.8.** T43A axial, robust measures.

| Model | $E_1$ | $E_2$ | $E_3$ | $E_{combined}$ | RI |
|---| ---: | ---: | ---: | ---: | ---: |
| Beam | 0.033 | 0.076 | 0.025 | 0.044 | 96 |
| CBUSH | 0.033 | 0.076 | 0.025 | 0.044 | 96 |
| Bonded, 13.0 mm cone | 0.103 | 0.178 | 0.054 | 0.116 | 89 |
| Bonded, 14.9 mm cone | 0.017 | 0.014 | 0.008 | 0.014 | 99 |
| Bonded, 7.5 mm ring | 0.717 | 1.414 | 0.501 | 0.883 | 41 |

<a id="app-bolt-derivations"></a>

## Appendix C. Bolt Derivations

<a id="sec-VDIApp"></a>

### C.1 VDI 2230 bolt theory

The VDI 2230 standard *"Systematic calculation of high duty bolted joints Joints with one cylindrical bolt"* is an analytical framework for bolted joint design published by the Association of German Engineers (Verein Deutscher Ingenieure, VDI). It computes several important metrics and phenomena, including stiffness, strength, and fatigue resistance.

<a id="s-C-1-1"></a>

#### C.1.1 Distribution of Applied Torque

When torque is applied to a threaded fastener, not all of the energy is converted into useful work. Instead, the applied torque is distributed across three main areas, with only a small fraction contributing to the desired bolt tension. According to Shoberg's VDI 2230 review, approximately 50 % or more of the applied torque is absorbed by friction at the bearing surface \[[42](#ref-42)\]. He states that an additional 40 % is typically absorbed by friction between the threads. Only the remaining 10 % of the applied torque contributes usefully to the stretching of the bolt and compressing of clamped components.

<a id="s-C-1-2"></a>

#### C.1.2 The equivalent Cone Model for Joint Compliance

In reality, the stress that the bolt joint causes in the clamped members does not extend infinitely outward from the bolt hole. The stress spreads and forms an angle, forming a region with a shape similar to a truncated cone (a frustum) of significant compression.

The cone model in the VDI 2230 is described by its angle $\varphi$, using Equation 5.1/27 in the VDI 2230 that takes the ratio $\beta_L$ of the grip length $l_k$ to the outer diameter of the head-bearing surface $d_w$ and the ratio $y$ of the outer diameter of the substitution cylinder $D_A'$ to the bearing diameter $d_w$ \[[46](#ref-46)\] into account. The angle $\varphi$ is not the geometric angle of the compression (stress) cone, it's a curve-fitting parameter used solely to compute the correct joint stiffness \[[46](#ref-46) p.35\]. The equation to compute $\varphi$ is given by Equation [C.1](#eq-tanPhi):

<a id="eq-tanPhi"></a>

$$
\tan({\varphi}) = 0.362 + 0.032 \times \ln\left(\frac{\beta_L}{2}\right) + 0.153 \times \ln\left(y\right)
\tag{C.1}
$$

With

$$
\beta_L = \frac{l_k}{d_w}
\tag{C.2}
$$

and

$$
y = \frac{D_A'}{d_w}
\tag{C.3}
$$

The cone angle determines how fast the stress spreads. A small angle means that the stress stays near the bolt hole, so that little material carries the load and the members are more compliant. A large angle means that more material carries the load, which makes the members stiffer.

The substitutional outside diameter $D_A$ represents the effective width of the compressed material. The standard "converts" different geometries into a simple equivalent cylinder with diameter $D_A$ to enable the calculation.

The question is *"Does the geometry constrain the cone?"*

If yes, that is, if the cone would reach outside the part because the distance from the hole to the edge is too small, the entire part acts as a deformation body, and $D_A$ equals the smallest distance from the hole center to the geometry end, multiplied by 2.

If not (if the cone is allowed to extend freely without penetrating the geometry), the pressure is limited only by the angle of the pressure cone. The limiting diameter is then the diameter of the pressure cone at the interface between the clamped parts \[[46](#ref-46)\]. Since the angle depends on the diameter, the two are calculated together using equation [C.1](#eq-tanPhi) together with the following Equation [C.4](#eq-D-A):

<a id="eq-D-A"></a>

$$
D_A \approx d_w + w\times l_k \tan\varphi
\tag{C.4}
$$

For a through-bolted joint, $w$ is equal to one, and for a tapped-thread joint, $w$ is equal to two. By first using equation [C.4](#eq-D-A) with the maximum $\tan\varphi$ that it can have (1), and comparing it to the smallest distance from the bolt to the end of the geometry (the maximum cone width), we can determine which definition is valid \[[46](#ref-46)\].

A limiting diameter $D_{A, Gr}$ separates three cases, in the VDI 2230:

<a id="eq-D-AGR"></a>

$$
D_{A, Gr} = d_w + w\times l_k \tan\varphi
\tag{C.5}
$$

- If ($D_A \ge D_{A, Gr}$), then the cone can spread freely and the stress is distributed as "Pure cone". The clamped parts' compliance is calculated by Equation [C.6](#eq-delta-P1)

<a id="eq-delta-P1"></a>

$$
\delta_P = \frac{ 2 \ln\left( \frac{(d_w+d_h)(d_w + w l_k \tan\varphi-d_h)}{(d_w-d_h)(d_w + w l_k \tan\varphi+d_h)}\right)}{w E_p \pi d_h \tan\varphi}
\tag{C.6}
$$

- Else If ($d_w < D_A < D_{A, Gr}$), then the cone reaches the geometry boundary, and the stress is distributed as "Cone and sleeve". The compliance combines a cone portion and a cylindrical sleeve portion:

<a id="eq-delta-P2"></a>

$$
\begin{aligned}
\delta_P = \frac{1}{E_P \cdot \pi} & \Bigg[ \frac{2}{w \cdot d_h \cdot \tan\varphi} \cdot \ln \left(\frac{(d_w + d_h)(D_A - d_h)}{(d_w - d_h)(D_A + d_h)}\right) + \\
&      + \frac{4}{D_A^2 - d_h^2}\left(l_k - \frac{D_A - d_w}{w \cdot \tan\varphi}\right) \Bigg]
\end{aligned}
\tag{C.7}
$$

- Else If ($d_w \ge D_A$), then the bearing diameter exceeds the available joint diameter and only a cylindrical sleeve is used:

<a id="eq-delta-P3"></a>

$$
\delta_P = \frac{4l_k}{E_P \pi (D_A^2 - d_h^2)}
\tag{C.8}
$$

If the first condition is true, then Equation [C.6](#eq-delta-P1) is valid. The condition is visualized in Figure [C.1](#fig-Bolt-Diameters).

<a id="fig-Bolt-Diameters"></a>

![Figure C.1. Bolt Diameters](figures/original/bolt_diameters.png)

**Figure C.1.** Bolt Diameters.

The denominator of Equation [C.6](#eq-delta-P1) was printed with a minus sign in the original thesis. With the plus sign, the equation gives member stiffnesses of the size reported there.

The angle $\varphi$ is not always computed. According to the review *Examining the Effects on a Fatigue Life of Preloaded Bolts in Flange Joints: An Overview* by Okorn *et al.*, the angle $\varphi_D$ is approximately $30^\circ$ \[[37](#ref-37)\], which might be a valid approximation in some cases. A cone angle of $30^\circ$ is used in Section [4.3](#sec-FEmodel) to choose the bonded area. The original figure of the stress cone marked a $25^\circ$ slope read from a stress plot and has been removed.

The VDI 2230 standard treats bolted joints as systems of springs acting in series or in parallel. When a bolt is tightened, it stretches like a spring with stiffness $k_S$ (bolt stiffness), while the clamped components compress with their own stiffness $k_m$ (component stiffness). These two springs determine not only the preload, which then also affects the joint's response to external loads during service.

The bolt stiffness can be calculated using basic principles of strength of materials. To accurately compute the bolt stiffness, it is divided into sections with different properties \[[46](#ref-46)\].

<a id="fig-Bolt-Nut-Young-compl"></a>

![Figure C.2. Material Property sections of bolt with nut.](figures/original/bolt_sections.png)

**Figure C.2.** Material Property sections of bolt with nut.

The different compliancies (inverse of stiffness, $\tfrac{1}{k}$) are seen to the right of Figure [C.2](#fig-Bolt-Nut-Young-compl), and the Young's modulus sections of the bolts to the left, in accordance with the VDI 2230. The bolt has four distinct "sub-compliancies" that, together, form the actual compliance.

For each section $i$ of the bolt, Equation [C.10](#eq-delta-i) is computed and summed to the total compliance that is Equation [C.11](#eq-delta-sum).

<a id="eq-Ai"></a>

$$
A_i = \frac{\pi}{4}d_i^2
\tag{C.9}
$$

<a id="eq-delta-i"></a>

$$
\delta_i = \frac{L_i}{E_iA_i} = \frac{4 L_i}{\pi E_i d_i^2}
\tag{C.10}
$$

<a id="eq-delta-sum"></a>

$$
\delta_S = \sum_i \delta_i = \frac{4}{\pi}\sum_i\frac{L_i}{E_i d_i^2}
\tag{C.11}
$$

To get the bolt stiffness, this value is inverted:

<a id="eq-kS"></a>

$$
k_S = \delta_S^{-1} = \frac{\pi}{4 \sum_i\frac{L_i}{E_i d_i^2}}
\tag{C.12}
$$

<a id="app-QFactor"></a>

### C.2 Q-factor

The simplest Sandia method assumes that the stress field is distributed as a cylinder of diameter $D_A$. A factor $q_i$ is defined as the ratio between the hole diameter $d_h$ and the bolt diameter $d$, taking clearance into account (Figure [2.6](#fig-QFactorDimensions)). The factor $Q$ can be defined in different ways:

$$
q_i = \frac{d_{h, i}}{d}
\tag{C.13}
$$

The simplest definition of $Q$ is as the ratio between the cylinder diameter $D_A$ and the bolt diameter $d$.

$$
Q = \frac{D_A}{d}
\tag{C.14}
$$

The guideline also discusses the Bickford approach, which is another way of computing the area and therefore also $Q$. The expressions below are reproduced from the original thesis with corrected notation. They have not been checked against the source, and the resulting stiffness is not used in the models:

- If the bearing diameter $d_w$ is larger or equal to the joint diameter $D_A$, then

$$
Q = \frac{D_A}{d}
\tag{C.15}
$$

- If $D_A \le 3\cdot d_h$ and $l_k \le d_h$

$$
Q = \sqrt{ (d_h/d)^2 - 1 + [(D_A/d_h)^2 \cdot (1 + l_k/(10d_h))]^2 / 200 }
\tag{C.16}
$$

- If $D_A > 3\cdot d_h$ and $l_k \le d_h$

$$
Q = (1/d)\sqrt{ d_h^2 + (l_k/10)^2 \cdot 8 }
\tag{C.17}
$$

- else

$$
Q_{Bickford} = (1/d) \sqrt{ d_h^2 + (\min(l_k, d_h)/10)^2 \cdot 8 }
\tag{C.18}
$$

$$
Q = \max(Q_{Bickford}, d_h/d)
\tag{C.19}
$$

Just as for the VDI 2230 cone model, the clamped members are divided into layers, and their axial compliance is computed in the same way. The difference lies in how the effective area of each layer $A_i$ is calculated.

Under the assumption that the inner diameter is $q_id$ and the outer diameter is $Qd$, the layer area $A_i$ can be computed by Equation [C.20](#eq-Ai-sand)

<a id="eq-Ai-sand"></a>

$$
A_i = \frac{\pi}{4}\left[ (Qd)^2 - (q_id)^2 \right] = \frac{\pi \cdot d^2\cdot (Q^2-q_i^2)}{4}.
\tag{C.20}
$$

Using this definition of area, Equation [C.21](#eq-Sandia-Axial-clamped) can be derived from Equation [C.10](#eq-delta-i) that was used for the VDI 2230:

<a id="eq-Sandia-Axial-clamped"></a>

$$
k_m = \frac{\pi d^2}{4\sum\frac{L_i}{E_i(Q^2-q_i^2)}}
\tag{C.21}
$$

<a id="sec-Timoshenko"></a>

### C.3 Timoshenko beam theory shear stiffness

Neither the VDI 2230 nor the Sandia report handles shear stiffness. A theory that handles this is the Timoshenko beam theory, which uses the shear relation in Equation [C.22](#eq-TimoShear):

<a id="eq-TimoShear"></a>

$$
k_{shear} = G\frac{A_{shear}}{L_{e}},
\tag{C.22}
$$

where $G$ is the shear modulus, $A_{shear}$ is the effective shear area and $L_e$ is the effective bolt length in shear, here $l_k$. For a circular cross section, the effective shear correction factor $\kappa$ is defined as in Equation [C.23](#eq-kappa):

<a id="eq-kappa"></a>

$$
\kappa = \frac{6(1+\nu)}{7+6\nu}
\tag{C.23}
$$

where $\nu$ is Poisson's ratio and $A_{shear} = \kappa A_{d3}$ where $A_{d_3}$ is the minor thread area, defined by $A_{d3} = \tfrac{\pi}{4}d_3^2$. Assuming isotropic elasticity, the shear modulus can be computed by Equation [C.24](#eq-ShearModulus):

<a id="eq-ShearModulus"></a>

$$
G = \frac{E}{2(1+\nu)}.
\tag{C.24}
$$

Substituting and simplifying, the complete equation for $k_{shear}$ becomes:

$$
\begin{aligned}
k_{shear} &= \frac{E}{2(1+\nu)} \cdot \frac{6(1+\nu)}{7+6\nu} \cdot \frac{\pi}{4}d_3^2\cdot l_k^{-1} \\
&= \frac{3\thinspace E\thinspace \pi\thinspace d_3^2}{4\thinspace (7+6\nu)\thinspace l_k}
\end{aligned}
\tag{C.25}
$$

Hutchinson notes that this static formulation coincides with Timoshenko's value only for $\nu = 0$. The dynamic value $\kappa = 6(1+\nu)^2/(7+12\nu+4\nu^2)$ gives $\kappa = 0.925$ against $0.886$ here at $\nu = 0.30$, which is a 4% difference in the CBUSH shear stiffness \[[24](#ref-24)\].

<a id="sec-SaintVenant"></a>

### C.4 Saint-Venant torsion stiffness

As with shear stiffness, neither the VDI 2230 nor the Sandia report addresses it. Saint-Venant torsion gives the relation in Equation [C.26](#eq-VenantTosion):

<a id="eq-VenantTosion"></a>

$$
k_{torsion} = \frac{GJ}{l_k},
\tag{C.26}
$$

where $J$ is the polar second moment of area based on the mean thread diameter $d_s = \tfrac{d_2 + d_3}{2}$, defined as in Equation [C.27](#eq-2ndPolar):

<a id="eq-2ndPolar"></a>

$$
J = \frac{\pi}{32}d_s^4.
\tag{C.27}
$$

Substituting and simplifying, the complete equation for $k_{torsion}$ becomes:

$$
\begin{aligned}
k_{torsion} &= \frac{E}{2(1+\nu)} \cdot \frac{\pi}{32}d_s^4 \cdot l_k^{-1} \\
&= \frac{E\thinspace \pi\thinspace d_s^4}{64\thinspace (1+\nu)\thinspace l_k}
\end{aligned}
\tag{C.28}
$$

With $l_k = 18.52$ mm, the shear and torsion equations give 192 530 N/mm and $2.223\times 10^6$ N mm/rad. The values in Table [4.2](#tab-CBUSHstiffness) are about 2.5 % lower. They correspond to an effective length of about 19.0 mm. The reason is not documented. The difference has no practical effect on the results (Section [6.1](#sec-SolidBeam)).

<a id="app-T43A-figures"></a>

## Appendix D. T43A Excitation Results

The original thesis presented the T43A results as a separate set of figures. Here, all figures and tables in Chapter [5](#chp-results) include both profiles. Table [D.1](#tab-t43a) collects the T43A values.

<a id="tab-t43a"></a>

**Table D.1.** Results for T43A, $\mu = 0.2$, fine mesh.

| Model | P95 RMS transverse [MPa] | P95 RMS axial [MPa] | Max RMS transverse [MPa] | Max RMS axial [MPa] | Life ratio transverse | Life ratio axial |
|---| ---: | ---: | ---: | ---: | ---: | ---: |
| Solid | 0.43 | 8.76 | 0.78 | 17.27 | 1 | 1 |
| Beam | 0.47 | 8.98 | 0.93 | 18.22 | 0.74 | 0.93 |
| CBUSH | 0.47 | 8.98 | 0.90 | 18.20 | 0.73 | 0.93 |
| Bonded, 13.0 mm cone | 0.48 | 9.24 | 0.77 | 16.79 | 0.66 | 0.79 |
| Bonded, 14.9 mm cone | 0.41 | 8.69 | 0.78 | 16.96 | 1.23 | 1.04 |
| Bonded, 7.5 mm ring | 0.85 | 13.16 | 3.95 | 55.42 | 0.06 | 0.19 |

<a id="app-SN-curve"></a>

## Appendix E. SN-curve

The SN-curve is written for the stress amplitude $S_a$ in MPa:

<a id="eq-SNcurve"></a>

$$
N = C S_a^{-m}, \qquad C = 4.6435\cdot10^{13},\quad m = 4.0191
\tag{E.1}
$$

It is the curve fitted in the original thesis. At $10^6$ cycles it gives an amplitude of 81 MPa. With a mean stress $\sigma_m$, the allowable amplitude is multiplied by the Goodman factor $g_f = 1 - \sigma_m/\sigma_u$. Table [E.1](#tab-goodman) shows examples.

<a id="tab-goodman"></a>

**Table E.1.** Goodman factor for $\sigma_u = 1040$ MPa.

| Location | Mean stress [MPa] | $g_f$ | Amplitude at 10⁶ cycles [MPa] | Life relative to zero mean stress |
|---|---:|---:|---:|---:|
| Clamped members, P95 of the solid | 32 | 0.969 | 78 | 0.88 |
| Threaded part of the bolt, nominal | 658 | 0.367 | 30 | 1/56 |
| Fillet, capped at yield | 940 | 0.096 | 8 | about 1/12 000 |

The last row shows why the fillet life is uncertain. Close to the ultimate strength, the factor is so small that a moderate change of the assumed mean stress changes the life by orders of magnitude.

Four points should be kept in mind when the lives in this thesis are read:

1. The curve has not been verified for the plate material or the surface condition.

2. The plates were given the same curve and ultimate strength as the bolt.

3. No fatigue limit is used, so very low stresses also give damage.

4. The von Mises equivalent PSD has no sign, and its use with an SN-curve is an approximation.

<a id="app-changes"></a>

## Appendix F. Changes from the Original Thesis

This appendix lists the corrections. "Traced" means that the cause was found in the original model files, result files, or logs. "Text" means an error in the written thesis or its equations.

<a id="s-F-1"></a>

### F.1 Changes that affect the conclusions

<a id="tab-conclusionsChanged"></a>

**Table F.1.** Conclusions in the original thesis and in this revision.

| Original | Revised | Reason |
|---|---|---|
| The beam is the best simplified model for the clamped members | A bonded model with a head-side cone is at least as good and about nine times faster than the beam. The beam is still good | The original bonded model was tied only in a narrow ring |
| The bonded model overpredicts stress by a large margin | True only for the narrow ring | The bonded area decides, not the method |
| All simplified models are conservative in the clamped members | Not true. The 14.9 mm cone gave up to twice the solid's life, and most models are below real contact | The sign depends on the bonded area |
| Local bolt fatigue requires a 3D solid | True, but real contact during vibration is also needed | Frozen contact gives no stable peak |
| The mean stress leaves the clamped-member life essentially unchanged and shifts the bolt life by a factor of 56 | About 12 % shorter life at the P95 mean stress in the plates. The bolt fillet is not settled | Wrong result set was exported |
| NASA is narrowband and T43A is broadband | Both are broadband. T43A excites the first mode, NASA does not | The profiles start at different frequencies |
| The efficiency ratio lets the user tune accuracy against cost | The ratio can favor a wrong model and is not used | Dominated by cost, no sign |

<a id="s-F-2"></a>

### F.2 Errors in the original calculations

<a id="tab-traced"></a>

**Table F.2.** Errors traced in the original calculations.

| Finding | Effect | Status |
|---|---|---|
| The static stress export read the 50th mode shape instead of the preload | Mean stress practically zero for the cases with an export, and 658 MPa or zero as fallback for others | Traced |
| The bonded model was tied between 5.5 and 7.5 mm radius, without preload | Too high plate stress. For T43A axial, 97 % of the variance was below 20 Hz | Traced |
| The first mode of the bonded model was 12.5 Hz instead of about 19 Hz | Contributes to the high T43A stress | Seen in the files. The cause is not known. The ring alone gives 18.9 Hz |
| The models were evaluated in regions with different outer radius, 12.2-18.4 mm | Extreme values are not comparable | Traced |
| Two different solids were used: one with friction at the nut and one bonded there | The reference is not the same in all cases | Traced |
| Stresses and costs came from different solvers, with different meshes | Efficiency ratio and Pareto front mix two sets of models. The thesis described only one of the solvers | Traced |
| The mesh study covered T43A transverse only, and the bolt life did not converge | NASA and axial results were not verified | Traced |

<a id="s-F-3"></a>

### F.3 Errors in the text and equations

<a id="tab-textErrors"></a>

**Table F.3.** Corrected errors in the text and equations.

| Place in the original | Error | Correction |
|---|---|---|
| Section 2.1.1 | $d_2$ described as measured at the peaks. Figure 2.2 labeled the diameters incorrectly | Definitions corrected and figure redrawn |
| Equation 2.4 (DMP) | Sign of $d_h^2 - d_c^2$ reversed | $d_c^2 - d_h^2$. It reproduces the original value exactly |
| Section 2.1.6 | Timoshenko theory said to be intended for slender beams | It extends beam theory to shorter beams |
| Section 2.2.6 | Thread torque given as about 40 % of the tightening torque | About 50 %, since the part that creates the preload is also carried by the shank |
| Stress from displacement | $[B][D]\lbrace u\rbrace $ | $[D][B]\lbrace u\rbrace $ |
| Section 2.4.2, equivalent stress | Principal stresses taken as eigenvalues of the auto-PSD matrix. Correlation is lost, and nonzero loading can give zero stress | Removed, with a counterexample. It was not used in the calculations |
| Dirlik | Not stated that $S$ is a range while the SN-curve uses amplitude | Stated, and the damage integral uses $S/2$ |
| Equations 2.44-2.48 | Miner damage summed per PSD frequency line | Removed. It was not used in the calculations |
| SN exponent | $b$, $k$, and $m$ used for the same quantity | $m$ is the exponent and $b = -1/m$ the slope |
| Section 3.5 | The DMP method said to give $K_3$ | $K_3$ contains the bolt only |
| Equation 4.2 | Cross-spectra without real part | Real part added |
| Equation 4.5 | $K_3$ given as bolt and members in series | The value used is the bolt alone |
| Section 4.5 | "The Q factor is off by 180-200 %" | +81 % against DMP and +121 % against VDI |
| Table 4.3 | Stiffness unit N/mm | kN/mm |
| Section 4.3 | Rigid elements, element counts, and solver described for the model used for the costs | The stresses came from another model. Section rewritten |
| Table 5.3 and 5.4 | Captions for axial and transverse loading swapped | Tables replaced |
| Section 5.2 | $1.97\cdot10^6$ s called about 2 weeks | It is 23 days |
| Section 1.4 | Multi-axial estimate based on peak values from the bonded and CBUSH models | Redone with the solid's P95 |
| Section 1.4 | Lap joints said not to be represented | The joint is a single-bolt lap joint |
| Section 6.3 | Beam called both conservative and non-conservative locally for transverse loading | Comparison removed, see Section [5.1.2](#sec-boltRegions) |
| Appendix C, cone angle | Small angle said to give a stiff joint | A small angle gives a more compliant joint |
| Equation C.6 | Minus sign in the denominator | Plus sign |
| Appendix C.4 | Saint-Venant torsion introduced as Timoshenko theory | Corrected |
| Appendix E | Static von Mises stress as mean stress, but principal stress in Chapter 4 | Largest principal stress is used |
| Reference to the Siemens article | Access date later than the thesis | Date omitted |

<a id="s-F-4"></a>

### F.4 What was not changed or not verified

- The background, theory, and related work are kept from the original with the corrections above. The cited sources have not been read again for this revision.

- The Heywood and Bickford equations are reproduced without a check against the sources.

- The test frequencies from Kim *et al.* were taken from the original thesis and later checked against Table 4 of the article. Its 424 Hz mode is compared with a full model, since the half model cannot represent it (Section [4.6](#sec-validity)).

- The original variant with structural damping 0.04 has not been recomputed with the new reference model.

- The figures marked as original, and the illustrations in Chapters 1 and 2 and Appendix [C](#app-bolt-derivations) except Figure [2.2](#fig-Threads), are from the original thesis.

<a id="s-F-5"></a>

### F.5 Reproducing the results

The models, scripts, and result files are in the project folder. The definition of the reference model is in [REFERENSMODELL.md](../REFERENSMODELL.md), the study with real radii in [RADIER.md](../RADIER.md), the recommendation in [REKOMMENDATION.md](../REKOMMENDATION.md), the tracing of the original in [SPARNING.md](../SPARNING.md), the other plate thicknesses in [FLER_FORBAND.md](../FLER_FORBAND.md) and [FLER_FORBAND_MEDEL.md](../FLER_FORBAND_MEDEL.md), and the check of the fatigue calculation in [UTMATTNING.md](../UTMATTNING.md). These documents are in Swedish. The large solver files are kept locally and are not in the repository.

The figures in this report are made with:

```text
python rapport/figures.py referens rapport/figures
python rapport/diagrams.py rapport/figures
python rapport/solver_check.py referens rapport/figures
```

Each script also saves the figure with Swedish text as `name_sv.png`.

<a id="app-solver"></a>

## Appendix G. Contact Increments and Solver Version

This appendix was added on 1 January 2027. It started as a question of computing time: could the models run faster with another equation solver, or on a cloud service? CalculiX 2.24 with the PARDISO solver was compared with the installed 2.23 on the same computer, and the two versions gave slightly different contact stresses in the later load steps. That led to the checks below. The cloud service was tested last (Section [G.5](#s-G-5)). All values are simulated.

<a id="s-G-1"></a>

### G.1 The contact changes when a new step starts

In the null test, the preload is the first step. In the second step the bolt length is locked and nothing else changes, so the solution should stay the same. The model is the coarse reference solid (34 529 nodes).

<a id="tab-null"></a>

**Table G.1.** Change in a load step where nothing changes. The correct value is zero.

| Quantity | CalculiX 2.23 | CalculiX 2.24 |
|---|---:|---:|
| Contact pressure, largest | 207 MPa | 207 MPa |
| Contact pressure, median | 3.3 MPa | 0.35 MPa |
| Stress, largest | 7.9 MPa | 7.9 MPa |
| Contact elements, from 18 264 | 37 231 | 31 127 |

The mean contact pressure is 191 MPa, and 3 of 1 232 contact nodes change by more than 100 MPa. The change is local and happens once: a second empty step changes the stress by only 0.08 MPa. Removing the weak springs is not the cause, and SPOOLES and PARDISO gave the same contact solution in 2.24.

<a id="s-G-2"></a>

### G.2 Cause

CalculiX sets up the contact geometry once at the start of each increment, from the deformed shape at that moment. This was read in the source code of version 2.24. When the whole preload is one increment, it is solved with the contact geometry of the undeformed parts. The next step starts from the deformed parts, and the correction appears as a jump. Table [G.2](#tab-increments) tests this explanation.

<a id="tab-increments"></a>

**Table G.2.** Change in the null step for different versions of the coarse solid.

| Model | Pressure, largest | Pressure, RMS | Stress, largest |
|---|---:|---:|---:|
| Preload in 1 increment, 2.23 / 2.24 | 207 / 207 MPa | 17.0 / 16.7 MPa | 7.9 / 7.9 MPa |
| Preload in 5 increments, 2.23 / 2.24 | 81 / 81 MPa | 3.3 / 3.3 MPa | 2.1 / 2.1 MPa |
| Preload in 10 increments, 2.24 | 69 MPa | 3.1 MPa | 1.4 MPa |
| Meshes shifted 2 µm, 1 increment, 2.23 | 261 MPa | 22.3 MPa | 7.9 MPa |
| No friction, 1 increment, 2.23 | 191 MPa | 14.7 MPa | 26.0 MPa |

- More increments reduce the jump in both versions. It is therefore an increment error in the model and not a difference between the versions.

- Friction is not the cause, since the jump remains without it.

- The nodes of the parts lie exactly opposite each other. After a small slip the element edges cross and form narrow strips. This explains the larger number of contact elements and most of the difference in the median between the versions, but not the largest jump.

- The local contact pressure has not converged even with 10 increments.

<a id="fig-increments"></a>

![Figure G.1. (a) Largest stress change in a load step where no load changes, coarse reference solid. (b) Change in vibration stress when the preload is applied in 10 increments instead of 1, coarsest mesh with real radii. CalculiX 2.24.](figures/preload_increments.png)

**Figure G.1.** (a) Largest stress change in a load step where no load changes, coarse reference solid. (b) Change in vibration stress when the preload is applied in 10 increments instead of 1, coarsest mesh with real radii. CalculiX 2.24.

<a id="s-G-3"></a>

### G.3 Effect on the results

**Main measure.** The vibration stress with real contact is half the difference between the solutions with the load in each direction. Both solutions contain the same jump, so it cancels. With empty steps before the load, the P95 in the plates changed by at most 0.06 % in the coarse solid and 0.01 % in the transverse model (fine mesh). Stresses measured in one direction from the preload step do not cancel it, and changed by up to 3.3 %.

**Axial model with real radii.** The coarsest mesh (61 907 nodes) was solved again with 1 and 10 increments in the preload. The vibration load steps still had one increment each.

<a id="tab-r1"></a>

**Table G.3.** Axial model with real radii, CalculiX 2.24. Plate values are P95, the others are peak values at $3\sigma$.

| Quantity | 1 increment | 10 increments | Change |
|---|---:|---:|---:|
| Plates within 12.2 / 15 / 18 mm [MPa] | 19.11 / 22.17 / 24.51 | 19.11 / 22.16 / 24.50 | at most 0.04 % |
| Head fillet, vibration [MPa] | 31.4 | 31.3 | −0.1 % |
| Washer outer edge, vibration [MPa] | 43.1 | 43.1 | 0 % |
| Nut outer edge, vibration [MPa] | 73.6 | 74.7 | +1.6 % |
| Hole edge at the nut, vibration [MPa] | 39.3 | 38.9 | −1.2 % |
| **Washer inner edge, vibration [MPa]** | 36.4 | 31.7 | **−12.8 %** |
| Head fillet, preload [MPa] | 1381 | 1381 | 0 % |
| Washer inner edge, preload [MPa] | 718 | 773 | +7.7 % |
| Hole edge at the nut, preload [MPa] | 606 | 577 | −4.8 % |

The ratio between frozen and real contact stays at 0.72 / 0.78 / 0.89. This is for the coarsest mesh with radii in both contact states, so it differs from Table [5.6](#tab-contact), where the frozen solid has sharp edges. The conclusions about the plates and the fillet hold. The washer inner edge and the hole edge were already listed as not settled in Appendix [A](#app-MeshConvergence), and they remain so.

**Models with a single load step** have the same error without a visible jump. In the coarse solid, 10 increments gave the same closed contact faces, the same natural frequencies, and a P95 preload stress within 0.5 %. In the axial model, the same faces closed and the modal input file was identical.

<a id="s-G-4"></a>

### G.4 Natural frequencies and solver version

Six modal models were solved in both versions: three solids, the beam, the CBUSH, and a bonded model. With PARDISO in 2.24, the 20 frequencies agreed with 2.23 within 0.00005 %, with the same mode shapes.

CalculiX 2.24 with the SPOOLES solver and 8 threads was not reliable. The fine transverse solid was solved several times with the same input:

<a id="tab-spooles"></a>

**Table G.4.** Repeated modal runs of the same model, compared with CalculiX 2.23.

| Solver | Runs | Largest frequency error | Affected modes |
|---|---:|---:|---|
| 2.24, SPOOLES, 8 threads | 3 | **1.7 %**, 0.003 %, and 0 | 13-20, all above 6 kHz |
| 2.24, SPOOLES, 1 thread | 1 | 0 | none |
| 2.24, PARDISO, 8 threads | 3 | 0.00005 % | none |
| 2.23, SPOOLES, 8 threads | 3 | 0 | none |

The error came without a warning and varied between identical runs, which points to the threads. The results in this thesis come from 2.23, where it was not seen. The version check in the scripts requires at least 2.23 and does not stop 2.24 with SPOOLES.

The same modal model was also solved three times with 2.24 and PARDISO on Linux, in a separate build from the source code (Section [G.5](#s-G-5)). All 20 frequencies agreed with the runs on Windows within 0.00005 %.

**This agreement does not make 2.24 with PARDISO safe for natural frequencies.** The six models above are all held at one plate end. A later run on a full model of the joint without supports (171 555 nodes), made for the comparison with the test in Section [4.6](#sec-validity), gave wrong frequencies with 2.24 and PARDISO in the cloud build: the first elastic modes came out as 224, 376, and 532 Hz, where 2.23 with SPOOLES gave 120, 334, and 427 Hz. The run ended normally and gave no warning. A small free steel block with 120 elements reproduced the error. In those tests it needed both version 2.24 and the Intel MKL library 2026.1, which supplies PARDISO; either one with another partner gave correct values. The cause is not known. No result in this thesis comes from the failing combination: the full model in Table [4.3](#tab-compareEigen) was solved with 2.23. Free models should be solved with 2.23, or checked against it.

In the axial model with real radii, 2.23 and 2.24 differ by up to 0.9 % in the plate stress with real contact and 1.5 % in the fillet, which is more than the effect of the increments. The calculated fillet life then differs by 16 %. The preload step is identical in both versions. It is not known which version is closer to the correct answer in the later steps.

<a id="s-G-5"></a>

### G.5 Solver time

<a id="tab-pardiso"></a>

**Table G.5.** Wall-clock time in seconds, one run at a time, 8 threads unless stated.

| Model | 2.23 SPOOLES | 2.24 SPOOLES | 2.24 PARDISO |
|---|---:|---:|---:|
| Coarse solid, preload, one step | 182 | 175 | 59 |
| Fine transverse solid, contact, three steps | 2015 | 1805 | 436 |
| Fine transverse solid, modal | 125-147 | 128-134 | 70-71 |
| Axial model with real radii, contact, three steps | 2633 (4 threads) | not run | 377 |
| The same with 10 preload increments | not run | not run | 797 |

PARDISO was 3-5 times faster for the contact steps and about twice as fast for the modal step. The axial model is not a fair comparison, since 2.23 used 4 threads.

The same input files were then solved on the cloud service Modal, with 8 cores per model and CalculiX 2.24 built with PARDISO for Linux. SPOOLES was left out of that build.

<a id="tab-cloud"></a>

**Table G.6.** Wall-clock time in seconds with 2.24 and PARDISO, and the largest difference in the results between the two computers.

| Model | Own computer | Cloud | Largest difference |
|---|---:|---:|---|
| Coarse solid, preload, one step | 59 | 56 | below $10^{-5}$ in all fields |
| Fine transverse solid, contact, three steps | 436 | 403 | 0.001 MPa of 2 311 MPa |
| Fine transverse solid, modal, three runs | 70-71 | 86-99 | 0.00005 % in frequency |
| Axial model with real radii, contact, three steps | 377 | 409 | 0.012 MPa of 1 780 MPa |

A single model was not faster in the cloud. The gain is that several models can be solved at the same time: five models, three contact and two modal, were finished in 8 minutes including the file transfer. The cost was about 0.15 US dollars from the list price. Most times were measured once, and the cloud processor can vary between runs. These times are not used in the cost comparison in Table [5.13](#tab-WC-CPU).

The axial model was also solved in the cloud with version 2.23. The input had the same mesh but one difference in the later load steps, so the time is not compared here. The results differed from the same input on the own computer by at most one unit in the last printed digit. The scripts are described in [engineering-tools/modal](../../../engineering-tools/modal/README.md).

<a id="s-G-6"></a>

### G.6 What is known and not known

| Known | Not known |
|---|---|
| The jump comes from applying the preload in one increment | How many increments the local contact pressure needs |
| The plate measure holds in the three models that were checked | If it holds equally well on the finer axial meshes and in the later radius study, which were not solved again |
| The washer inner edge and the hole edge depend on the increments | Their correct values |
| 2.23 and 2.24 with PARDISO give the same natural frequencies in six supported models | Which version is closer in the later contact steps |
| 2.24 with PARDISO gives the same results on two computers, with separate builds for Windows and Linux | If the results agree with a physical test. Repeating a calculation does not show that |
| 2.24 with multi-threaded SPOOLES can give wrong frequencies without a warning | If 2.23 can do the same. It was not seen in three runs |
| 2.24 with PARDISO and MKL 2026.1 can give wrong frequencies for a model without supports, without a warning | Why, and whether static or contact steps are affected |

The full record, in Swedish, is in [CCX_NOLLTEST.md](../CCX_NOLLTEST.md), with the data in `referens/ccx_*.json`.
