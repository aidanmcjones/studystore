---
title: Separation Techniques for the MCAT: Which Method to Use and When
description: Compare extraction, distillation, recrystallization, filtration, chromatography, gel electrophoresis and centrifugation, and learn what each one separates by.
product: 5c-separations-spectroscopy
published: 2026-12-05
related: acid-base-extraction, histidine-pka-isoelectric-point-pi-calculation, how-to-read-ir-and-nmr-spectra
---

Every separation technique exploits one property that differs between the things you want to pull apart. Extraction uses solubility and charge, distillation uses boiling point, recrystallization uses solubility that changes with temperature, chromatography uses differing attraction to a stationary phase, electrophoresis uses charge and size in an electric field, and centrifugation uses mass and density. On the MCAT, the question is almost always "what property differs, and which method uses it?"

## Quick answer: match the property to the method

- Different solubility or charge in two immiscible liquids: **liquid-liquid extraction** (acid-base extraction if one compound can be ionized).
- Liquids with different boiling points: **distillation** (simple, fractional or vacuum).
- A solid contaminated with a small amount of impurity: **recrystallization**.
- A solid suspended in a liquid: **filtration**.
- A mixture of similar compounds, or a small sample to analyze: **chromatography**.
- Charged macromolecules (proteins, DNA) sorted by size, charge or pI: **gel electrophoresis**.
- Particles or organelles that differ in size or density: **centrifugation**.

## Comparison table

| Technique | Separates by | Use when |
|---|---|---|
| Liquid-liquid extraction | Solubility in two immiscible solvents; charge | A compound can be switched between neutral and ionic forms, or dissolves much better in one solvent |
| Simple distillation | Boiling point | Boiling points differ by roughly 25 &deg;C or more, or a liquid must be removed from a nonvolatile solid |
| Fractional distillation | Boiling point, with many vaporization-condensation cycles | Boiling points are closer together |
| Vacuum distillation | Boiling point at reduced pressure | The compound boils at a high temperature or decomposes when heated |
| Recrystallization | Solubility that rises with temperature | A solid needs purifying |
| Gravity filtration | Particle size (solid versus liquid) | An insoluble solid must be removed from a hot solution |
| Vacuum filtration | Particle size (solid versus liquid) | Crystals must be collected quickly and dried |
| TLC and column chromatography | Polarity (affinity for stationary versus mobile phase) | Compounds are similar, or progress must be monitored |
| Gas chromatography | Volatility and interaction with the column | The sample is volatile and does not decompose when heated |
| HPLC | Polarity, under high pressure | The sample is not volatile, or fine resolution is needed |
| Size-exclusion chromatography | Molecular size | Proteins must be sorted by size under gentle conditions |
| Ion-exchange chromatography | Net charge | Molecules differ in charge at a given pH |
| Affinity chromatography | Specific binding to a ligand | One protein must be pulled out of a complex mixture |
| SDS-PAGE | Mass (charge is masked) | Estimating a protein's molecular weight |
| Native PAGE | Charge, size and shape | The protein must stay folded |
| Isoelectric focusing | Isoelectric point (pI) | Proteins differ in pI |
| Centrifugation | Mass, size and density | Cells, organelles or large molecules must be sorted |

![Flow chart that starts from the property that differs and points to the separation technique that uses it](assets/notes/mcat-separation-techniques.png "Find the property that differs, then pick the method that uses it.")

## Extraction

Two liquids that do not mix, usually water and an organic solvent, sit in a separatory funnel. A neutral compound prefers the organic layer and an ion prefers the water layer. In **acid-base extraction**, a wash with acid or base converts one compound into its salt, which moves into the water. Dilute HCl pulls out amines, bicarbonate pulls out carboxylic acids, and sodium hydroxide pulls out phenols as well. The full logic, including which layer is on top, is in the note on [acid-base extraction](acid-base-extraction.html).

Several small extractions recover more of a solute than one large extraction with the same total volume of solvent.

## Distillation

Distillation heats a liquid mixture so that the more volatile component, the one with the lower boiling point, vaporizes first, then cools the vapor so that it condenses in a separate flask.

- **Simple distillation** works when the boiling points differ by roughly 25 &deg;C or more. It also works to remove a volatile solvent from a nonvolatile solute.
- **Fractional distillation** adds a fractionating column packed with material that gives the vapor many surfaces to condense and re-vaporize on. Each cycle enriches the vapor in the lower-boiling component, so liquids with closer boiling points can be separated. The thermometer reads the temperature of the vapor leaving the column, which stays near the boiling point of the component currently coming over.
- **Vacuum distillation** lowers the pressure above the liquid. A liquid boils when its vapor pressure equals the surrounding pressure, so less pressure means a lower boiling temperature. Use it for compounds that boil very high or that decompose before they reach their normal boiling point.

Distillation cannot always give a pure product. Some mixtures form an **azeotrope**, a composition that boils as if it were a single substance. Ethanol and water do this at about 95 percent ethanol, so distilling a dilute ethanol solution cannot give pure ethanol.

## Recrystallization

Recrystallization purifies a solid. Dissolve the impure solid in the minimum amount of hot solvent, let the solution cool slowly, and filter off the crystals that form. The compound is much more soluble in hot solvent than in cold, so it crystallizes on cooling. The impurities are present in small amounts, stay dissolved in the cold solvent, and are removed with the liquid (the mother liquor).

- A good solvent dissolves the solid when hot and barely dissolves it when cold.
- Slow cooling gives larger and purer crystals. Crashing the solution in ice immediately traps impurities.
- Too much solvent keeps the product in solution and lowers the yield.
- Purity is checked with a melting point. A pure compound melts sharply at a higher temperature, and an impure one melts over a wider range at a lower temperature.

## Filtration

- **Gravity filtration** passes a hot solution through fluted filter paper to remove insoluble impurities, such as dust or a drying agent. The solution is kept hot so that the desired compound does not crystallize in the paper. The product is in the filtrate.
- **Vacuum filtration** uses a Buchner funnel and suction to pull liquid through quickly. It is the standard way to collect crystals. The product is the solid on the paper.

## Chromatography

All chromatography has a **stationary phase** and a **mobile phase**. Compounds that stick more to the stationary phase move slowly, and compounds that prefer the mobile phase move quickly.

### TLC and column chromatography

On a normal-phase silica plate or column, the stationary phase is polar. Polar compounds bind strongly and move slowly. Nonpolar compounds move quickly and elute first.

The retention factor is R<sub>f</sub> = distance moved by the compound / distance moved by the solvent front. It is always between 0 and 1. A spot that travels 2.4 cm when the solvent front has traveled 6.0 cm has R<sub>f</sub> = 2.4 / 6.0 = 0.40. A more polar compound on the same plate would have a smaller R<sub>f</sub>. Making the solvent more polar raises the R<sub>f</sub> of every spot, because the solvent competes with the silica for the compounds.

### GC and HPLC

- **Gas chromatography** vaporizes the sample and carries it through a column with an inert gas. Compounds separate by volatility and by interaction with the column coating, and lower-boiling compounds generally come out first. The sample must be volatile and survive heating.
- **HPLC** forces a liquid mobile phase through a tightly packed column at high pressure, which gives sharp separation of compounds that are not volatile. In the common reversed-phase form, the stationary phase is nonpolar and the mobile phase is polar, so the most polar compounds elute first. This is the opposite of normal-phase silica.

### Chromatography for proteins

- **Size-exclusion (gel filtration)**: beads contain pores. Small molecules enter the pores and take a longer path, while large molecules are excluded and pass around the beads. **Large molecules elute first.**
- **Ion-exchange**: the beads carry fixed charges. A cation exchanger has negative groups and holds positively charged proteins, and an anion exchanger has positive groups and holds negatively charged proteins. Bound protein is released by raising the salt concentration or changing the pH. In ion exchange, the molecule that carries the opposite charge to the beads binds most tightly.
- **Affinity**: the beads carry a ligand that a single protein binds specifically, such as a substrate analog, an antibody, or a nickel-bound resin that holds a protein carrying a polyhistidine tag. Everything else washes through, and the target is released with free ligand (imidazole for the histidine tag).

## Gel electrophoresis

An electric field drives charged molecules through a gel. Nucleic acids and SDS-coated proteins carry negative charge, so they run toward the positive electrode (anode). Smaller molecules move through the gel pores more easily and travel farther.

- **SDS-PAGE**: the detergent SDS denatures the protein and coats it with negative charge in proportion to its length, so all proteins have a similar charge-to-mass ratio. Separation depends on mass alone, and the smallest proteins travel farthest. Disulfide bonds are usually reduced as well (with mercaptoethanol or DTT), which also splits subunits connected by them.
- **Native PAGE**: no SDS, so the protein stays folded and keeps its natural charge. Separation depends on charge, size and shape, and the protein can retain activity.
- **Isoelectric focusing (IEF)**: proteins move through a pH gradient until they reach the pH equal to their pI. There the net charge is zero, so they stop. Separation is by pI alone. See the note on the [isoelectric point](histidine-pka-isoelectric-point-pi-calculation.html) for how pI is calculated.
- **Two-dimensional electrophoresis** runs IEF in one direction and SDS-PAGE in the perpendicular direction, so proteins are sorted by pI and then by mass.

## Centrifugation

Spinning a sample at high speed makes denser or larger particles sediment faster. The solid that collects at the bottom is the **pellet** and the liquid above it is the **supernatant**.

- **Differential centrifugation** spins a cell homogenate at increasing speeds. The heaviest components pellet first, such as nuclei and unbroken cells, then mitochondria, then smaller membrane fragments, and the smallest pieces need the highest speeds.
- **Density-gradient centrifugation** spins a sample through a solution whose density increases toward the bottom. Each component moves until it reaches the layer matching its own density. This was the method used to separate DNA carrying different nitrogen isotopes.

## Worked example: choose the method

A student has a cell lysate and wants one enzyme with a polyhistidine tag, then wants to check its molecular weight.

1. Spin the lysate to pellet cell debris and keep the supernatant (centrifugation).
2. Pass the supernatant over a nickel resin. The tagged enzyme binds and other proteins wash through (affinity chromatography). Elute with imidazole.
3. Run the eluate on an SDS-PAGE gel next to proteins of known mass. A single band at the expected position suggests a pure protein of the expected size.

Now a second mixture: benzoic acid and naphthalene dissolved in ether. Their boiling points are not the useful property, because the benzoic acid is a solid and ether is the solvent. The difference that matters is that benzoic acid can be ionized, so extract it into sodium bicarbonate.

## Common traps

- Choosing simple distillation for liquids with close boiling points. Use fractional distillation.
- Forgetting that vacuum distillation lowers the boiling temperature by lowering the pressure.
- Saying the product is in the filtrate in vacuum filtration of crystals. The crystals stay on the paper.
- Mixing up the order of elution. In normal-phase silica, nonpolar compounds elute first. In reversed-phase HPLC, polar compounds elute first. In size exclusion, large molecules elute first.
- Treating SDS-PAGE as a charge separation. SDS masks charge, so it sorts by mass.
- Running protein gels toward the wrong electrode. SDS-coated proteins and DNA both move toward the positive electrode.
- Thinking an IEF band keeps moving. The protein stops at its pI.

For more practice on these methods, try the free [extraction, distillation, chromatography and melting point practice set](../practice/5c-extraction-distillation-chromatography-melting-point.html). The [5C Separations, Purification and Spectroscopy pack](../products/5c-separations-spectroscopy.html) adds flashcards and more practice across the whole category, and you can try a [free sampler](/#sampler) first.

## One-minute recap

- Pick the property that differs, then pick the method that uses it.
- Extraction: solubility and charge. Distillation: boiling point (fractional for close values, vacuum for heat-sensitive compounds).
- Recrystallization: hot-versus-cold solubility, checked by melting point.
- Chromatography: polarity, size, charge or specific binding, depending on the type.
- SDS-PAGE sorts by mass, native PAGE by charge and shape, IEF by pI.
- Centrifugation sorts by mass and density, heaviest first.

:::quiz
Q: Two liquids boil at 78 &deg;C and 84 &deg;C. Which distillation method is best?
A: Fractional distillation. The boiling points are only a few degrees apart, so the repeated vaporization and condensation in the column is needed.
Q: Why does lowering the pressure allow a compound that decomposes near its boiling point to be distilled?
A: A liquid boils when its vapor pressure equals the surrounding pressure, so at lower pressure it boils at a lower temperature, below the point where it decomposes.
Q: On a silica TLC plate, a compound travels 3.0 cm while the solvent front travels 7.5 cm. What is its Rf, and would a more polar compound have a larger or smaller Rf?
A: Rf = 3.0 / 7.5 = 0.40. A more polar compound binds the polar silica more strongly, so its Rf is smaller.
Q: In SDS-PAGE, which proteins travel farthest toward the positive electrode?
A: The smallest ones. SDS gives all proteins a similar charge-to-mass ratio, so they separate by mass, and small proteins move through the gel pores most easily.
Q: A mixture of proteins is run on a size-exclusion column. Which elutes first?
A: The largest protein. It is excluded from the bead pores and takes the shortest path, while smaller proteins enter the pores and elute later.
:::
