# ME1308 Mechanical Measurements — Implementation Progress (`PROGRESS_ME.md`)

- Baseline project snapshot backed up cleanly to `backup/sh1222-baseline/` before adding ME1308.
- Chemistry files (`data/q01.js`–`q27.js`) and Chemistry `localStorage` keys (`sh1222_*`) remain untouched.

## Architecture & UI Checklist
- [x] Top subject switcher: `Engineering Chemistry | Mechanical Measurements (ME1308)` (saved in `portal_subject`)
- [x] Separate store `window.ME_QUESTIONS` (`data/me/qb1-01.js` .. `qb3-22.js`) & `me1308_*` `localStorage` keys
- [x] ME tabs: `All (44)` | `QB-1 (12)` | `QB-2 (10)` | `QB-3 (22)` + Saved / Due
- [x] Teal `#0F766E` + Amber accents (`me-` CSS prefix), WCAG contrast in Light / Dark / Sepia
- [x] Collapsible sidebar + Question-Number Grid + Search over number, title, formulas, keywords & full text
- [x] Quick Revision (Tricks Only) toggle + Recall mode + Diagram Zoom & Label toggle + Print scopes + Arrow keys + 375px mobile responsive

## QB-1: Measurement System, Characteristics & Pressure (12 Questions)
- [x] `QB1-Q1` — Significance of measurement and classification of instruments (`data/me/qb1-01.js`)
- [x] `QB1-Q2` — Generalized measurement system (`data/me/qb1-02.js`)
- [x] `QB1-Q3` — Types of inputs; interfering and modifying inputs (`data/me/qb1-03.js`)
- [x] `QB1-Q4` — Methods to minimise interfering and modifying inputs (`data/me/qb1-04.js`)
- [x] `QB1-Q5` — Static characteristics (`data/me/qb1-05.js`)
- [x] `QB1-Q6` — Dynamic characteristics (`data/me/qb1-06.js`)
- [x] `QB1-Q7` — Strain gauge and gauge factor (`data/me/qb1-07.js`)
- [x] `QB1-Q8` — Pressure measurement methods and Bourdon gauge (`data/me/qb1-08.js`)
- [x] `QB1-Q9` — Strain gauge pressure cell (`data/me/qb1-09.js`)
- [x] `QB1-Q10` — McLeod gauge (`data/me/qb1-10.js`)
- [x] `QB1-Q11` — Bridgman gauge (`data/me/qb1-11.js`)
- [x] `QB1-Q12` — Knudsen and ionization gauges (`data/me/qb1-12.js`)

## QB-2: Force, Torque & Flow (10 Questions)
- [x] `QB2-Q1` — Proving ring (`data/me/qb2-01.js`)
- [x] `QB2-Q2` — Load cell and hydraulic load cell (`data/me/qb2-02.js`)
- [x] `QB2-Q3` — Strain gauge load cell (`data/me/qb2-03.js`)
- [x] `QB2-Q4` — Strain gauge torsion meter (`data/me/qb2-04.js`)
- [x] `QB2-Q5` — Pneumatic load cell (`data/me/qb2-05.js`)
- [x] `QB2-Q6` — Orifice meter (`data/me/qb2-06.js`)
- [x] `QB2-Q7` — Pitot tube (`data/me/qb2-07.js`)
- [x] `QB2-Q8` — Rotameter (`data/me/qb2-08.js`)
- [x] `QB2-Q9` — Electromagnetic flow meter (`data/me/qb2-09.js`)
- [x] `QB2-Q10` — Turbine flow meter (`data/me/qb2-10.js`)

## QB-3: Temperature, Level & Speed (22 Questions)
- [x] `QB3-Q1` — Temperature instruments: classification and applications (`data/me/qb3-01.js`)
- [x] `QB3-Q2` — Calibration of a liquid-in-glass thermometer (`data/me/qb3-02.js`)
- [x] `QB3-Q3` — Bimetallic strip thermometer (`data/me/qb3-03.js`)
- [x] `QB3-Q4` — Pressure thermometers (`data/me/qb3-04.js`)
- [x] `QB3-Q5` — Thermocouple: Seebeck effect, series and parallel (`data/me/qb3-05.js`)
- [x] `QB3-Q6` — Thermocouple versus RTD (`data/me/qb3-06.js`)
- [x] `QB3-Q7` — RTD (`data/me/qb3-07.js`)
- [x] `QB3-Q8` — Thermistors, NTC and PTC (`data/me/qb3-08.js`)
- [x] `QB3-Q9` — Disappearing-filament optical pyrometer (`data/me/qb3-09.js`)
- [x] `QB3-Q10` — Liquid level measurement: classification and applications (`data/me/qb3-10.js`)
- [x] `QB3-Q11` — Single-float level instrument (`data/me/qb3-11.js`)
- [x] `QB3-Q12` — Displacer and load cell level systems (`data/me/qb3-12.js`)
- [x] `QB3-Q13` — Hydrostatic level measurement (`data/me/qb3-13.js`)
- [x] `QB3-Q14` — Bubbler (air-purge) system (`data/me/qb3-14.js`)
- [x] `QB3-Q15` — Capacitance level measurement (`data/me/qb3-15.js`)
- [x] `QB3-Q16` — Resistance (stepped probe) level measurement (`data/me/qb3-16.js`)
- [x] `QB3-Q17` — Speed measurement: classification and applications (`data/me/qb3-17.js`)
- [x] `QB3-Q18` — Centrifugal tachometer (`data/me/qb3-18.js`)
- [x] `QB3-Q19` — Revolution counter (`data/me/qb3-19.js`)
- [x] `QB3-Q20` — Drag-cup (eddy current) tachometer (`data/me/qb3-20.js`)
- [x] `QB3-Q21` — Mechanical versus electrical tachometers (`data/me/qb3-21.js`)
- [x] `QB3-Q22` — Stroboscope (`data/me/qb3-22.js`)
