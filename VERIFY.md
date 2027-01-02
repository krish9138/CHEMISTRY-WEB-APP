# Verification & Fact-Check Log (`VERIFY.md`)

Per Rule A2.7, any apparent discrepancy in PART B is NOT silently altered in the app content; instead it is recorded here for verification against official GCOEA SH1222 syllabus notes and textbooks:

1. **Q1 — Boiling equation of Magnesium Bicarbonate (`Mg(HCO3)2`):**
   - **PART B text states:** `Mg(HCO3)2 → MgCO3↓ + H2O + CO2↑`.
   - **Note to verify:** Many engineering chemistry textbooks (e.g., S.S. Dara, Jain & Jain) write `Mg(HCO3)2 → Mg(OH)2↓ + 2CO2↑` on prolonged boiling because `MgCO3` hydrolyses into less soluble `Mg(OH)2`. Kept PART B's `MgCO3↓` equation verbatim; verify which equation your university examiner marks prefer.
2. **Q1 — Soap Scum Equation Ionic Form:**
   - **PART B text states:** `2C17H35COONa + Ca2+ → (C17H35COO)2Ca↓ + 2Na+`. Preserved verbatim.
3. **Q4 — Lime-Soda Numericals Arithmetic & Session Labels:**
   - Problem 1 (`V = 10,000 L`): Lime = `370 g`, Soda = `530 g` — arithmetic verified.
   - Problem 2 (`V = 20,000 L`, 84% lime, 92% soda): Lime = `1.762 kg`, Soda = `1.728 kg` — arithmetic verified.
   - Problem 3 (`V = 1,000,000 L`, 90% lime, 98% soda): Lime = `295.12 kg`, Soda = `32.46 kg` — arithmetic verified (`CaCO3 eq. = 358.93` for lime and `30.01` for soda).
   - Note: Prior session labels (`Winter 2023/2024/2025`) were removed per PART B; check official GCOEA papers if citing years.
4. **Q22 — Viscosity Index Formula Temperatures (`100 °F` and `210 °F`):**
   - PART B uses the classic ASTM D567 empirical reference temperatures `100 °F` and `210 °F` (`VI = (L - U) × 100 / (L - H)`). Modern ASTM D2270 uses `40 °C` and `100 °C`; preserved PART B verbatim.
5. **Q23 — `PRODUCTIVELY` Mnemonic (`E-factor`):**
   - PART B expands `E` as `E-factor (maximise feed in product)` (noting in standard green chemistry E-factor = kg waste / kg product, so minimizing E-factor maximizes feed in product). Preserved PART B verbatim.
6. **Original Single-File Backup Note:**
   - `chemistry_app.html` was not present in the workspace folder; prior `index.html` and `data/unit1.js`–`unit5.js` are backed up inside `original/`.

---

## Mechanical Measurements (ME1308) Verification Log

Per ME1308 rules and Case Study Section 4, doubtful or convention-sensitive points are preserved verbatim in `data/me/` and logged here for textbook cross-check:

7. **QB1-Q1 — Active vs. Passive Instrument Convention:**
   - **Content states:** Active = self-generating (e.g., thermocouple, Bourdon gauge); Passive = externally powered (e.g., strain gauge, capacitance probe).
   - **Note to verify:** Some textbooks (e.g., Alan S. Morris) use the opposite convention for active vs. passive instruments. Both the convention choice and textbook note are explicitly preserved inside QB1-Q1.
8. **QB1-Q8, QB1-Q10, QB1-Q12, QB2-Q1, QB3-Q1, QB3-Q5, QB3-Q6, QB3-Q9, QB3-Q18, QB3-Q19 — Instrument Ranges:**
   - Ranges quoted across QB-1, QB-2, and QB-3 (e.g., McLeod `10^-6` to a few torr, Knudsen `10^-6` to `10^-2` torr, Ionization `10^-8` to `10^-3` torr, Proving ring `2 kN` to `2000 kN`, Pneumatic load cell up to `25–30 kN`, Thermocouple `-200 to 1600 °C+`, RTD `-200 to 850 °C`, Optical pyrometer `700 to 3000 °C+`, Centrifugal tachometer up to `40,000 rpm`, Revolution counter `< 2000–3000 rpm`) vary by source, fluid/gas, and mechanical geometry; preserved verbatim.
9. **QB1-Q10 & QB1-Q12 — McLeod, Knudsen & Ionization Gauges:**
   - Actual lower/upper pressure limits depend on bulb-to-capillary volume ratio (`V / a`), mean free path relative to vane-plate gap, and collector/filament geometry.
10. **QB2-Q1 — Proving Ring Thin-Ring Formula vs. Real Ring Calibration:**
    - Theoretical thin-ring deflection formulas `δ = (π/4 − 2/π)·F·R³/(E·I) ≈ 0.149 F·R³/(E·I)` and `δ = (π/2 − 4/π)·F·D³/(16EI)` hold strictly for thin circular rings (`R >> t`); real thick/forged alloy steel proving rings use an experimentally determined calibration constant `K` (`F = K·δ`) and temperature modulus correction factor.
11. **QB1-Q7 — Strain Gauge Sensitivity Equation (`K = 1 + 2ν + (dρ/ρ)/ε`):**
    - Uses cylindrical Poisson contraction `dA/A = 2 dD/D = -2ν dL/L`; semiconductor gauges derive high `K` (~100+) predominantly from the piezoresistive `(dρ/ρ)/ε` term.
12. **QB3-Q12 — Displacer Density Note:**
    - Displacer force `F = W − ρ·g·A·L` directly tracks liquid density `ρ` and submerged length `L`; load cells measure total tank mass directly without liquid contact, so density only enters when converting mass to level `h = m / (ρ·A)`.


---

## Prompt v3 Trick Column Cross-Check Log

Per Prompt v3 B1, every trick card hook and equation was cross-checked against the full answer and logged here without altering any existing answer file:

13. **C23 (`PRODUCTIVELY` — E-factor wording):**
    - Prompt v3 expands `E` as `E-factor: maximise feed in product`. Standard green-chemistry definition is `E-factor = kg waste / kg product` (so **minimizing** E-factor maximizes feed incorporated into product). Both clarified in `data/tricks.js` card `23`.
14. **C17 (`MVAF; CHNSO` — Combustion tube train order):**
    - Confirmed order is `Coal boat (O₂) → anhydrous CaCl₂ U-tube (absorbs H₂O) → KOH bulbs (absorbs CO₂)` so moisture is removed before CO₂ is weighed.
15. **M2.3 (`SG Load Cell` — Equivalent sensitivity expressions):**
    - Prompt v3 writes `dVo = 2(1 + ν)(dR/R)(Vs/4)` while `QB2-Q3` writes `(1 + ν)KεVs/2`. Since `dR/R = Kε`, both expressions are algebraically identical (`2/4 = 1/2`).
16. **M3.22 (`Stroboscope` — Multi-image harmonic notation):**
    - Prompt v3 writes `n = f₁ f_m (m − 1) / (f₁ − f_m)` where `f_m` equals `f₂` in `QB3-Q22` (the lower flash frequency producing a single stationary mark at the `m`-th step).
