---
title: Ideal Gas Law and the Simple Gas Laws for the MCAT
description: PV = nRT with Boyle's, Charles's, Gay-Lussac's and Avogadro's laws, STP values, Dalton's law of partial pressures, and the assumptions behind ideal behavior.
product: 4b-fluids-gases
published: 2026-11-04
related: bernoulli-equation-continuity-venturi, colligative-properties-freezing-point-depression, le-chateliers-principle-equilibrium-shifts-mcat, buoyancy-archimedes-principle-floating-sinking
seo_title: Ideal Gas Law MCAT: PV = nRT and Boyle, Charles, Avogadro
seo_description: The ideal gas law and simple gas laws for the MCAT: Boyle, Charles, Gay-Lussac, Avogadro, Dalton's partial pressures, STP and ideal assumptions, with a quiz.
---

The **ideal gas law** is **PV = nRT**, where P is pressure, V is volume, n is moles, T is absolute temperature in kelvin, and R is the gas constant. Every simple gas law is this equation with some variables held constant.

## The simple gas laws

| Law | Held constant | Relationship |
|---|---|---|
| Boyle's | n, T | P and V are inversely proportional: P1V1 = P2V2 |
| Charles's | n, P | V and T are directly proportional: V1/T1 = V2/T2 |
| Gay-Lussac's | n, V | P and T are directly proportional: P1/T1 = P2/T2 |
| Avogadro's | P, T | V and n are directly proportional: V1/n1 = V2/n2 |
| Combined | n | P1V1/T1 = P2V2/T2 |

Always convert temperature to kelvin (K = degrees C + 273). Using Celsius is the most common error.

## Useful values

- R = 0.0821 L atm / (mol K) or 8.314 J / (mol K).
- At **standard temperature and pressure** (0 degrees C, 1 atm), one mole of an ideal gas occupies about 22.4 L.
- 1 atm = 760 mmHg = 760 torr, about 101.3 kPa.

## Dalton's law of partial pressures

In a mixture, each gas contributes as if it were alone, and the total pressure is the sum of the partial pressures. The partial pressure of gas A is its mole fraction times the total pressure: P_A = X_A x P_total. This is how alveolar oxygen and nitrogen pressures are worked out in respiratory questions.

## Ideal gas assumptions

PV = nRT is exact only for a gas that meets the assumptions of **kinetic molecular theory**. The MCAT expects you to know all five:

1. **Particles have negligible volume.** The molecules take up essentially none of the container's volume.
2. **No intermolecular forces.** Particles neither attract nor repel each other between collisions.
3. **Collisions are perfectly elastic.** Total kinetic energy is conserved when particles hit each other or the walls.
4. **Particles move constantly and randomly in straight lines.** Pressure comes from their collisions with the container walls.
5. **Average kinetic energy depends only on absolute temperature.** It is (3/2)k<sub>B</sub>T per molecule, or (3/2)RT per mole, and is the same for every gas at the same temperature.

## When the assumptions fail: real gases

Real gases deviate most at **high pressure** and **low temperature**, because those are the conditions that break assumptions 1 and 2.

- **High pressure breaks assumption 1.** The particles are crowded, so their own volume is a real fraction of the container. The actual volume is larger than PV = nRT predicts.
- **Low temperature breaks assumption 2.** Slow particles feel each other's attractions, which pull them inward so they hit the walls with less force. The measured pressure is lower than PV = nRT predicts, and near the boiling point the gas condenses.
- **Most ideal:** high temperature and low pressure, with small nonpolar gases such as He and H<sub>2</sub>. Large or polar gases such as NH<sub>3</sub> and water vapor deviate more.
- **Van der Waals equation:** (P + an<sup>2</sup>/V<sup>2</sup>)(V &minus; nb) = nRT. The *a* term corrects for attractions and the *b* term for particle volume. Know what each term fixes; you will not need to compute with it.

## Molecular speed and Graham's law

Because average kinetic energy is set by temperature alone, lighter molecules move faster at the same temperature. Graham's law says the rate of effusion is inversely proportional to the square root of molar mass.

## Common traps

- **Using Celsius.** Convert to kelvin first.
- **Forgetting that doubling the temperature in kelvin, not Celsius, doubles the volume.**
- **Thinking heavier gases have more kinetic energy at the same temperature.** They are slower, not more energetic.

## One-minute recap

- PV = nRT; hold variables constant to get each law.
- Boyle inverse P-V; Charles and Gay-Lussac direct with T in kelvin.
- Total pressure is the sum of partial pressures.
- Ideal gases have negligible particle volume, no attractions and elastic collisions.
- Real gases deviate at high pressure (volume matters) and low temperature (attractions matter).

:::quiz
Q: What is the relationship between pressure and volume at constant temperature and moles?
A: They are inversely proportional (Boyle's law).
Q: What unit must temperature be in for gas law calculations?
A: Kelvin.
Q: What is the volume of one mole of ideal gas at STP?
A: About 22.4 L.
Q: How is the partial pressure of a gas in a mixture found?
A: Mole fraction times total pressure (Dalton's law).
Q: Which ideal gas assumption fails at high pressure, and which fails at low temperature?
A: Negligible particle volume fails at high pressure; no intermolecular attractions fails at low temperature.
:::
