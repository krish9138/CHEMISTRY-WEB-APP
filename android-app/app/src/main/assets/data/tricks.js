/* SH1222 Engineering Chemistry & ME1308 Mechanical Measurements
 * Master Trick Cards Database (Prompt v3 Part D) — 71 Cards
 * Keyed by exact question ID: 1..27 (Chem) and 'QB1-Q1'..'QB3-Q22' (ME).
 */
window.TRICKS = {};

Object.assign(window.TRICKS, {
  /* ==================== ENGINEERING CHEMISTRY (C1–C27) ==================== */
  1: {
    id: 1, subject: 'chem', code: 'Q1', refCode: 'C1',
    title: 'Hardness of Water & Lime-Soda Process',
    hook: 'SOAP-LM',
    unpack: [
      'S — Soap-consuming capacity of water (units: ppm, mg/L, °Cl, °Fr)',
      'O — Origin: Ca²⁺ & Mg²⁺ salts (Temporary bicarbonates boil out; Permanent Cl⁻/SO₄²⁻ stay)',
      'A — Add Lime Ca(OH)₂ + Soda Na₂CO₃ to precipitate CaCO₃↓ & Mg(OH)₂↓',
      'P — Plant: Cold (25–30 °C, 50–60 ppm) vs Hot (80–150 °C, 15–30 ppm, no coagulant)',
      'L — Lime removes temp Ca, 2×temp Mg, perm Mg, acids & dissolved gases (CO₂, H₂S)',
      'M — Merits (economical, removes Fe/Mn/acids) & Limits (sludge, cannot reach 0 ppm)'
    ],
    equations: 'Ca(HCO<sub>3</sub>)<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O<br>CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>SO<sub>4</sub><br><small>Residual: Cold 50–60 ppm &bull; Hot 15–30 ppm</small>',
    symbols: ['Ca(OH)<sub>2</sub> = Slaked lime (L)', 'Na<sub>2</sub>CO<sub>3</sub> = Soda ash (S)', '1 ppm = 1 mg/L = 0.1 °Fr = 0.07 °Cl'],
    story: 'Imagine dropping soap in hard water — no lather! So you run it through a hot tea-boiler, a funnel that drops out heavy mud (sludge), and a three-layer beach sand filter until it pours crystal soft.',
    drawSteps: ['1. Reaction Tank with 3 inlets (water, chemicals, steam)', '2. Conical Settler with falling sludge arrow', '3. Sand Filter with 3 layers (fine, coarse, gravel)', '4. Add flow arrows and outlet labels'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Hot Lime-Soda sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="20" y="42" width="76" height="82" rx="4"/>
        <path d="M34 18 V42 M58 18 V42 M82 18 V42"/>
        <path d="M30 34 l4 8 l4-8 M54 34 l4 8 l4-8 M78 34 l4 8 l4-8" stroke-width="1.4"/>
        <text x="58" y="88" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">TANK</text>
        <text x="58" y="13" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">H₂O | L+S | Steam</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M96 68 H134"/>
        <polygon points="134,42 222,42 222,96 178,136 134,96"/>
        <path d="M178 136 V152" stroke-width="2"/>
        <path d="M173 144 l5 7 l5-7" stroke-width="1.4"/>
        <text x="178" y="80" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">CONE</text>
        <text x="178" y="159" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Sludge ↓</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M222 68 H258"/>
        <rect x="258" y="42" width="76" height="86" rx="3"/>
        <line x1="258" y1="72" x2="334" y2="72" stroke-dasharray="4 3" stroke-width="1.5"/>
        <line x1="258" y1="100" x2="334" y2="100" stroke-dasharray="2 3" stroke-width="1.5"/>
        <text x="296" y="61" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Fine Sand</text>
        <text x="296" y="90" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Coarse</text>
        <text x="296" y="118" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Gravel</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M334 114 H354"/>
        <text x="296" y="146" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Soft Water Out →</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4-letter word for cleaning + 2 chemical letters', keyPoint: 'Why does Hot Lime-Soda need NO coagulant?', equationBlank: 'CaSO₄ + ____ → CaCO₃↓ + Na₂SO₄', labelCount: 3 }
  },

  2: {
    id: 2, subject: 'chem', code: 'Q2', refCode: 'C2',
    title: 'Zeolite (Permutit) Water Softening Process',
    hook: 'SWAP-BACK',
    unpack: [
      'S — Sodium alumino-silicate (Na₂O·Al₂O₃·xSiO₂·yH₂O = Na₂Ze)',
      'W — Water percolates down through the porous zeolite bed',
      'A — All Ca²⁺ and Mg²⁺ ions are swapped for Na⁺ ions',
      'P — Pros: compact, zero sludge, auto-adjusting, down to ~10 ppm',
      'BACK — Recharge exhausted CaZe/MgZe using 10% Brine (NaCl) solution',
      'Limits T-A-H — Avoid Turbid (clogs pores), Acidic (dissolves bed), Hot water'
    ],
    equations: 'Na<sub>2</sub>Ze + Ca<sup>2+</sup> &rarr; CaZe + 2Na<sup>+</sup><br>CaZe + 2NaCl (10% brine) &rarr; Na<sub>2</sub>Ze + CaCl<sub>2</sub>',
    symbols: ['Na₂Ze = Active sodium zeolite', 'CaZe / MgZe = Exhausted zeolite', 'T-A-H = Turbid, Acidic, Hot'],
    story: 'Picture a ticket-exchange booth packed with Na⁺ coins. Hard Ca²⁺ walks in and trades places for two Na⁺ coins. At night you pour salty brine backwards to SWAP them BACK and reset the booth!',
    drawSteps: ['1. Outer cylindrical capsule & support plate', '2. Two bed layers: Zeolite over Gravel', '3. Side Brine (10% NaCl) tank on legs', '4. Hard water in top, soft out side, drain below'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Zeolite Softener sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="145" y="28" width="120" height="106" rx="18"/>
        <line x1="145" y1="108" x2="265" y2="108" stroke-dasharray="5 3" stroke-width="1.5"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.6">
        <line x1="145" y1="84" x2="265" y2="84"/>
        <text x="205" y="64" font-size="10.5" text-anchor="middle" fill="currentColor" stroke="none">Zeolite Bed (Na₂Ze)</text>
        <text x="205" y="100" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none">Gravel Layer</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="28" y="42" width="76" height="54" rx="4"/>
        <path d="M36 96 V120 M96 96 V120 M104 68 H145"/>
        <text x="66" y="66" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">10% NaCl</text>
        <text x="66" y="80" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Brine Tank</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M205 10 V28 M265 118 H320 M205 134 V150"/>
        <text x="205" y="8" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Hard Water In ↓</text>
        <text x="315" y="110" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Soft Water →</text>
        <text x="205" y="160" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Waste Drain</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Trade ions + reverse with brine', keyPoint: 'Name the 3 waters zeolite cannot treat (T-A-H)', equationBlank: 'CaZe + 2____ → Na₂Ze + CaCl₂', labelCount: 4 }
  },

  3: {
    id: 3, subject: 'chem', code: 'Q3', refCode: 'C3',
    title: 'Ion-Exchange (Demineralization) Process',
    hook: 'CAD-W',
    unpack: [
      'C — Cation resin (RH⁺) traps Ca²⁺, Mg²⁺, Na⁺ and releases H⁺',
      'A — Air degasifier tower strips dissolved CO₂ upwards',
      'D — De-anion (Anion resin R′OH⁻) traps Cl⁻, SO₄²⁻, CO₃²⁻ and releases OH⁻',
      'W — Water output is pure (0–2 ppm); H⁺ + OH⁻ → H₂O',
      'Recharge: dil. HCl/H₂SO₄ for Column 1; dil. NaOH for Column 3'
    ],
    equations: 'RH + Na<sup>+</sup> &rarr; RNa + H<sup>+</sup><br>R&prime;OH + Cl<sup>&minus;</sup> &rarr; R&prime;Cl + OH<sup>&minus;</sup><br>H<sup>+</sup> + OH<sup>&minus;</sup> &rarr; H<sub>2</sub>O <small>(0–2 ppm)</small>',
    symbols: ['RH⁺ = Acidic cation resin (-SO₃H / -COOH)', 'R′OH⁻ = Basic anion resin (-NH₂ / -OH)', 'Degasser = CO₂ removal tower'],
    story: 'Think of a 3-room car wash: Room 1 trades dirt metals for H⁺ soap using acid recharge; Room 2 blows CO₂ bubbles out the chimney; Room 3 trades sour anions for OH⁻ rinse — leaving pure H₂O!',
    drawSteps: ['1. Three vertical towers (middle one shorter)', '2. Acid HCl feed above Tower 1, NaOH above Tower 3', '3. Pipes linking 1 → 2 → 3 with CO₂ vent on 2', '4. Pure water out right & drains below'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Ion-Exchange Plant sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="26" y="42" width="70" height="92" rx="8"/>
        <rect x="148" y="58" width="60" height="76" rx="6"/>
        <rect x="260" y="42" width="70" height="92" rx="8"/>
        <text x="61" y="92" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Cation</text>
        <text x="61" y="106" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">(RH⁺)</text>
        <text x="178" y="98" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Degasser</text>
        <text x="295" y="92" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Anion</text>
        <text x="295" y="106" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">(R′OH⁻)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="38" y="14" width="46" height="18" rx="3"/>
        <line x1="61" y1="32" x2="61" y2="42"/>
        <rect x="272" y="14" width="46" height="18" rx="3"/>
        <line x1="295" y1="32" x2="295" y2="42"/>
        <text x="61" y="26" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">dil. HCl</text>
        <text x="295" y="26" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">dil. NaOH</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M96 116 H122 V74 H148"/>
        <path d="M208 118 H234 V64 H260"/>
        <path d="M178 58 V36"/>
        <text x="178" y="31" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">CO₂↑ Vent</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M8 62 H26 M330 116 H355"/>
        <text x="18" y="56" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">In</text>
        <text x="342" y="109" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">H₂O</text>
        <text x="178" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Air Blower ↑ into Degasser • Drains ↓</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Cation, Air, De-anion → Water', keyPoint: 'Which acid/alkali regenerates each column?', equationBlank: 'H⁺ + OH⁻ → ____ (0–2 ppm)', labelCount: 4 }
  },

  4: {
    id: 4, subject: 'chem', code: 'Q4', refCode: 'C4',
    title: 'Lime-Soda Process Numericals',
    hook: 'IRCAP',
    unpack: [
      'I — Ignore non-hardness salts: NaCl, KCl, SiO₂, Na₂SO₄, Fe₂O₃',
      'R — Reduce every salt to CaCO₃ equivalent = mass × (100 / MW)',
      'C — Code each term: +L, +2L (Temp Mg!), +S, −S (NaHCO₃), −L (NaAlO₂)',
      'A — Apply Lime factor 74/100 (0.74) and Soda factor 106/100 (1.06)',
      'P — Multiply by Volume V (L) and Purity (100 / %Purity)'
    ],
    equations: 'eq = mass &times; <span class="v4-frac"><span>100</span><span>M</span></span><br>Lime = 0.74 [TempCa + 2TempMg + PermMg + CO<sub>2</sub> + acids + Fe/Al + NaHCO<sub>3</sub> &minus; NaAlO<sub>2</sub>] &times; V &times; <span class="v4-frac"><span>100</span><span>%P</span></span><br>Soda = 1.06 [PermCa + PermMg + acids + Fe/Al &minus; NaHCO<sub>3</sub>] &times; V &times; <span class="v4-frac"><span>100</span><span>%P</span></span>',
    symbols: ['74 = MW of Ca(OH)₂', '106 = MW of Na₂CO₃', '100 = MW of CaCO₃', '2× Temp Mg'],
    story: 'Think of customs check at an airport: I throw out harmless baggage (NaCl), convert all money to one currency (CaCO₃), stamp L or S tags, multiply by exchange rate (0.74 / 1.06), and adjust for Purity!',
    drawSteps: ['1. Five flowchart boxes left to right', '2. Connect with forward arrows', '3. Put I, R, C, A, P keys inside each box'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Lime-Soda Numerical Flowchart">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="8" y="54" width="58" height="58" rx="6"/>
        <rect x="80" y="54" width="58" height="58" rx="6"/>
        <rect x="152" y="54" width="58" height="58" rx="6"/>
        <rect x="224" y="54" width="58" height="58" rx="6"/>
        <rect x="296" y="54" width="56" height="58" rx="6"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M66 83 H80 M138 83 H152 M210 83 H224 M282 83 H296"/>
        <path d="M75 79 l5 4 l-5 4 M147 79 l5 4 l-5 4 M219 79 l5 4 l-5 4 M291 79 l5 4 l-5 4" stroke-width="1.4"/>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="9" text-anchor="middle">
        <text x="37" y="75" font-weight="700" font-size="13">I</text><text x="37" y="92">Ignore</text><text x="37" y="103">NaCl</text>
        <text x="109" y="75" font-weight="700" font-size="13">R</text><text x="109" y="92">×100/M</text><text x="109" y="103">CaCO₃</text>
        <text x="181" y="75" font-weight="700" font-size="13">C</text><text x="181" y="92">+L/+2L</text><text x="181" y="103">+S/−S</text>
        <text x="253" y="75" font-weight="700" font-size="13">A</text><text x="253" y="92">0.74 L</text><text x="253" y="103">1.06 S</text>
        <text x="324" y="75" font-weight="700" font-size="13">P</text><text x="324" y="92">×V</text><text x="324" y="103">100/%P</text>
        <text x="180" y="34" font-size="9.5">Answer check: P1 (370g / 530g) • P2 (1.762 / 1.728 kg) • P3 (295.12 / 32.46 kg)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '5 steps: Ignore → Reduce → Code → Apply → Purity', keyPoint: 'Which salt gives +1 L and −1 S?', equationBlank: 'Lime factor = ___ / 100 • Soda = ___ / 100', labelCount: 5 }
  },

  5: {
    id: 5, subject: 'chem', code: 'Q5', refCode: 'C5',
    title: 'Boiler Feed Water & Boiler Troubles',
    hook: 'SCCP',
    unpack: [
      'S — Sludge (soft, loose mud) & Scale (hard crust → fuel waste, overheating, burst)',
      'C — Corrosion by dissolved O₂ (hydrazine removes), CO₂ & MgCl₂ acid chain',
      'C — Caustic embrittlement: NaOH cracks stressed rivets (intergranular)',
      'P — Priming (wet steam droplets) & Foaming (persistent surface bubbles)'
    ],
    equations: 'N<sub>2</sub>H<sub>4</sub> + O<sub>2</sub> &rarr; N<sub>2</sub> + 2H<sub>2</sub>O<br>Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O &rarr; 2NaOH + CO<sub>2</sub><br>Fe + 2NaOH &rarr; Na<sub>2</sub>FeO<sub>2</sub> + H<sub>2</sub>',
    symbols: ['N₂H₄ = Hydrazine O₂ scavenger', 'Na₂FeO₂ = Sodium ferrate', 'MgCl₂ + 2H₂O → Mg(OH)₂ + 2HCl'],
    story: 'A kettle left on too long gets rocky crust (Scale), rusty pinholes (Corrosion), a cracked riveted handle (Caustic), and boils dirty water over the rim (Priming/Foaming).',
    drawSteps: ['1. Boiler drum circle with water line', '2. Hard scale crust on heated wall + mud at bottom', '3. Overlapping plates with rivet on right', '4. Zig-zag crack marked Anode'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Boiler troubles sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="96" cy="86" r="56"/>
        <path d="M44 68 Q70 62 96 68 T148 68" stroke-width="1.4"/>
        <text x="96" y="54" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Steam</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M52 114 Q96 144 140 114" stroke-width="4" stroke-dasharray="6 3"/>
        <ellipse cx="96" cy="128" rx="22" ry="6"/>
        <path d="M96 142 V156"/>
        <text x="96" y="162" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Scale + Sludge • Blow-down ↓</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="200" y="54" width="90" height="22"/>
        <rect x="242" y="76" width="90" height="22"/>
        <rect x="258" y="46" width="16" height="60" rx="4"/>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M266 76 l-8 10 l10 8 l-9 12" stroke-width="2"/>
        <text x="266" y="124" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Hairline crack = Anode (NaOH)</text>
        <text x="266" y="34" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Riveted Joint (Caustic)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4 troubles: S-C-C-P', keyPoint: 'Which 3 prevention agents stop caustic embrittlement?', equationBlank: 'Fe + 2NaOH → _______ + H₂', labelCount: 4 }
  },

  6: {
    id: 6, subject: 'chem', code: 'Q6', refCode: 'C6',
    title: 'Internal Treatment Methods',
    hook: '4C-PA',
    unpack: [
      'C — Colloidal conditioning (tannin, agar-agar coat sludge particles)',
      'C — Carbonate conditioning (Na₂CO₃ for low-pressure boilers only)',
      'C — Calgon conditioning (keeps Ca²⁺ dissolved in soluble complex)',
      'C / P — Complex Phosphate conditioning (Na₃PO₄ for high-pressure boilers)',
      'A — Aluminate (NaAlO₂) traps dissolved silica as loose precipitates'
    ],
    equations: '3CaCl<sub>2</sub> + 2Na<sub>3</sub>PO<sub>4</sub> &rarr; Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>&darr; + 6NaCl<br>2CaSO<sub>4</sub> + Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>] &rarr; Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>] + 2Na<sub>2</sub>SO<sub>4</sub>',
    symbols: ['Na₂[Na₄(PO₃)₆] = Calgon', 'NaH₂PO₄ / Na₂HPO₄ / Na₃PO₄ by pH', 'Low P = Carbonate; High P = Phosphate'],
    story: 'Inside one boiler doctor room, 5 specialists walk in: Colloid wraps mud in jelly, Carbonate drops chalk at low pressure, Calgon handcuffs Ca²⁺ inside a soluble cage, Phosphate works under high pressure, and Aluminate traps silica sand.',
    drawSteps: ['1. Central boiler circle', '2. Five dosing arrows entering around circle', '3. Label all 5 methods concisely'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Internal Treatment Boiler sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="180" cy="86" r="40"/>
        <text x="180" y="83" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">BOILER</text>
        <text x="180" y="96" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Blow-down ↓</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M90 36 L148 62"/>
        <path d="M72 88 H138"/>
        <path d="M94 136 L148 110"/>
        <path d="M270 36 L212 62"/>
        <path d="M286 108 L220 96"/>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="8.8">
        <text x="86" y="30" text-anchor="end">1. Colloidal (coat)</text>
        <text x="68" y="91" text-anchor="end">2. Carbonate (low-P)</text>
        <text x="90" y="144" text-anchor="end">3. Calgon (complex)</text>
        <text x="274" y="30" text-anchor="start">4. Phosphate (high-P)</text>
        <text x="290" y="112" text-anchor="start">5. Aluminate (silica)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4 C-words + P + A', keyPoint: 'Why is Carbonate avoided in high-pressure boilers?', equationBlank: '2CaSO₄ + Calgon → ____________ + 2Na₂SO₄', labelCount: 5 }
  },

  7: {
    id: 7, subject: 'chem', code: 'Q7', refCode: 'C7',
    title: 'Break-Point Chlorination',
    hook: 'ZERO-UP-DOWN-UP',
    unpack: [
      'A→B (ZERO): reducing impurities (Fe²⁺, H₂S, NO₂⁻) consume Cl₂ → zero residual',
      'B→C (UP): NH₃ reacts with Cl₂ forming chloramines (NH₂Cl, NHCl₂)',
      'C→D (DOWN): excess HOCl oxidises & destroys chloramines into N₂↑',
      'D (Break-Point): lowest point — bad taste, odour & bacteria wiped out',
      'D→E (UP): linear rise of free residual HOCl/OCl⁻ (safe: 0.2–0.5 mg/L)'
    ],
    equations: 'Cl<sub>2</sub> + H<sub>2</sub>O &rarr; HOCl + HCl<br>NH<sub>3</sub> + HOCl &rarr; NH<sub>2</sub>Cl + H<sub>2</sub>O<br>2NH<sub>2</sub>Cl + HOCl &rarr; N<sub>2</sub>&uarr; + 3HCl + H<sub>2</sub>O',
    symbols: ['HOCl = Hypochlorous acid (germicide)', 'D = Break-point dosage', '0.2–0.5 mg/L = Safe residual'],
    story: 'Walk a camel’s back: flat desert (ZERO), climb the hump (UP: chloramines), slide down into the dip (DOWN to break-point D), then hike straight up forever on the pure-water slope!',
    drawSteps: ['1. X-Y axes + dashed 45° zero-demand line', '2. Flat AB segment', '3. Hump B→C→D (camel hump)', '4. Straight rising line D→E & labels A–E'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Break-Point Chlorination Graph">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M40 136 H336 M40 136 V18"/>
        <line x1="40" y1="136" x2="178" y2="20" stroke-dasharray="5 4" stroke-width="1.2"/>
        <text x="188" y="156" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Applied Cl₂ Dose →</text>
        <text x="18" y="76" font-size="8.5" text-anchor="middle" transform="rotate(-90 18 76)" fill="currentColor" stroke="none">Residual Cl₂</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2.4">
        <line x1="40" y1="136" x2="96" y2="136"/>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2.4">
        <path d="M96 136 Q135 52 162 66 Q190 80 226 122"/>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="2.4">
        <line x1="226" y1="122" x2="322" y2="30"/>
        <circle cx="226" cy="122" r="5" fill="none" stroke-width="2"/>
        <text x="48" y="130" font-size="9" fill="currentColor" stroke="none">A</text>
        <text x="96" y="128" font-size="9" fill="currentColor" stroke="none">B</text>
        <text x="160" y="56" font-size="9" fill="currentColor" stroke="none">C</text>
        <text x="235" y="131" font-size="9" font-weight="700" fill="currentColor" stroke="none">D (BP)</text>
        <text x="322" y="25" font-size="9" fill="currentColor" stroke="none">E</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4-part curve shape: flat → hump → dip → line', keyPoint: 'What safe free chlorine level stays after point D?', equationBlank: '2NH₂Cl + HOCl → __↑ + 3HCl + H₂O', labelCount: 5 }
  },

  8: {
    id: 8, subject: 'chem', code: 'Q8', refCode: 'C8',
    title: 'Dry (Direct Chemical) Corrosion Mechanism',
    hook: 'OGL-SPUV',
    unpack: [
      'O — Oxidation corrosion by dry O₂ (most common)',
      'G — Other Gases (Cl₂ → volatile SnCl₄; H₂S → hydrogen embrittlement & decarburization)',
      'L — Liquid metal / anhydrous liquid attack (e.g. nuclear heat exchangers)',
      'S — Stable non-porous film protects (Al, Cr, Cu; PBR ≈ 1–2)',
      'P — Porous film lets O₂ keep attacking (Na, K, Ca; PBR < 1)',
      'U — Unstable film decomposes back (Ag, Au, Pt)',
      'V — Volatile film evaporates immediately → FASTEST (MoO₃)'
    ],
    equations: '2M &rarr; 2M<sup>n+</sup> + 2ne<sup>&minus;</sup> &nbsp;(Oxidation)<br><span class="v4-frac"><span>n</span><span>2</span></span>O<sub>2</sub> + 2ne<sup>&minus;</sup> &rarr; nO<sup>2&minus;</sup> &nbsp;(Reduction)<br>2M + <span class="v4-frac"><span>n</span><span>2</span></span>O<sub>2</sub> &rarr; M<sub>2</sub>O<sub>n</sub>',
    symbols: ['M = Metal lattice', 'M₂Oₙ = Oxide scale', 'PBR = Vol(oxide) / Vol(metal)'],
    story: 'Think of 4 raincoats in dry wind: Stable is a sealed raincoat, Porous has holes, Unstable blows off right away, and Volatile vanishes into thin air leaving the metal naked (MoO₃)!',
    drawSteps: ['1. Bottom metal slab M', '2. Oxide film layer M₂Oₙ on top', '3. Upward arrows for Mⁿ⁺ and e⁻', '4. Downward O²⁻ arrow + 4 mini film icons'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Dry Oxidation Corrosion sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="24" y="96" width="186" height="44"/>
        <text x="117" y="122" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">METAL BASE (M)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="24" y="64" width="186" height="32" stroke-dasharray="5 3"/>
        <text x="117" y="84" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Oxide Scale (M₂Oₙ)</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M74 106 V46 M106 106 V46"/>
        <text x="74" y="38" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Mⁿ⁺↑</text>
        <text x="106" y="38" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">e⁻↑</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M160 36 V88"/>
        <text x="160" y="28" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">O₂ → O²⁻↓</text>
        <text x="285" y="42" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">4 Oxide Films:</text>
        <rect x="234" y="52" width="44" height="16"/><text x="256" y="63" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Stable</text>
        <rect x="288" y="52" width="44" height="16" stroke-dasharray="2 2"/><text x="310" y="63" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Porous</text>
        <rect x="234" y="82" width="44" height="16" stroke-dasharray="5 3"/><text x="256" y="93" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Unstable</text>
        <path d="M294 98 l6-16 m10 16 l6-16 m10 16 l6-16"/><text x="310" y="110" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Volatile↑</text>
      </g>
    </svg>`,
    testMe: { hookHint: '3 dry types + 4 film types', keyPoint: 'Which oxide film causes the fastest corrosion?', equationBlank: '2M + (n/2)O₂ → _____', labelCount: 4 }
  },

  9: {
    id: 9, subject: 'chem', code: 'Q9', refCode: 'C9',
    title: 'Wet (Electrochemical) Corrosion — Rusting of Iron',
    hook: 'ACE-HO',
    unpack: [
      'A — Anode oxidises & corrodes (Fe → Fe²⁺ + 2e⁻); small anode = severe!',
      'C — Cathode reduces (does NOT corrode)',
      'E — Electrolyte completes ionic circuit',
      'H — Hydrogen evolution (acidic, O₂-free): 2H⁺ + 2e⁻ → H₂↑',
      'O — Oxygen absorption (neutral, aerated): ½O₂ + H₂O + 2e⁻ → 2OH⁻ → yellow rust Fe(OH)₃'
    ],
    equations: 'Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup> &nbsp;(Anode)<br>2H<sup>+</sup> + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>&uarr; &nbsp;(Acid)<br>&frac12;O<sub>2</sub> + H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup> &nbsp;(Neutral)<br>4Fe(OH)<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O &rarr; 4Fe(OH)<sub>3</sub>',
    symbols: ['Fe²⁺ = Ferrous ion leaving crack', 'Fe(OH)₃ = Yellow/brown rust', 'A-O, C-R rule'],
    story: 'A scratched car door in rainwater forms a tiny battery! Inside the V-crack (Anode) iron dissolves and fires electrons along the steel to the painted roof (Cathode), where water + O₂ turn them into flaky orange rust at the crack mouth.',
    drawSteps: ['1. Iron block Fe at bottom', '2. Oxide/paint coating with a V-crack', '3. Water line above coating', '4. Electrons V→coating, Fe²⁺ + OH⁻ → rust mound'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Wet Corrosion Rusting sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="28" y="88" width="304" height="54"/>
        <text x="270" y="122" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Iron Metal (Fe)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="28" y="72" width="90" height="16"/>
        <path d="M118 72 L132 104 L146 72"/>
        <rect x="146" y="72" width="186" height="16"/>
        <text x="238" y="83" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Oxide Film (Cathode)</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M28 42 Q70 36 112 42 T196 42 T280 42 T332 42"/>
        <text x="276" y="31" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Electrolyte + O₂</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M132 110 Q180 128 220 96"/>
        <text x="176" y="132" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">e⁻ flow →</text>
        <path d="M126 68 Q132 50 140 68" stroke-width="2.6"/>
        <text x="132" y="54" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Rust Fe(OH)₃</text>
        <text x="80" y="122" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Crack = Anode</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'A-C-E cells + H or O cathode', keyPoint: 'Which mechanism happens in neutral aerated water?', equationBlank: '4Fe(OH)₂ + O₂ + 2H₂O → ________', labelCount: 4 }
  },

  10: {
    id: 10, subject: 'chem', code: 'Q10', refCode: 'C10',
    title: 'Corrosion Control by Proper Design',
    hook: 'SAFE-DJ',
    unpack: [
      'S — Same or close metals in galvanic series',
      'A — Anode area LARGE compared to cathode area',
      'F — Free complete drainage (sloped tank bottoms, no puddles)',
      'E — Edges & pipe bends rounded (no stagnant 90° corners)',
      'D — Dissimilar metals separated with insulating gaskets/washers',
      'J — Joints flush butt-welded (avoid riveted lap crevices)'
    ],
    equations: 'No chemical equation &bull; Key Rule: <strong>Large Anode Area &divide; Small Cathode Area = Minimum Corrosion</strong>',
    symbols: ['Butt weld = No crevice', 'Insulating gasket = Breaks galvanic circuit', 'Rounded bend = Smooth flow'],
    story: 'Design pipes like a water slide: smooth curves, zero sharp traps, welded seams with no hidden gaps, and always drain the pool dry at night!',
    drawSteps: ['1. Split BAD (left) vs GOOD (right) columns', '2. Sharp 90° corner vs smooth rounded bend', '3. Riveted lap crevice vs flush butt weld'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Corrosion Design BAD vs GOOD">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.6">
        <line x1="180" y1="16" x2="180" y2="152" stroke-dasharray="4 4"/>
        <text x="90" y="22" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">✗ BAD DESIGN</text>
        <text x="270" y="22" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">✓ GOOD DESIGN</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M36 42 V84 H116 M56 42 V64 H116"/>
        <circle cx="46" cy="74" r="3" fill="currentColor"/>
        <text x="92" y="96" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">90° trap</text>
        <path d="M220 42 V58 Q220 84 252 84 H304 M240 42 V54 Q240 64 256 64 H304"/>
        <text x="270" y="96" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Smooth bend</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="34" y="112" width="66" height="14"/>
        <rect x="82" y="126" width="66" height="14"/>
        <line x1="91" y1="108" x2="91" y2="144"/>
        <text x="90" y="154" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Lap + rivet crevice</text>
        <rect x="214" y="119" width="54" height="14"/>
        <rect x="272" y="119" width="54" height="14"/>
        <line x1="270" y1="117" x2="270" y2="135" stroke-width="4"/>
        <text x="270" y="154" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Flush butt weld</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Stay SAFE with proper DJ joints', keyPoint: 'Should anode area be larger or smaller than cathode?', equationBlank: 'Replace riveted lap joint with ______ weld', labelCount: 4 }
  },

  11: {
    id: 11, subject: 'chem', code: 'Q11', refCode: 'C11',
    title: 'Material Selection for Corrosion Control',
    hook: 'PAGE-N',
    unpack: [
      'P — Pure metals eliminate local galvanic micro-cells (low strength/costly)',
      'A — Alloying builds self-healing passive film (SS: >12% Cr → Cr₂O₃)',
      'G — Galvanic series: pick noble/close metals (Mg active → Au noble)',
      'E — Environment match: HNO₃→SS/Ti; H₂SO₄→Pb/Hastelloy; NaOH→Ni; Sea→Ti',
      'N — Non-metallic linings: PVC, PTFE/Teflon, FRP, glass, rubber'
    ],
    equations: '4Cr + 3O<sub>2</sub> &rarr; 2Cr<sub>2</sub>O<sub>3</sub> <small>(Stainless steel, Cr &gt; 12%)</small>',
    symbols: ['Mg/Zn/Al = Active (Anodic)', 'SS/Ti/Au/Pt = Noble (Cathodic)', 'Cr₂O₃ = Self-healing shield'],
    story: 'Think of choosing shoes by weather — rain boots for acids, armour plates for heat, and stainless-steel Cr₂O₃ invisible raincoat that repairs itself if scratched!',
    drawSteps: ['1. Galvanic Series ladder (Mg bottom → Au top)', '2. Steel block Fe + >12% Cr', '3. Thin Cr₂O₃ shield bouncing acid arrows'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Galvanic Ladder and Passivation">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="42" y1="24" x2="42" y2="144"/>
        <line x1="118" y1="24" x2="118" y2="144"/>
        <path d="M42 40 H118 M42 66 H118 M42 92 H118 M42 118 H118"/>
        <text x="80" y="34" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Au, Pt (Noble)</text>
        <text x="80" y="60" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Ti, SS (Passive)</text>
        <text x="80" y="86" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Cu, Brass, Ni</text>
        <text x="80" y="112" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Fe, Al, Zn</text>
        <text x="80" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Mg (Active)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="190" y="84" width="140" height="52"/>
        <text x="260" y="114" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Fe + &gt;12% Cr</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="190" y="70" width="140" height="14"/>
        <text x="260" y="80" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Cr₂O₃ Passive Film</text>
        <path d="M214 34 L228 66 L246 38 M264 34 L278 66 L296 38"/>
        <text x="260" y="25" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">O₂ / Acid deflected</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'PAGE + Non-metal', keyPoint: 'Which metal resists caustic alkali NaOH?', equationBlank: '4Cr + 3O₂ → _____', labelCount: 3 }
  },

  12: {
    id: 12, subject: 'chem', code: 'Q12', refCode: 'C12',
    title: 'Hot Dipping: Galvanizing & Tinning',
    hook: 'PWD-MRA',
    unpack: [
      'P-W-D — Pickle (dil. H₂SO₄), Wash, Dry base iron/steel sheet',
      'M — Molten bath: Zn 425–430 °C (NH₄Cl flux) vs Sn 240–250 °C (ZnCl₂ flux)',
      'R — Rollers squeeze uniform coat (Tinning uses PALM OIL bath to stop oxidation)',
      'A — Anneal at 650 °C (Galvanizing) & slow cool',
      'Zn = Anodic/sacrificial (pipes, roofs; NOT food!); Sn = Cathodic (food cans, utensils)'
    ],
    equations: 'Scratch on Galvanized: Zn &rarr; Zn<sup>2+</sup> + 2e<sup>&minus;</sup> <small>(Zn protects Fe)</small><br>Scratch on Tinned: Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup> <small>(Fe rusts fast!)</small>',
    symbols: ['MP Zn = 419 °C (bath 425–430 °C)', 'MP Sn = 232 °C (bath 240–250 °C)', 'NH₄Cl = Zn flux; ZnCl₂ = Sn flux'],
    story: 'A sheet rides a 5-car train: bath-tub clean (Pickle), shower & blow-dry (Wash/Dry), hot Zn pool with NH₄Cl foam, wringer rollers, and warm blanket (Anneal). Tin’s train ends in a palm-oil tub!',
    drawSteps: ['1. Five stations left to right like a train', '2. Continuous sheet threading across rollers', '3. Label Pickle, Wash/Dry, Molten Zn, Rolls, Anneal'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Galvanizing 5-station train">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="12" y="68" width="52" height="54"/>
        <rect x="78" y="68" width="52" height="54"/>
        <rect x="144" y="68" width="66" height="54"/>
        <circle cx="242" cy="76" r="10"/><circle cx="242" cy="100" r="10"/>
        <rect x="278" y="68" width="68" height="54"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M4 58 L38 106 L68 58 L104 106 L134 58 L177 106 L218 88 L266 88 L354 88"/>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="8.2" text-anchor="middle">
        <text x="38" y="136">1. Pickle</text><text x="38" y="146">dil. H₂SO₄</text>
        <text x="104" y="136">2. Wash</text><text x="104" y="146">&amp; Dry</text>
        <text x="177" y="136">3. Zn 425°C</text><text x="177" y="146">+ NH₄Cl</text>
        <text x="242" y="136">4. Hot</text><text x="242" y="146">Rollers</text>
        <text x="312" y="136">5. Anneal</text><text x="312" y="146">650 °C</text>
        <text x="180" y="34" font-size="9">Tinning swap: ZnCl₂ flux • Sn 240–250 °C • Palm Oil pot at step 4</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Pickle-Wash-Dry → Molten-Roll-Anneal', keyPoint: 'Which coating is safe for food cans and why?', equationBlank: 'Scratched Zn: ___ → ___²⁺ + 2e⁻', labelCount: 5 }
  },

  13: {
    id: 13, subject: 'chem', code: 'Q13', refCode: 'C13',
    title: 'Composite Materials',
    hook: 'MRI; PFS',
    unpack: [
      'M — Matrix phase binds & transfers load (continuous phase)',
      'R — Reinforcement phase carries strength & stiffness (dispersed)',
      'I — Interface bonds both phases cleanly',
      'By Matrix: PMC (polymers/FRP), MMC (metals + SiC), CMC (ceramics)',
      'PFS by Reinforcement: Particle (concrete, cermet), Fibre (GFRP, CFRP, Kevlar), Structural (laminar, sandwich)'
    ],
    equations: 'No equation &bull; Key Advantage: <strong>High Strength-to-Weight Ratio</strong>',
    symbols: ['PMC/MMC/CMC = Polymer/Metal/Ceramic matrix', 'GFRP = Glass fibre', 'CFRP = Carbon fibre'],
    story: 'Think of mud-and-straw bricks or RCC concrete: gravel/fibres (Reinforcement) bear the heavy load, cement (Matrix) glues them together, and the grip (Interface) stops them sliding apart.',
    drawSteps: ['1. Square 1: Particle-reinforced (dots)', '2. Square 2: Fibre-reinforced (lines)', '3. Square 3: Structural sandwich'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Composite 3 classes">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="20" y="42" width="90" height="84"/>
        <circle cx="42" cy="64" r="6"/><circle cx="76" cy="72" r="7"/><circle cx="52" cy="100" r="8"/><circle cx="88" cy="104" r="5"/>
        <text x="65" y="144" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Particle (P)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="135" y="42" width="90" height="84"/>
        <line x1="145" y1="58" x2="215" y2="58"/><line x1="145" y1="74" x2="215" y2="74"/>
        <line x1="145" y1="90" x2="215" y2="90"/><line x1="145" y1="106" x2="215" y2="106"/>
        <text x="180" y="144" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Fibre (F)</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="250" y="42" width="90" height="16"/>
        <rect x="250" y="110" width="90" height="16"/>
        <path d="M258 58 l12 52 l12-52 l12 52 l12-52 l12 52 l12-52"/>
        <text x="295" y="144" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Structural (S)</text>
        <text x="180" y="24" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none">By Matrix: PMC • MMC • CMC</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'MRI phases; PFS reinforcement', keyPoint: 'Give one example each of PMC, MMC & CMC', equationBlank: 'Core property: High _________ / _________ ratio', labelCount: 3 }
  },

  14: {
    id: 14, subject: 'chem', code: 'Q14', refCode: 'C14',
    title: 'Structural Composites (Laminar & Sandwich)',
    hook: 'LASA',
    unpack: [
      'L — Laminar: stacked 2D plies bonded at 0°, 90°, +45°, −45°',
      'A — Aim: all-direction (quasi-isotropic) strength, prevents warping (plywood, bulletproof glass)',
      'SA — Sandwich: thin stiff Face sheets take bending + thick light Honeycomb/foam Core takes shear',
      'I-beam principle: bending stiffness grows as t³ at very low weight (aircraft wings)'
    ],
    equations: 'No equation &bull; Analogy: <strong>Steel I-Beam (Faces = Flanges, Core = Web)</strong>',
    symbols: ['0°/90°/±45° = Ply angles', 'Faces = Al / Ti / CFRP', 'Core = Honeycomb / Foam / Balsa'],
    story: 'Think of a biscuit sandwich vs a layered cake: the Laminar cake stacks angled slices for strength in every direction; the Sandwich biscuit puts hard wafers on top/bottom with airy honeycomb inside so it stays stiff yet feather-light!',
    drawSteps: ['1. Four slanted plies showing 0°, 90°, +45°, −45°', '2. Sandwich top & bottom face sheets', '3. Honeycomb core cells & bending arrow'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Laminar and Sandwich Composites">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.6">
        <polygon points="28,44 108,34 134,54 54,64"/>
        <polygon points="28,68 108,58 134,78 54,88"/>
        <polygon points="28,92 108,82 134,102 54,112"/>
        <polygon points="28,116 108,106 134,126 54,136"/>
        <text x="148" y="54" font-size="8.5" fill="currentColor" stroke="none">0°</text>
        <text x="148" y="78" font-size="8.5" fill="currentColor" stroke="none">90°</text>
        <text x="148" y="102" font-size="8.5" fill="currentColor" stroke="none">+45°</text>
        <text x="148" y="126" font-size="8.5" fill="currentColor" stroke="none">−45°</text>
        <text x="80" y="152" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Laminar Stack</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="200" y="56" width="136" height="12"/>
        <rect x="200" y="114" width="136" height="12"/>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M210 68 l10 23 l-10 23 M230 68 l-10 23 l10 23 M250 68 l10 23 l-10 23 M270 68 l-10 23 l10 23 M290 68 l10 23 l-10 23 M310 68 l-10 23 l10 23"/>
        <path d="M268 24 V50 M263 44 l5 7 l5-7"/>
        <text x="268" y="18" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Bending Load ↓</text>
        <text x="268" y="152" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Honeycomb Sandwich</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'LA + SA = two structural types', keyPoint: 'Which part takes shear and which takes bending?', equationBlank: 'Stiffness scales as thickness __', labelCount: 3 }
  },

  15: {
    id: 15, subject: 'chem', code: 'Q15', refCode: 'C15',
    title: 'Refractories (Classification, PCE, RUL & Properties)',
    hook: 'ABN; PRSPD',
    unpack: [
      'A — Acidic (Silica, Fireclay, Alumina — resists acid slag)',
      'B — Basic (Magnesite MgCO₃, Dolomite — resists basic slag)',
      'N — Neutral (Graphite, SiC, Chromite — resists both)',
      'P — PCE via Seger Cones (tip touches base plate at 10 °C/min)',
      'R — RUL (10% collapse under 1.75 kg/cm² load)',
      'S-P-D — Thermal Spalling, Porosity (strength vs insulation), Dimensional stability'
    ],
    equations: 'Conditions: Heating rate <strong>10 &deg;C/min</strong> &bull; Stability <strong>&gt; 1500 &deg;C</strong> &bull; RUL load <strong>1.75 kg/cm<sup>2</sup></strong>',
    symbols: ['PCE = Pyrometric Cone Equivalent', 'RUL = Refractoriness Under Load', 'Match brick = slag chemistry'],
    story: 'Bake 3 pyramid sugar cones in an oven at 10 °C/min: the weak standard melts flat, the test cone bows until its nose touches the plate (its PCE!), and the strong standard still stands tall.',
    drawSteps: ['1. Refractory base plate left & right', '2. BEFORE: 3 upright cones', '3. AFTER: low flat, test tip touching, high upright'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Seger Cone PCE test">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="24" y="118" width="130" height="14"/>
        <rect x="206" y="118" width="130" height="14"/>
        <text x="89" y="148" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">BEFORE Heating</text>
        <text x="271" y="148" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">AFTER (10 °C/min)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <polygon points="40,118 52,58 64,118"/>
        <polygon points="77,118 89,58 101,118"/>
        <polygon points="114,118 126,58 138,118"/>
        <text x="52" y="50" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Low</text>
        <text x="89" y="50" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Test</text>
        <text x="126" y="50" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">High</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M214 118 Q232 96 248 118"/>
        <path d="M258 118 Q272 64 294 118"/>
        <circle cx="294" cy="116" r="3" fill="currentColor"/>
        <polygon points="304,118 316,58 328,118"/>
        <text x="272" y="46" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Tip touches = PCE</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'A-B-N types; 5 properties P-R-S-P-D', keyPoint: 'Standard heating rate & load for PCE and RUL?', equationBlank: 'RUL = 10% deformation at ____ kg/cm²', labelCount: 3 }
  },

  16: {
    id: 16, subject: 'chem', code: 'Q16', refCode: 'C16',
    title: 'Bomb Calorimeter & Dulong’s Formula',
    hook: 'FILL-FIRE',
    unpack: [
      'F — Fuel sample weighed (x g) inside silica crucible',
      'I — Inside steel bomb pressurised with O₂ (25–30 atm)',
      'L — Lower bomb into copper calorimeter holding water W g',
      'L — Log initial temp t₁; FIRE via 6V battery & Mg wire; log max t₂',
      'GCV cooled (latent heat included); NCV steam escapes; corrections (fuse, acid, cooling)'
    ],
    equations: 'GCV = <span class="v4-frac"><span>(W + w)(t<sub>2</sub> &minus; t<sub>1</sub>)</span><span>x</span></span><br>NCV = GCV &minus; 0.09 H &times; 587<br>Dulong HCV = <span class="v4-frac"><span>1</span><span>100</span></span> [8080 C + 34500(H &minus; <span class="v4-frac"><span>O</span><span>8</span></span>) + 2240 S]',
    symbols: ['W = Water mass; w = Water eq.', 'x = Fuel mass', 't₂ − t₁ = Temp rise', '587 kcal/kg = Latent heat'],
    story: 'Think of Russian nesting dolls: wooden insulating jacket → copper water bucket → steel bomb → tiny silica cup. Dip a thermometer left, spinning stirrer right, and clip two battery wires up top to FIRE!',
    drawSteps: ['1. Outer jacket & copper calorimeter', '2. Inner steel bomb & crucible', '3. Thermometer left, stirrer right', '4. Two electrode wires to 6V battery'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Bomb Calorimeter Russian doll sketch">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="66" y="34" width="228" height="114" rx="4"/>
        <rect x="92" y="50" width="176" height="84" rx="3"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="136" y="66" width="88" height="54" rx="8"/>
        <rect x="166" y="92" width="28" height="16"/>
        <text x="180" y="104" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Fuel</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <line x1="114" y1="20" x2="114" y2="118"/><circle cx="114" cy="122" r="5"/>
        <line x1="246" y1="20" x2="246" y2="116"/><path d="M236 116 H256"/>
        <text x="108" y="16" font-size="8" text-anchor="end" fill="currentColor" stroke="none">Therm.</text>
        <text x="252" y="16" font-size="8" text-anchor="start" fill="currentColor" stroke="none">Stirrer</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M168 66 V16 H192 V66"/>
        <rect x="172" y="8" width="16" height="12"/>
        <text x="180" y="17" font-size="7" text-anchor="middle" fill="currentColor" stroke="none">6V</text>
        <text x="180" y="160" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Jacket → Calorimeter → Bomb (25–30 atm O₂) → Crucible</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'FILL the bomb, then FIRE', keyPoint: 'Dulong constants for C, H, and S?', equationBlank: 'NCV = GCV − 0.09 × H × ___', labelCount: 4 }
  },

  17: {
    id: 17, subject: 'chem', code: 'Q17', refCode: 'C17',
    title: 'Proximate & Ultimate Analysis of Coal',
    hook: 'MVAF; CHNSO',
    unpack: [
      'Proximate M — Moisture (105–110 °C, 1 hr)',
      'V — Volatile matter (925 °C ± 20 °C, 7 min covered)',
      'A — Ash (700–750 °C, open muffle furnace)',
      'F — Fixed carbon = 100 − (%M + %VM + %Ash) [ONLY F should be HIGH!]',
      'Ultimate C-H-N-S-O: C→KOH, H→CaCl₂, N→Kjeldahl, S→BaSO₄, O→by difference'
    ],
    equations: '%C = <span class="v4-frac"><span>1200 &Delta;CO<sub>2</sub></span><span>44 W</span></span> &nbsp;|&nbsp; %H = <span class="v4-frac"><span>200 &Delta;H<sub>2</sub>O</span><span>18 W</span></span><br>%N = <span class="v4-frac"><span>1.4 V N</span><span>W</span></span> &nbsp;|&nbsp; %S = <span class="v4-frac"><span>3200 m</span><span>233 W</span></span>',
    symbols: ['KOH absorbs CO₂ (12/44)', 'CaCl₂ absorbs H₂O (2/18)', 'W = Coal sample mass'],
    story: 'Walk up the heat staircase: 105 °C dries sweat (M), 750 °C burns to dust (A), 925 °C puffs out gas (V). In the train tube, coal puffs steam into CaCl₂ FIRST, then CO₂ into KOH!',
    drawSteps: ['1. Heat staircase: 105° → 750° → 925°C', '2. Tube train: Coal boat in furnace', '3. CaCl₂ U-tube (H₂O) → KOH bulbs (CO₂)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Coal Analysis staircase and train">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 132 H70 V102 H118 V70 H166"/>
        <text x="46" y="126" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">105° M</text>
        <text x="94" y="96" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">750° A</text>
        <text x="142" y="64" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">925° VM</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="24" y="24" width="84" height="24" rx="4"/>
        <text x="66" y="40" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">O₂ → Coal</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M108 36 H146"/>
        <rect x="146" y="20" width="66" height="32" rx="6"/>
        <text x="179" y="39" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">CaCl₂ (H)</text>
        <path d="M212 36 H250"/>
        <circle cx="272" cy="36" r="16"/><circle cx="304" cy="36" r="16"/>
        <text x="288" y="66" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">KOH Bulbs (C)</text>
        <text x="260" y="122" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Only Fixed Carbon HIGH!</text>
        <text x="260" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Tube order: Coal → CaCl₂ → KOH</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'MVAF (proximate) + CHNSO (ultimate)', keyPoint: 'Why is CaCl₂ placed before KOH in the combustion train?', equationBlank: '%N = (1.4 × __ × __) / W', labelCount: 3 }
  },

  18: {
    id: 18, subject: 'chem', code: 'Q18', refCode: 'C18',
    title: 'Thermal & Fluidized Bed Catalytic Cracking',
    hook: 'R-CFCS',
    unpack: [
      'R — Reactor (500 °C) cracks heavy oil into petrol vapours',
      'C — Cyclone separator traps catalyst dust & sends it down',
      'F — Fractionating column splits vapours (heavy oil recycles)',
      'C — Cooler / condenser turns vapours to liquid',
      'S — Stabilizer strips dissolved gases → pure gasoline (octane 80–85)',
      'Side loop: Regenerator (600 °C) burns carbon off spent catalyst with air'
    ],
    equations: 'C<sub>10</sub>H<sub>22</sub> &rarr; C<sub>5</sub>H<sub>12</sub> + C<sub>5</sub>H<sub>10</sub> <small>(Heavy alkane &rarr; lighter alkane + alkene)</small>',
    symbols: ['Al₂O₃ / Al₂(SiO₃)₃ = Catalyst', '500 °C Reactor; 600 °C Regenerator', 'Thermal: Liq 475–530° / Vap 600–650°'],
    story: 'A chef chops long spaghetti (heavy oil) in the Reactor, shakes off dust in the Cyclone, sorts plates in the Fractionator, chills in the Cooler, bottles pure petrol in the Stabilizer — while a side dishwasher (Regenerator) burns soot at 600 °C nonstop!',
    drawSteps: ['1. Two tall vessels (Reactor & Regenerator)', '2. Continuous catalyst loop between them', '3. Three boxes right: Fractionator, Cooler, Stabilizer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Fluidized Catalytic Cracking flowsheet">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="18" y="34" width="56" height="92" rx="10"/>
        <rect x="104" y="42" width="52" height="84" rx="10"/>
        <text x="46" y="84" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Reactor</text>
        <text x="46" y="96" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">500 °C</text>
        <text x="130" y="84" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Regen.</text>
        <text x="130" y="96" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">600 °C</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M74 62 H104 M104 108 H74"/>
        <path d="M130 126 V146"/>
        <text x="130" y="156" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Air ↑</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M46 34 V20 H208 V40"/>
        <rect x="186" y="40" width="46" height="82" rx="4"/>
        <path d="M232 62 H256"/>
        <rect x="256" y="54" width="38" height="36" rx="4"/>
        <path d="M294 72 H308"/>
        <rect x="308" y="44" width="40" height="74" rx="4"/>
        <text x="209" y="84" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Frac.</text>
        <text x="275" y="75" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Cool</text>
        <text x="328" y="84" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Stab.</text>
        <text x="328" y="136" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Petrol ↓</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'R → C → F → C → S (+ Regenerator)', keyPoint: 'Why does FCC not shut down like Fixed-Bed?', equationBlank: 'C₁₀H₂₂ → C₅H₁₂ + _____', labelCount: 5 }
  },

  19: {
    id: 19, subject: 'chem', code: 'Q19', refCode: 'C19',
    title: '4-Stroke IC Engine, Knocking, Octane & Cetane',
    hook: 'SCPE; 100-0',
    unpack: [
      'S-C-P-E — Suction (inlet open ↓), Compression (both closed ↑), Power (spark ↓), Exhaust (exhaust open ↑)',
      'Knocking — explosive pre-ignition of end gas (metallic ping, loss of power)',
      'Anti-knock — TEL Pb(C₂H₅)₄ + ethylene dibromide C₂H₄Br₂ (banned leaded; now ethanol/MTBE)',
      'Octane (Petrol) — Iso-octane = 100, n-Heptane = 0 (branched wins!)',
      'Cetane (Diesel) — n-Hexadecane = 100, α-methylnaphthalene = 0 (straight wins!)'
    ],
    equations: 'Octane = % iso-octane in matching iso-octane/n-heptane blend<br>Anti-knock: Pb(C<sub>2</sub>H<sub>5</sub>)<sub>4</sub> + C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub> &rarr; volatile PbBr<sub>2</sub>&uarr;',
    symbols: ['SI = Spark Ignition (Petrol)', 'CI = Compression Ignition (Diesel >45 Cetane)', 'C₂H₄Br₂ = Pb scavenger'],
    story: 'Remember the golden rule: “Petrol Likes Branches (iso-octane = 100), Diesel Likes Straight Lines (cetane = 100)!” And the piston dances S-C-P-E: sip, squeeze, spark-bang, spit out.',
    drawSteps: ['1. Four identical cylinder boxes', '2. Piston position (↓ ↑ ↓ ↑)', '3. Inlet/Exhaust valves + spark flame in Power'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="4-Stroke IC Engine">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="20" y="34" width="64" height="92"/><rect x="106" y="34" width="64" height="92"/>
        <rect x="192" y="34" width="64" height="92"/><rect x="278" y="34" width="64" height="92"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="24" y="88" width="56" height="14"/><path d="M52 54 V82"/>
        <rect x="110" y="56" width="56" height="14"/><path d="M138 104 V76"/>
        <rect x="196" y="88" width="56" height="14"/><path d="M224 58 V82"/>
        <rect x="282" y="56" width="56" height="14"/><path d="M310 104 V76"/>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="8.8" text-anchor="middle">
        <text x="52" y="24">In open</text><text x="52" y="144">1. Suction ↓</text>
        <text x="138" y="24">Both shut</text><text x="138" y="144">2. Compress ↑</text>
        <text x="224" y="24">⚡ Spark</text><text x="224" y="144">3. Power ↓</text>
        <text x="310" y="24">Ex open</text><text x="310" y="144">4. Exhaust ↑</text>
        <path d="M214 42 l10 12 l10-12" fill="none" stroke="currentColor" stroke-width="2"/>
      </g>
    </svg>`,
    testMe: { hookHint: '4 strokes + 100/0 fuel ratings', keyPoint: 'Why is ethylene dibromide added with TEL?', equationBlank: 'Octane 100 = ______ • Cetane 0 = ______', labelCount: 4 }
  },

  20: {
    id: 20, subject: 'chem', code: 'Q20', refCode: 'C20',
    title: 'Lubricants: Functions & Classification',
    hook: 'CASE; SSL',
    unpack: [
      'C — Cool moving metal surfaces',
      'A — Anti-wear (reduces friction & repair cost)',
      'S — Seal IC engine piston rings',
      'E — Escape rust / prevents corrosion',
      'SSL Classes: Solid (graphite, MoS₂), Semi-solid (grease), Liquid (vegetable, animal, mineral, blended, synthetic)'
    ],
    equations: 'No equation &bull; Structure: Graphite &amp; MoS<sub>2</sub> slide in weak van der Waals layers',
    symbols: ['Grease = Oil + Ca/Na/Li/Al soap', 'Blended = Mineral + additives', 'MoS₂ = High-temp sandwich'],
    story: 'Think of a bike chain before a race: oil Cools, stops Anti-wear, Seals gaps, and lets it Escape rust. Pick Solid powder, thick Grease paste, or Liquid oil from a 3-branch tree.',
    drawSteps: ['1. Root box "Lubricants"', '2. Three branches: Solid, Semi-solid, Liquid', '3. Add examples below each branch'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Lubricant classification tree">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="120" y="16" width="120" height="32" rx="6"/>
        <text x="180" y="36" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">LUBRICANTS</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M180 48 V70 M60 70 H300 M60 70 V90 M180 70 V90 M300 70 V90"/>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="16" y="90" width="88" height="58" rx="6"/>
        <rect x="136" y="90" width="88" height="58" rx="6"/>
        <rect x="256" y="90" width="88" height="58" rx="6"/>
        <text x="60" y="108" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Solid</text>
        <text x="60" y="124" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Graphite, MoS₂,</text>
        <text x="60" y="136" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Talc, Mica</text>
        <text x="180" y="108" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Semi-Solid</text>
        <text x="180" y="124" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Greases (Ca/Na/</text>
        <text x="180" y="136" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Li soap), Vaseline</text>
        <text x="300" y="108" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Liquid</text>
        <text x="300" y="124" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Veg, Animal,</text>
        <text x="300" y="136" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Min, Blend, Synth</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4 functions CASE + 3 classes SSL', keyPoint: 'Name the 5 subtypes of liquid lubricants', equationBlank: 'Grease = Lubricating oil + _____ soap', labelCount: 3 }
  },

  21: {
    id: 21, subject: 'chem', code: 'Q21', refCode: 'C21',
    title: 'Mechanisms of Lubrication (Hydrodynamic, Boundary, EP)',
    hook: 'HBE: float, carpet, armour',
    unpack: [
      'H — Hydrodynamic (thick film): oil wedge floats shaft; light load, high speed, f = 0.001–0.03',
      'B — Boundary (thin film): polar molecules stand like a carpet; high load, slow speed, f = 0.05–0.15',
      'E — Extreme Pressure (EP): Cl, S, P additives react with hot metal → solid sacrificial armour'
    ],
    equations: 'Fe + Cl<sub>2</sub> &rarr; FeCl<sub>2</sub> &nbsp;|&nbsp; Fe + S &rarr; FeS <small>(Solid EP protective film)</small>',
    symbols: ['f = Coefficient of friction', 'EP additives = Chlorinated, sulphurised, phosphated', 'Polar = −COOH / −OH head'],
    story: 'Three ways to slide across metal: hydroplane on a thick wavy river (Hydrodynamic), tiptoe on a hairy lollipop carpet (Boundary), or strap on iron-sulphide battle armour when loads turn scorching hot (EP)!',
    drawSteps: ['1. Pair 1: thick wavy oil film', '2. Pair 2: polar lollipop carpet molecules', '3. Pair 3: solid black EP armour layer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="3 Lubrication mechanisms">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="16" y="42" width="94" height="12"/><rect x="16" y="106" width="94" height="12"/>
        <path d="M22 72 Q42 62 62 72 T102 72 M22 90 Q42 80 62 90 T102 90" stroke-width="1.5"/>
        <text x="63" y="138" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Hydrodynamic</text>
        <text x="63" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">f = 0.001–0.03</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="133" y="54" width="94" height="12"/><rect x="133" y="96" width="94" height="12"/>
        <path d="M148 96 V76 M166 96 V76 M184 96 V76 M202 96 V76" stroke-width="1.5"/>
        <circle cx="148" cy="74" r="3"/><circle cx="166" cy="74" r="3"/><circle cx="184" cy="74" r="3"/><circle cx="202" cy="74" r="3"/>
        <text x="180" y="138" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Boundary</text>
        <text x="180" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Polar carpet</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="250" y="60" width="94" height="12"/><rect x="250" y="90" width="94" height="12"/>
        <rect x="250" y="72" width="94" height="18" fill="currentColor" opacity="0.5"/>
        <text x="297" y="138" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">EP Armour</text>
        <text x="297" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">FeS / FeCl₂</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Float, carpet, armour', keyPoint: 'Which mechanism suits high-load, slow-speed gears?', equationBlank: 'Fe + S → ___ (EP film)', labelCount: 3 }
  },

  22: {
    id: 22, subject: 'chem', code: 'Q22', refCode: 'C22',
    title: 'Properties of Lubricating Oils',
    hook: 'V-FCCAD',
    unpack: [
      'V — Viscosity & Viscosity Index (VI) should be HIGH',
      'F — Flash & Fire point (Pensky-Martens closed cup) should be HIGH',
      'C — Cloud & Pour point (ice jacket tube) should be LOW',
      'C — Carbon residue (Conradson) should be LOW',
      'A — Aniline point (aromatic content indicator) should be HIGH',
      'D — Drop point & consistency (grease)'
    ],
    equations: 'VI = <span class="v4-frac"><span>(L &minus; U) &times; 100</span><span>L &minus; H</span></span> &nbsp;|&nbsp; %Carbon = <span class="v4-frac"><span>residue &times; 100</span><span>oil sample</span></span>',
    symbols: ['L = Low-VI ref oil (0 VI)', 'H = High-VI ref oil (100 VI)', 'U = Test oil viscosity at 100 °F'],
    story: 'Good oil passes 3 mini-labs: a closed cup with a matchstick flame (Flash/Fire), a test tube chilled inside ice (Cloud/Pour), and a drip cup with a bottom hole (Viscosity).',
    drawSteps: ['1. Closed cup with flame (Pensky-Martens)', '2. Tube inside ice jacket (Cloud/Pour)', '3. Cup with orifice (Viscosity)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Lubricant test mini-labs">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="28" y="66" width="76" height="54" rx="4"/>
        <line x1="22" y1="66" x2="110" y2="66"/>
        <path d="M62 44 Q66 28 70 44 Q66 52 62 44"/>
        <text x="66" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Flash / Fire</text>
        <text x="66" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Pensky-Martens</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="148" y="54" width="64" height="68" rx="4"/>
        <rect x="168" y="34" width="24" height="72" rx="10"/>
        <text x="180" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Cloud / Pour</text>
        <text x="180" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Ice Jacket</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M262 50 H326 V100 L300 116 H288 L262 100 Z"/>
        <path d="M294 116 V128"/>
        <text x="294" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Viscosity Cup</text>
        <text x="294" y="150" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">High VI desired</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'V, Flash, Cloud, Carbon, Aniline, Drop', keyPoint: 'Which 2 properties should be LOW in good oil?', equationBlank: 'VI = (L − U) × 100 / (___ − ___)', labelCount: 3 }
  },

  23: {
    id: 23, subject: 'chem', code: 'Q23', refCode: 'C23',
    title: '12 Principles of Green Chemistry',
    hook: 'PRODUCTIVELY',
    unpack: [
      'P — Prevent waste; R — Renewables; O — Omit derivatives; D — Degradable',
      'U — Use safe methods; C — Catalysts; T — Temp & pressure ambient',
      'I — In-process monitoring; V — Very few auxiliaries',
      'E — E-factor (minimise waste to maximise feed in product; see VERIFY.md)',
      'L — Low toxicity; Y — Yes, it is safe! (Examples: adipic acid, ibuprofen, polycarbonate)'
    ],
    equations: '% Atom Economy = <span class="v4-frac"><span>MW of Desired Product</span><span>&Sigma; MW of All Reactants</span></span> &times; 100',
    symbols: ['E-factor = kg waste / kg product', 'Green ibuprofen: 3 steps (vs 6)', 'Target AE → 100%'],
    story: 'A dirty factory throws smoke out one end (waste). A green factory loops catalysts and solvents back inside so nearly every atom lands inside the product!',
    drawSteps: ['1. Top straight dirty route arrow with waste cloud', '2. Bottom green closed loop recycling catalyst'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Dirty vs Green route">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M28 50 H290"/>
        <path d="M282 44 l10 6 l-10 6"/>
        <path d="M160 50 V24"/><ellipse cx="160" cy="18" rx="34" ry="10" stroke-dasharray="3 2"/>
        <text x="160" y="21" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Toxic Waste↑</text>
        <text x="315" y="53" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Dirty</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="64" y="96" width="90" height="34" rx="8"/>
        <rect x="206" y="96" width="90" height="34" rx="8"/>
        <path d="M154 113 H206"/>
        <path d="M251 130 Q180 162 109 130"/>
        <text x="109" y="116" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Reactants</text>
        <text x="251" y="116" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Product (AE↑)</text>
        <text x="180" y="156" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">↺ Catalyst &amp; Solvent Recycle Loop</text>
      </g>
    </svg>`,
    testMe: { hookHint: '12-letter adverb for efficient work', keyPoint: 'Formula for % Atom Economy?', equationBlank: '%AE = (Desired product MW / __________) × 100', labelCount: 2 }
  },

  24: {
    id: 24, subject: 'chem', code: 'Q24', refCode: 'C24',
    title: 'H₂–O₂ Alkaline Fuel Cell',
    hook: 'H-A-K-C-O',
    unpack: [
      'H — H₂ fuel enters at Anode (−)',
      'A — Anode oxidises H₂: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻',
      'K — KOH (aq) electrolyte sits in the middle (OH⁻ travels C → A)',
      'C — Cathode reduces O₂: O₂ + 2H₂O + 4e⁻ → 4OH⁻',
      'O — O₂ enters right; only byproduct = pure water! (60–70% eff.; space/submarines)'
    ],
    equations: 'Anode: 2H<sub>2</sub> + 4OH<sup>&minus;</sup> &rarr; 4H<sub>2</sub>O + 4e<sup>&minus;</sup><br>Cathode: O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>&minus;</sup> &rarr; 4OH<sup>&minus;</sup><br>Net: 2H<sub>2</sub> + O<sub>2</sub> &rarr; 2H<sub>2</sub>O <small>(&eta; = 60–70%)</small>',
    symbols: ['e⁻ flows external A → C', 'OH⁻ migrates internal C → A', 'KOH = 25–40% aq. electrolyte'],
    story: 'Read the box left to right: H-A-K-C-O! Hydrogen walks in left, electrons sprint across the top wire, OH⁻ swims back left through KOH soup, and pure drinking water drips out.',
    drawSteps: ['1. Outer cell box with 2 porous striped electrodes', '2. Top wire with e⁻ going right to load', '3. H₂ in left, O₂ in right, OH⁻ arrow left inside'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="H2-O2 Fuel Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="64" y="48" width="232" height="92" rx="4"/>
        <rect x="108" y="48" width="20" height="92" stroke-dasharray="4 3"/>
        <rect x="232" y="48" width="20" height="92" stroke-dasharray="4 3"/>
        <text x="180" y="88" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">KOH (aq)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M118 48 V20 H242 V48"/>
        <circle cx="180" cy="20" r="10"/><text x="180" y="23" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Load</text>
        <text x="148" y="15" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">e⁻ →</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M26 78 H64 M296 78 H334 M218 112 H142"/>
        <text x="38" y="72" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">H₂ →</text>
        <text x="322" y="72" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">← O₂</text>
        <text x="180" y="126" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">← OH⁻</text>
        <text x="118" y="156" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Anode (−)</text>
        <text x="242" y="156" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Cathode (+)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Read cell left-to-right: H-A-K-C-O', keyPoint: 'Which direction do OH⁻ ions move inside the cell?', equationBlank: 'Anode: 2H₂ + 4OH⁻ → 4____ + 4e⁻', labelCount: 5 }
  },

  25: {
    id: 25, subject: 'chem', code: 'Q25', refCode: 'C25',
    title: 'Explosives (Primary, Low, High)',
    hook: 'TPS: trigger, push, shatter',
    unpack: [
      'T / Primary — Trigger (very sensitive: lead azide PbN₆, mercury fulminate)',
      'P / Low — Push / propellant (slow deflagration: gunpowder, nitrocellulose)',
      'S / High — Shatter / blasting (supersonic detonation: TNT, RDX, nitroglycerine)',
      'Needs stability, oxygen balance & safe handling; uses: mining, tunnels, airbags, oil wells'
    ],
    equations: '4C<sub>3</sub>H<sub>5</sub>(ONO<sub>2</sub>)<sub>3</sub> &rarr; 12CO<sub>2</sub> + 10H<sub>2</sub>O + 6N<sub>2</sub> + O<sub>2</sub> <small>(Nitroglycerine)</small>',
    symbols: ['PbN₆ = Primary detonator', 'Low = Push (subsonic)', 'High = Shatter (supersonic)'],
    story: 'A demolition team works in three steps: flick a light switch (Trigger/Primary), fire a cannonball push (Low/Propellant), and shatter solid granite (High/TNT, RDX).',
    drawSteps: ['1. Root box "Explosives"', '2. Three branches: Primary, Low, High', '3. Vertical sensitivity arrow (highest at Primary)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Explosives 3-branch tree">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="112" y="16" width="136" height="30" rx="6"/>
        <text x="180" y="35" font-size="10.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">EXPLOSIVES</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M180 46 V68 M60 68 H300 M60 68 V88 M180 68 V88 M300 68 V88"/>
        <rect x="16" y="88" width="88" height="50" rx="5"/><rect x="136" y="88" width="88" height="50" rx="5"/><rect x="256" y="88" width="88" height="50" rx="5"/>
        <text x="60" y="106" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Primary</text><text x="60" y="122" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Trigger • PbN₆</text>
        <text x="180" y="106" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Low</text><text x="180" y="122" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Push • Gunpowder</text>
        <text x="300" y="106" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">High</text><text x="300" y="122" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Shatter • TNT/RDX</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M300 152 H56 M64 148 l-8 4 l8 4"/>
        <text x="180" y="160" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">← Sensitivity increases</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Trigger, Push, Shatter', keyPoint: 'Differentiate deflagration (low) vs detonation (high)', equationBlank: '4 NG → 12CO₂ + 10H₂O + 6__ + O₂', labelCount: 3 }
  },

  26: {
    id: 26, subject: 'chem', code: 'Q26', refCode: 'C26',
    title: 'Biodegradable Polymers',
    hook: 'CHAM; PPPN',
    unpack: [
      'C — Colonise (microbes attach to polymer surface)',
      'H — Hydrolyse (enzymes chop ester/amide bonds into oligomers)',
      'A — Absorb (microbes eat small molecules)',
      'M — Mineralise (CO₂ + H₂O + biomass back to soil)',
      'PPPN Examples: PLA, PHBV, PGA, Nylon-2-Nylon-6 (sutures, drug capsules, mulch)'
    ],
    equations: 'n CH<sub>3</sub>CH(OH)COOH &rarr; [&minus;O&minus;CH(CH<sub>3</sub>)&minus;CO&minus;]<sub>n</sub> + n H<sub>2</sub>O <small>(PLA)</small>',
    symbols: ['PLA = Polylactic acid', 'PHBV = Bio-polyester', 'PGA = Polyglycolic acid'],
    story: 'A green cycle: microbes Colonise a corn-starch cup, Hydrolyse its chains, Absorb the crumbs, and Mineralise them straight back into plant food (CO₂ + H₂O)!',
    drawSteps: ['1. Circle of 4 curved cycle arrows', '2. Label C, H, A, M around loop', '3. Add PPPN list in centre'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Biodegradable cycle">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M180 28 A56 56 0 0 1 236 84"/>
        <path d="M236 84 A56 56 0 0 1 180 140"/>
        <path d="M180 140 A56 56 0 0 1 124 84"/>
        <path d="M124 84 A56 56 0 0 1 180 28"/>
      </g>
      <g data-stroke="2" fill="currentColor" stroke="none" font-size="9.5" font-weight="700" text-anchor="middle">
        <text x="180" y="20">1. Colonise</text>
        <text x="292" y="88">2. Hydrolyse</text>
        <text x="180" y="156">3. Absorb</text>
        <text x="66" y="88">4. Mineralise</text>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="8.5" text-anchor="middle">
        <text x="180" y="74" font-weight="700">PPPN</text>
        <text x="180" y="88">PLA • PHBV</text>
        <text x="180" y="102">PGA • Nylon-2-6</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4-step cycle CHAM + 4 polymers PPPN', keyPoint: 'Which 2 medical uses rely on biodegradable polymers?', equationBlank: 'n Lactic acid → ___ + n H₂O', labelCount: 4 }
  },

  27: {
    id: 27, subject: 'chem', code: 'Q27', refCode: 'C27',
    title: 'Conducting Polymers',
    hook: 'CD-PN',
    unpack: [
      'C — Conjugation (alternating single/double bonds give π-electron highway)',
      'D — Doping creates mobile charge carriers (10⁸× conductivity boost)',
      'P — p-doping = oxidise with I₂/FeCl₃ → positive holes (+)',
      'N — n-doping = reduce with Na/Li → negative electrons (−)',
      '4 Polymers: Polyacetylene, Polyaniline, Polypyrrole, Polythiophene (OLEDs, batteries, sensors)'
    ],
    equations: 'p-dope: (CH)<sub>n</sub> + <span class="v4-frac"><span>3</span><span>2</span></span>I<sub>2</sub> &rarr; (CH)<sub>n</sub><sup>+</sup>I<sub>3</sub><sup>&minus;</sup><br>n-dope: (CH)<sub>n</sub> + Na &rarr; (CH)<sub>n</sub><sup>&minus;</sup>Na<sup>+</sup>',
    symbols: ['(CH)ₙ = Polyacetylene', 'I₂ = Oxidising p-dopant', 'Na = Reducing n-dopant'],
    story: 'A zig-zag plastic chain starts as a closed road (plain). Sprinkle iodine to pull electrons out — cars leave empty holes (+, p-type). Sprinkle sodium to push extra electrons in (−, n-type). Now current zooms down the highway!',
    drawSteps: ['1. Plain conjugated zig-zag chain', '2. Chain with (+) holes (p-doped, I₂)', '3. Chain with (−) electrons (n-doped, Na)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Conducting polymer doping">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M50 42 L80 28 L110 42 L140 28 L170 42 L200 28 L230 42"/>
        <text x="292" y="40" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Plain (Insulator)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M50 88 L80 74 L110 88 L140 74 L170 88 L200 74 L230 88"/>
        <text x="110" y="70" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">+</text>
        <text x="170" y="70" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">+</text>
        <text x="292" y="86" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">p-doped (I₂, holes)</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M50 134 L80 120 L110 134 L140 120 L170 134 L200 120 L230 134"/>
        <text x="110" y="116" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">−</text>
        <text x="170" y="116" font-size="12" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">−</text>
        <text x="292" y="132" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">n-doped (Na, e⁻)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Conjugation + Doping → P or N', keyPoint: 'Name the 4 conducting polymers', equationBlank: '(CH)ₙ + 3/2 I₂ → (CH)ₙ⁺ ____', labelCount: 3 }
  }
});

Object.assign(window.TRICKS, {
  /* ==================== ME1308 QB-1 (M1.1–M1.12) ==================== */
  'QB1-Q1': {
    id: 'QB1-Q1', subject: 'me', code: 'QB1-Q1', refCode: 'M1.1',
    title: 'Significance of Measurement & Classification of Instruments',
    hook: 'DQ-CAS; EOSFCN',
    unpack: [
      'Significance DQ-CAS: Design, Quality, Control, Automation, Safety',
      'Classes EOSFCN: Energy (Active/Passive), Output (Analog/Digital), Signal, Function, Contact, Nature'
    ],
    equations: 'Measurement = <span class="v4-frac"><span>Unknown Quantity</span><span>Known Standard</span></span>',
    symbols: ['Active = Self-generating (thermocouple)', 'Passive = Externally powered (strain gauge)', 'See VERIFY.md convention note'],
    story: 'Think of a doctor’s clinic: checking weight/fever ensures DQ-CAS (Design, Quality, Control, Automation, Safety). Tools split into self-powered gauges beside a battery-powered float pot.',
    drawSteps: ['1. Active self-powered dial gauge (fluid driven)', '2. Passive float potentiometer wired to battery'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Active vs Passive Instruments">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="92" cy="78" r="36"/><path d="M92 78 L114 58"/><path d="M92 114 V136"/>
        <text x="92" y="150" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Active (Fluid-powered)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="218" y="46" width="84" height="58"/><circle cx="246" cy="84" r="10"/>
        <path d="M246 74 V56 H286"/><rect x="268" y="114" width="32" height="16"/>
        <path d="M268 122 H218 V104 M300 122 H316 V70 H286"/>
        <text x="284" y="125" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Batt</text>
        <text x="260" y="150" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Passive (Ext. power)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'DQ-CAS significance + EOSFCN classes', keyPoint: 'Differentiate Active vs Passive with 1 example each', equationBlank: 'Measurement = Unknown / ________', labelCount: 2 }
  },

  'QB1-Q2': {
    id: 'QB1-Q2', subject: 'me', code: 'QB1-Q2', refCode: 'M1.2',
    title: 'Generalized Measurement System (Spring Balance)',
    hook: 'S-C-M-T-P-P',
    unpack: [
      'S — Sense (Primary sensing element: weighing platform)',
      'C — Convert (Variable conversion: spring)',
      'M — Manipulate (Variable manipulation: rack & pinion)',
      'T — Transmit (Data transmission: linkage/shaft)',
      'P — Process (Data processing / scaling)',
      'P — Present / Store (Dial & pointer)'
    ],
    equations: 'Output = f (Measurand)',
    symbols: ['Measurand = Input physical quantity', 'Spring = Force → displacement', 'Rack-pinion = Linear → rotary'],
    story: 'Step onto a bathroom scale and trace the journey S-C-M-T-P-P: feet press Platform (Sense), Spring squeezes (Convert), Rack-pinion multiplies (Manipulate), shaft carries it (Transmit), gears scale (Process), needle shows kg (Present)!',
    drawSteps: ['1. Six connected block stages in a row', '2. Label S, C, M, T, P, P inside blocks', '3. Write spring balance parts underneath'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Generalized Measurement System">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="6" y="54" width="50" height="44" rx="4"/><rect x="66" y="54" width="50" height="44" rx="4"/>
        <rect x="126" y="54" width="50" height="44" rx="4"/><rect x="186" y="54" width="50" height="44" rx="4"/>
        <rect x="246" y="54" width="50" height="44" rx="4"/><rect x="306" y="54" width="48" height="44" rx="4"/>
        <path d="M56 76 H66 M116 76 H126 M176 76 H186 M236 76 H246 M296 76 H306"/>
      </g>
      <g data-stroke="2" fill="currentColor" stroke="none" font-size="11" font-weight="700" text-anchor="middle">
        <text x="31" y="80">S</text><text x="91" y="80">C</text><text x="151" y="80">M</text>
        <text x="211" y="80">T</text><text x="271" y="80">P</text><text x="330" y="80">P</text>
      </g>
      <g data-stroke="3" fill="currentColor" stroke="none" font-size="7.6" text-anchor="middle">
        <text x="31" y="114">Platform</text><text x="91" y="114">Spring</text><text x="151" y="114">Rack/Pin.</text>
        <text x="211" y="114">Linkage</text><text x="271" y="114">Scaling</text><text x="330" y="114">Dial/Ptr</text>
        <text x="180" y="34" font-size="9.5">Sense → Convert → Manipulate → Transmit → Process → Present</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Six stages: S-C-M-T-P-P', keyPoint: 'Map each stage to a spring balance', equationBlank: 'Output = f(___________)', labelCount: 6 }
  },

  'QB1-Q3': {
    id: 'QB1-Q3', subject: 'me', code: 'QB1-Q3', refCode: 'M1.3',
    title: 'Types of Inputs (Desired, Interfering, Modifying)',
    hook: 'DIM',
    unpack: [
      'D — Desired input (i_D): quantity we WANT to measure',
      'I — Interfering input (i_I): ADDS unwanted zero shift (e.g. acceleration on manometer)',
      'M — Modifying input (i_M): MULTIPLIES & changes sensitivity/slope (e.g. temperature)'
    ],
    equations: 'Output = F<sub>D</sub>(i<sub>M</sub>)&middot;i<sub>D</sub> + F<sub>I</sub>(i<sub>M</sub>)&middot;i<sub>I</sub>',
    symbols: ['F_D = Desired transfer function', 'F_I = Interfering transfer function', 'Zero shift = I; Slope change = M'],
    story: 'Listening to music: the song is Desired, a barking dog adds noise (Interfering), and a cracked speaker volume knob warps the whole scale (Modifying)!',
    drawSteps: ['1. Top desired path i_D → F_D → summing circle', '2. Bottom interfering path i_I → F_I → summing circle', '3. Modifying input i_M entering both blocks'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="DIM Inputs Block Diagram">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M22 46 H102"/><rect x="102" y="30" width="90" height="32" rx="4"/><path d="M192 46 H266"/>
        <circle cx="280" cy="76" r="14"/><path d="M294 76 H344"/>
        <text x="62" y="39" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Desired iD</text>
        <text x="147" y="50" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none">FD(iM)</text>
        <text x="280" y="80" font-size="12" text-anchor="middle" fill="currentColor" stroke="none">+</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M22 108 H102"/><rect x="102" y="92" width="90" height="32" rx="4"/><path d="M192 108 H266 L274 88"/>
        <text x="62" y="101" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Interf. iI</text>
        <text x="147" y="112" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none">FI(iM)</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M147 148 V124 M147 92 V62" stroke-dasharray="4 3"/>
        <text x="147" y="159" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Modifying iM ↑ (changes slope)</text>
        <text x="322" y="69" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Output</text>
      </g>
    </svg>`,
    testMe: { hookHint: '3 inputs: D-I-M', keyPoint: 'Which input causes zero shift vs slope change?', equationBlank: 'out = FD(iM)iD + ____·iI', labelCount: 3 }
  },

  'QB1-Q4': {
    id: 'QB1-Q4', subject: 'me', code: 'QB1-Q4', refCode: 'M1.4',
    title: 'Methods of Correction / Compensation for Spurious Inputs',
    hook: 'IFCFO',
    unpack: [
      'I — Inherent insensitivity (pick low-α materials like manganin/invar)',
      'F — High-gain negative Feedback (makes output ≈ x / K_F)',
      'C — Computed correction (apply calibration table / chart)',
      'F — Signal Filtering (remove electrical/mechanical noise)',
      'O — Opposing inputs (dummy gauge / Wheatstone bridge cancels drift)'
    ],
    equations: 'y = <span class="v4-frac"><span>K<sub>A</sub> x</span><span>1 + K<sub>A</sub> K<sub>F</sub></span></span> &asymp; <span class="v4-frac"><span>x</span><span>K<sub>F</sub></span></span> <small>(when K<sub>A</sub>K<sub>F</sub> &gg; 1)</small>',
    symbols: ['K_A = Forward amplifier gain', 'K_F = Stable feedback gain', 'Dummy gauge = Opposing input'],
    story: 'To stop outside noise ruining a call: pick a quiet room (Insensitivity), use a strict thermostat loop (Feedback), adjust with math (Correction), wear noise-cancelling buds (Filtering), or invert the noise wave (Opposing).',
    drawSteps: ['1. Open-loop straight line (sensitive to drift)', '2. Closed-loop with negative feedback return path'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Open vs Closed-loop Feedback">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <text x="180" y="24" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Open-Loop (Sensitive to disturbance)</text>
        <path d="M52 44 H136"/><rect x="136" y="30" width="88" height="28" rx="4"/><path d="M224 44 H308"/>
        <text x="180" y="48" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">K_A</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <text x="180" y="84" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Closed-Loop Feedback (y ≈ x / K_F)</text>
        <path d="M36 108 H84"/><circle cx="96" cy="108" r="12"/><text x="96" y="112" font-size="11" text-anchor="middle" fill="currentColor" stroke="none">−</text>
        <path d="M108 108 H138"/><rect x="138" y="94" width="84" height="28" rx="4"/><path d="M222 108 H324"/>
        <path d="M276 108 V142 H214 M146 142 H96 V120"/><rect x="146" y="130" width="68" height="24" rx="4"/>
        <text x="180" y="112" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">K_A</text>
        <text x="180" y="146" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none">K_F</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'I-F-C-F-O', keyPoint: 'Which gain dominates when K_A·K_F >> 1?', equationBlank: 'y ≈ x / ____', labelCount: 2 }
  },

  'QB1-Q5': {
    id: 'QB1-Q5', subject: 'me', code: 'QB1-Q5', refCode: 'M1.5',
    title: 'Static Characteristics of Measuring Instruments',
    hook: 'APSLHR + DDTR',
    unpack: [
      'APSLHR: Accuracy, Precision, Sensitivity, Linearity, Hysteresis, Repeatability',
      'DDTR: Drift (zero/span shift), Dead zone, Threshold, Resolution'
    ],
    equations: 'Error = A<sub>m</sub> &minus; A<sub>t</sub> &nbsp;|&nbsp; S = <span class="v4-frac"><span>&Delta;out</span><span>&Delta;in</span></span> &nbsp;|&nbsp; %NL = <span class="v4-frac"><span>max dev &times; 100</span><span>FS</span></span>',
    symbols: ['A_m = Measured; A_t = True', 'S = Slope of calibration curve', 'FS = Full scale'],
    story: 'Think of 4 tiny graphs pinned on one sheet: straight slope (Sensitivity/Linearity), football loop (Hysteresis), flat nap at start (Dead zone), and shifted ladder line (Zero Drift).',
    drawSteps: ['1. Slope line (Linearity & Sensitivity)', '2. Hysteresis loop (up vs down path)', '3. Dead zone flat start', '4. Drift shifted parallel line'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="4 Static Characteristic Graphs">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M18 72 H82 M18 72 V18"/><line x1="18" y1="72" x2="78" y2="24"/>
        <text x="50" y="86" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Slope (S)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M108 72 H172 M108 72 V18"/><path d="M108 72 Q140 58 168 24 Q138 36 108 72"/>
        <text x="140" y="86" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Hysteresis</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M198 72 H262 M198 72 V18"/><path d="M198 72 H222 L258 24"/>
        <text x="230" y="86" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Dead zone</text>
      </g>
      <g data-stroke="4" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M288 72 H346 M288 72 V18"/><line x1="288" y1="72" x2="340" y2="30"/><line x1="288" y1="58" x2="340" y2="16" stroke-dasharray="4 3"/>
        <text x="317" y="86" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Zero Drift</text>
        <text x="180" y="124" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">APSLHR (Good: high A, P, S, L, R; low H)</text>
        <text x="180" y="142" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">DDTR: Drift • Dead zone • Threshold • Resolution</text>
      </g>
    </svg>`,
    testMe: { hookHint: '6 core + 4 error/limit terms', keyPoint: 'Differentiate Threshold vs Resolution', equationBlank: 'S = Δ___ / Δ___', labelCount: 4 }
  },

  'QB1-Q6': {
    id: 'QB1-Q6', subject: 'me', code: 'QB1-Q6', refCode: 'M1.6',
    title: 'Dynamic Characteristics & First-Order Response',
    hook: 'SR-LFD; 63-98',
    unpack: [
      'SR-LFD: Speed of response, Response time, Lag, Fidelity, Dynamic error',
      'Standard test inputs: Step, Ramp, Sinusoidal',
      '63-98 rule: 1st-order step reaches 63.2% at t = τ, 98% at t = 4τ'
    ],
    equations: '&tau;<span class="v4-frac"><span>dy</span><span>dt</span></span> + y = Kx &nbsp;|&nbsp; y(t) = KA(1 &minus; e<sup>&minus;t/&tau;</sup>)<br>Sine ratio: <span class="v4-frac"><span>1</span><span>&radic;(1 + &omega;<sup>2</sup>&tau;<sup>2</sup>)</span></span>',
    symbols: ['τ = Time constant', '63.2% = 1 − e⁻¹ at t = τ', 'ω = Angular frequency'],
    story: 'Pour hot tea over a thermometer (Step): it climbs fast, hits 63.2% at one time-constant τ, and virtually settles (98%) by 4τ!',
    drawSteps: ['1. Three mini input shapes: Step, Ramp, Sine', '2. Exponential step response curve marked τ (63.2%) & 4τ (98%)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Dynamic inputs and 1st-order curve">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M22 64 V40 H70"/><text x="46" y="78" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Step</text>
        <path d="M100 64 L148 36"/><text x="124" y="78" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Ramp</text>
        <path d="M174 52 Q188 30 202 52 T230 52"/><text x="202" y="78" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Sine</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M40 144 H326 M40 144 V92"/><line x1="40" y1="98" x2="320" y2="98" stroke-dasharray="4 3" stroke-width="1.2"/>
        <path d="M40 144 Q88 100 220 99 H320"/>
        <line x1="94" y1="144" x2="94" y2="114" stroke-dasharray="3 2"/><text x="94" y="156" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">τ (63.2%)</text>
        <line x1="226" y1="144" x2="226" y2="99" stroke-dasharray="3 2"/><text x="226" y="156" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">4τ (98%)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'SR-LFD + 63% / 98%', keyPoint: 'Name the 3 standard dynamic test inputs', equationBlank: 'y(t) = KA(1 − e^(____))', labelCount: 3 }
  },

  'QB1-Q7': {
    id: 'QB1-Q7', subject: 'me', code: 'QB1-Q7', refCode: 'M1.7',
    title: 'Electrical Resistance Strain Gauge & Gauge Factor',
    hook: '1-2ν-ρ',
    unpack: [
      'Piezoresistive foil grid bonded on thin insulating backing',
      'Derived from R = ρL/A → K = 1 + 2ν + (dρ/ρ)/ε',
      'Metal K ≈ 2; Semiconductor K ≈ 100+ (dominated by dρ/ρ)',
      'Dummy gauge compensates temperature drift in Wheatstone bridge'
    ],
    equations: '<span class="v4-frac"><span>dR</span><span>R</span></span> = (1 + 2&nu;)&epsilon; + <span class="v4-frac"><span>d&rho;</span><span>&rho;</span></span> &nbsp;|&nbsp; K = 1 + 2&nu; + <span class="v4-frac"><span>(d&rho;/&rho;)</span><span>&epsilon;</span></span><br>Quarter bridge: V<sub>o</sub> &asymp; <span class="v4-frac"><span>V<sub>s</sub> K &epsilon;</span><span>4</span></span>',
    symbols: ['ν = Poisson ratio', 'ε = ΔL/L (strain)', 'K = Gauge factor'],
    story: 'Stretch an S-shaped wire: it gets longer (+1), skinnier (−2ν area drop → +2ν resistance), AND its material resistivity shifts (+dρ/ρ). Put it in a diamond Wheatstone bridge to read micro-strain!',
    drawSteps: ['1. S-shaped foil grid with two lead tabs', '2. Diamond Wheatstone bridge with V_s & V_o'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Strain gauge foil and bridge">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="26" y="34" width="126" height="96" rx="8" stroke-dasharray="4 3"/>
        <path d="M46 116 V48 H64 V110 H82 V48 H100 V110 H118 V48 H134 V116"/>
        <text x="89" y="148" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Foil Grid (R = ρL/A)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="260,32 322,82 260,132 198,82"/>
        <path d="M260 32 V18 M260 132 V146 M198 82 H322"/>
        <circle cx="260" cy="82" r="10"/><text x="260" y="85" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Vo</text>
        <text x="260" y="14" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Vs</text>
        <text x="260" y="156" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Vo ≈ Vs·K·ε / 4</text>
      </g>
    </svg>`,
    testMe: { hookHint: '1 + 2ν + ρ term', keyPoint: 'Typical gauge factor for metal vs semiconductor?', equationBlank: 'K = 1 + ___ + (dρ/ρ)/ε', labelCount: 2 }
  },

  'QB1-Q8': {
    id: 'QB1-Q8', subject: 'me', code: 'QB1-Q8', refCode: 'M1.8',
    title: 'Bourdon Tube Pressure Gauge',
    hook: 'OVAL-CLSP',
    unpack: [
      'OVAL — Oval cross-section tube tries to become round under pressure',
      'C — C-shaped tube tends to straighten out at its free tip',
      'L-S-P — Link → Sector (quarter gear) → Pinion → Pointer',
      'Hairspring removes backlash; Pressure classes: GEEHV (Gravity, Elastic, Electrical, High, Vacuum)'
    ],
    equations: 'P<sub>abs</sub> = P<sub>atm</sub> + P<sub>gauge</sub>',
    symbols: ['C-tube = Oval cross-section', 'Hairspring = Eliminates gear play', 'GEEHV = 5 gauge classes'],
    story: 'Blow into a curled party horn: its oval mouth rounds out and the tail straightens! Hook that tip to a Link, quarter-gear Sector, tiny Pinion gear, and watch the needle sweep.',
    drawSteps: ['1. Big C-shaped Bourdon tube with inlet', '2. Link connected to quarter-gear Sector', '3. Small Pinion gear & dial Pointer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Bourdon Tube Gauge">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M132 132 A64 64 0 1 1 214 58"/>
        <path d="M140 120 A50 50 0 1 1 206 64"/>
        <path d="M214 58 L206 64 M132 132 V154"/>
        <text x="116" y="152" font-size="8" text-anchor="end" fill="currentColor" stroke="none">P in ↑</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <line x1="210" y1="61" x2="236" y2="108"/>
        <path d="M218 118 A36 36 0 0 1 258 98"/>
        <text x="234" y="132" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Sector</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="176" cy="84" r="10"/><line x1="176" y1="84" x2="220" y2="44" stroke-width="2.2"/>
        <text x="292" y="76" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">OVAL → Round</text>
        <text x="292" y="92" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">C → Link → Sector</text>
        <text x="292" y="108" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">→ Pinion → Needle</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'OVAL cross-section + C-L-S-P chain', keyPoint: 'Role of hairspring inside Bourdon gauge?', equationBlank: 'Pabs = Patm + ______', labelCount: 4 }
  },

  'QB1-Q9': {
    id: 'QB1-Q9', subject: 'me', code: 'QB1-Q9', refCode: 'M1.9',
    title: 'Strain Gauge Diaphragm Pressure Cell',
    hook: 'CTES',
    unpack: [
      'C-T — Centre of deflected diaphragm is in TENSION (+ε)',
      'E-S — Edge near clamp is in compression / SQUEEZE (−ε)',
      'Four gauges wired as FULL Wheatstone bridge → max sensitivity & temperature cancels'
    ],
    equations: 'V<sub>o</sub> = V<sub>s</sub> K &epsilon; &nbsp;|&nbsp; y = <span class="v4-frac"><span>3 P R<sup>4</sup> (1 &minus; &nu;<sup>2</sup>)</span><span>16 E t<sup>3</sup></span></span>',
    symbols: ['P = Pressure; R = Radius', 't = Thickness; E = Young’s modulus', '4× output vs quarter bridge'],
    story: 'Push down on a drum skin: the middle stretches tight (Centre Tension), while the rim gets squished (Edge Squeeze). Place 2 gauges in the middle and 2 on the edge for a self-compensating full bridge!',
    drawSteps: ['1. Curved diaphragm with T inside, C near edges', '2. Full 4-arm Wheatstone diamond bridge'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Diaphragm Pressure Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M26 70 V120 M162 70 V120"/>
        <path d="M26 86 Q94 128 162 86"/>
        <path d="M94 34 V82 M88 74 l6 8 l6-8"/>
        <text x="94" y="28" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Pressure P ↓</text>
        <text x="94" y="122" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">T (Centre)</text>
        <text x="44" y="106" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">C</text>
        <text x="144" y="106" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">C</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="274,34 332,84 274,134 216,84"/>
        <line x1="216" y1="84" x2="332" y2="84"/><circle cx="274" cy="84" r="10"/>
        <text x="274" y="87" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Vo</text>
        <text x="274" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Full Bridge: Vo = Vs·K·ε</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Centre Tension, Edge Squeeze', keyPoint: 'Why use 4 gauges instead of 1?', equationBlank: 'Vo = Vs · K · __ (full bridge)', labelCount: 3 }
  },

  'QB1-Q10': {
    id: 'QB1-Q10', subject: 'me', code: 'QB1-Q10', refCode: 'M1.10',
    title: 'McLeod Vacuum Gauge',
    hook: 'SQUEEZE-BOYLE',
    unpack: [
      'Trap low-pressure gas in bulb volume V, raise Hg to SQUEEZE it into closed capillary (area a)',
      'Read height difference h between open reference & closed capillary',
      'Absolute gauge (calibration standard); NOT usable for condensable vapours (water/oil)'
    ],
    equations: 'P<sub>1</sub> V = (P<sub>1</sub> + h) a h &rArr; P<sub>1</sub> = <span class="v4-frac"><span>a h<sup>2</sup></span><span>V &minus; a h</span></span> &asymp; <span class="v4-frac"><span>a h<sup>2</sup></span><span>V</span></span>',
    symbols: ['V = Bulb volume', 'a = Capillary cross-section area', 'h = Hg column difference'],
    story: 'Play Boyle’s Law squeeze: trap a tiny whiff of invisible vacuum inside a big glass bulb, push mercury up like a piston to jam it into a skinny straw, then measure height h!',
    drawSteps: ['1. Big glass bulb V with top closed capillary', '2. Open parallel reference capillary', '3. Hg level difference h between tops'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="McLeod Vacuum Gauge">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="150" cy="96" r="36"/><path d="M144 60 V22 H156 V60"/>
        <path d="M150 132 V150"/>
        <text x="150" y="100" font-size="10" text-anchor="middle" fill="currentColor" stroke="none">Bulb V</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M210 144 V22 H222 V144"/>
        <path d="M150 144 H210 M114 42 H210"/>
        <text x="104" y="45" font-size="8" text-anchor="end" fill="currentColor" stroke="none">Vacuum In</text>
      </g>
      <g data-stroke="3" fill="none" stroke="currentColor" stroke-width="1.8">
        <line x1="144" y1="50" x2="156" y2="50" stroke-width="3"/>
        <line x1="210" y1="30" x2="222" y2="30" stroke-width="3"/>
        <path d="M240 30 V50 M234 30 H246 M234 50 H246"/>
        <text x="256" y="44" font-size="9.5" font-weight="700" fill="currentColor" stroke="none">h</text>
        <text x="278" y="108" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">P₁ ≈ a·h² / V</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Squeeze gas using Boyle’s Law', keyPoint: 'Why can McLeod NOT measure wet vapours?', equationBlank: 'P₁ = a·h² / (___ − ah)', labelCount: 3 }
  },

  'QB1-Q11': {
    id: 'QB1-Q11', subject: 'me', code: 'QB1-Q11', refCode: 'M1.11',
    title: 'Bridgman High-Pressure Gauge',
    hook: 'B-M-K-B',
    unpack: [
      'B — Bellows transfers external high pressure into chamber',
      'M — Manganin wire coil (low temperature sensitivity, high stability)',
      'K — Kerosene oil fills chamber to apply uniform hydrostatic pressure',
      'B — Wheatstone Bridge reads tiny ΔR change at very high pressure'
    ],
    equations: 'R = R<sub>0</sub>(1 + b &Delta;P) &nbsp;|&nbsp; b &asymp; 2.5 &times; 10<sup>&minus;11</sup> Pa<sup>&minus;1</sup>',
    symbols: ['R₀ = Base resistance', 'b = Pressure coeff. of resistance', 'Manganin = Cu-Mn-Ni alloy'],
    story: 'A heavy steel safe holds a Manganin spring soaking in Kerosene. External pressure squeezes a Bellows lid, shifting coil resistance read by a diamond Bridge outside!',
    drawSteps: ['1. Thick steel high-pressure chamber with kerosene & coil', '2. Two wires out to Wheatstone Bridge diamond'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Bridgman High-Pressure Gauge">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2.4">
        <rect x="28" y="34" width="128" height="96" rx="4"/>
        <path d="M64 114 Q74 96 84 114 T104 114 T124 114" stroke-width="1.8"/>
        <text x="92" y="64" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Kerosene</text>
        <text x="92" y="80" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Manganin Coil</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M156 64 H220 M156 102 H220"/>
        <polygon points="274,34 328,82 274,130 220,82"/>
        <circle cx="274" cy="82" r="9"/><text x="274" y="85" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">ΔR</text>
        <text x="92" y="24" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">High P → Bellows</text>
        <text x="274" y="150" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">R = R₀(1 + bΔP)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Bellows, Manganin, Kerosene, Bridge', keyPoint: 'Why is Manganin chosen over copper?', equationBlank: 'R = R₀(1 + __ ΔP)', labelCount: 3 }
  },

  'QB1-Q12': {
    id: 'QB1-Q12', subject: 'me', code: 'QB1-Q12', refCode: 'M1.12',
    title: 'Knudsen Gauge vs Ionization Vacuum Gauge',
    hook: 'KICK vs ION',
    unpack: [
      'Knudsen (KICK): hot plate molecules KICK cold vane (gas-independent; 10⁻⁶–10⁻² torr)',
      'Ionization (ION): filament electrons ionise gas; measure collector current I_p (gas-dependent; 10⁻⁸–10⁻³ torr)'
    ],
    equations: 'Knudsen: <span class="v4-frac"><span>F</span><span>A</span></span> = <span class="v4-frac"><span>P</span><span>2</span></span>(&radic;<span class="v4-frac"><span>T<sub>1</sub></span><span>T</span></span> &minus; 1) &nbsp;|&nbsp; Ion: P = <span class="v4-frac"><span>I<sub>p</sub></span><span>S &middot; I<sub>e</sub></span></span>',
    symbols: ['I_p = Positive ion current', 'I_e = Electron emission current', 'S = Gauge sensitivity'],
    story: 'Two ultra-vacuum detectives: Knudsen bounces hot billiard balls off a suspended mirror vane (KICK), while Ionization zaps gas atoms inside a triode tube and counts sparks (ION).',
    drawSteps: ['1. Left: Knudsen heated plate, suspended vane & mirror', '2. Right: Ionization triode (filament, grid, collector)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Knudsen vs Ionization">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="26" y="42" width="128" height="90" rx="6"/>
        <line x1="90" y1="22" x2="90" y2="96"/><rect x="76" y="70" width="28" height="24"/>
        <rect x="40" y="64" width="12" height="36" fill="currentColor" opacity="0.35"/>
        <text x="90" y="150" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Knudsen (KICK)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="206" y="42" width="128" height="90" rx="22"/>
        <path d="M234 72 Q242 62 242 86"/>
        <line x1="270" y1="54" x2="270" y2="118" stroke-dasharray="4 4"/>
        <rect x="298" y="62" width="10" height="48"/>
        <text x="270" y="150" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Ionization (ION)</text>
        <text x="270" y="28" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">P = Ip / (S·Ie)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'KICK (vane) vs ION (triode)', keyPoint: 'Which gauge is independent of gas composition?', equationBlank: 'Ionization: P = Ip / (___ · Ie)', labelCount: 2 }
  },

  /* ==================== ME1308 QB-2 (M2.1–M2.10) ==================== */
  'QB2-Q1': {
    id: 'QB2-Q1', subject: 'me', code: 'QB2-Q1', refCode: 'M2.1',
    title: 'Proving Ring (Force Calibration Standard)',
    hook: 'RING-REED',
    unpack: [
      'Elastic alloy steel ring with top/bottom integral bosses',
      'Vibrating reed on one inner side, precision micrometer on opposite side',
      'Zero → apply load → touch reed → subtract readings (static calibration only)'
    ],
    equations: '&delta; = (<span class="v4-frac"><span>&pi;</span><span>4</span></span> &minus; <span class="v4-frac"><span>2</span><span>&pi;</span></span>) <span class="v4-frac"><span>F R<sup>3</sup></span><span>E I</span></span> &asymp; 0.149 <span class="v4-frac"><span>F R<sup>3</sup></span><span>E I</span></span>',
    symbols: ['F = Load; R = Mean radius', 'E = Young’s modulus; I = Moment of inertia', 'δ = Ring deflection'],
    story: 'Squish a giant steel donut vertically: its belly bulges sideways! A buzzing reed tells you the exact instant the micrometer kisses it so you catch zero-play deflection δ.',
    drawSteps: ['1. Thick steel ring circle with top/bottom bosses', '2. Vibrating reed left & micrometer right'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Proving Ring">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="3">
        <circle cx="180" cy="84" r="52"/>
        <rect x="168" y="16" width="24" height="16"/><rect x="168" y="136" width="24" height="16"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M128 84 H158"/><circle cx="164" cy="84" r="4"/>
        <path d="M232 84 H192"/><rect x="198" y="76" width="22" height="16"/>
        <text x="86" y="88" font-size="8.5" text-anchor="end" fill="currentColor" stroke="none">Vibrating Reed</text>
        <text x="242" y="88" font-size="8.5" text-anchor="start" fill="currentColor" stroke="none">Micrometer</text>
        <text x="292" y="140" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">δ ≈ 0.149 FR³/EI</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Steel RING + buzzing REED', keyPoint: 'Main use of proving ring in labs?', equationBlank: 'δ ≈ _____ FR³ / EI', labelCount: 3 }
  },

  'QB2-Q2': {
    id: 'QB2-Q2', subject: 'me', code: 'QB2-Q2', refCode: 'M2.2',
    title: 'Hydraulic Load Cell',
    hook: 'FPA',
    unpack: [
      'F — Force pushes down on Piston over flexible diaphragm',
      'P — Pressure builds in sealed oil chamber',
      'A — Area converts Force to Pressure (F = P × A); Bourdon dial reads it',
      'Needs NO electrical power (safe in explosive areas); temp & leak limits'
    ],
    equations: 'F = P &times; A',
    symbols: ['F = Applied force (N)', 'P = Oil pressure (Pa)', 'A = Effective diaphragm area (m²)'],
    story: 'Stomp a piston onto a sealed oil pan wired straight to a pressure dial: zero electricity, zero sparks, pure F = P × A!',
    drawSteps: ['1. Heavy piston resting on oil chamber & diaphragm', '2. Pipe linking oil chamber to Bourdon dial gauge'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Hydraulic Load Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="64" y="68" width="110" height="58"/><rect x="86" y="42" width="66" height="28"/>
        <path d="M119 14 V38 M113 30 l6 8 l6-8"/>
        <text x="119" y="102" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Sealed Oil</text>
        <text x="148" y="24" font-size="8.5" text-anchor="start" fill="currentColor" stroke="none">F ↓</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M174 102 H242 V92"/>
        <circle cx="268" cy="76" r="28"/><path d="M268 76 L286 60"/>
        <text x="268" y="122" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Bourdon Dial</text>
        <text x="180" y="150" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">F = P × A (No power needed)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '3 letters: F, P, A', keyPoint: 'Why is it preferred in explosive chemical plants?', equationBlank: 'F = ___ × ___', labelCount: 3 }
  },

  'QB2-Q3': {
    id: 'QB2-Q3', subject: 'me', code: 'QB2-Q3', refCode: 'M2.3',
    title: 'Strain Gauge Load Cell',
    hook: '2A-2C',
    unpack: [
      '2A — Two Axial gauges compress (−ε) under vertical load',
      '2C — Two Circumferential (Poisson) gauges stretch (+νε)',
      'Full bridge cancels temperature & bending; bridge gain = 2(1 + ν)'
    ],
    equations: 'dV<sub>o</sub> = 2(1 + &nu;)<span class="v4-frac"><span>dR</span><span>R</span></span> <span class="v4-frac"><span>V<sub>s</sub></span><span>4</span></span> = <span class="v4-frac"><span>(1 + &nu;) K &epsilon; V<sub>s</sub></span><span>2</span></span> &nbsp;|&nbsp; &epsilon; = <span class="v4-frac"><span>F</span><span>A E</span></span>',
    symbols: ['ν = Poisson ratio', 'dR/R = Kε', 'See VERIFY.md equivalence note'],
    story: 'Squash a beer can vertically: its height shrinks (2 Axial gauges squeeze), its waist puffs out (2 Circumferential gauges stretch). All 4 join a diamond bridge!',
    drawSteps: ['1. Load cylinder with 2 vertical & 2 horizontal gauges', '2. Diamond full Wheatstone bridge'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Strain Gauge Load Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="64" y="42" width="76" height="84" rx="6"/>
        <rect x="80" y="64" width="12" height="36"/><rect x="112" y="64" width="12" height="36"/>
        <rect x="84" y="106" width="36" height="10"/><rect x="84" y="48" width="36" height="10"/>
        <text x="102" y="28" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Force F ↓</text>
        <text x="102" y="144" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">2 Axial + 2 Hoop</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="266,34 322,82 266,130 210,82"/>
        <line x1="210" y1="82" x2="322" y2="82"/><circle cx="266" cy="82" r="9"/>
        <text x="266" y="85" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Vo</text>
        <text x="266" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Gain = 2(1 + ν)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '2 Axial + 2 Circumferential', keyPoint: 'Which 2 unwanted effects does the full bridge cancel?', equationBlank: 'dVo = 2(1 + __)(dR/R)(Vs/4)', labelCount: 3 }
  },

  'QB2-Q4': {
    id: 'QB2-Q4', subject: 'me', code: 'QB2-Q4', refCode: 'M2.4',
    title: 'Strain Gauge Torsion Meter (Torque & Power)',
    hook: '45-TWIST',
    unpack: [
      'Gauges bonded at ±45° helices (max principal tensile/compressive strain)',
      'Two stretch (+ε), two squeeze (−ε); slip rings bring signal off rotating shaft',
      'Insensitive to axial thrust & bending moments'
    ],
    equations: '&tau; = <span class="v4-frac"><span>16 T</span><span>&pi; D<sup>3</sup></span></span> &nbsp;|&nbsp; &epsilon; = <span class="v4-frac"><span>8 T</span><span>&pi; D<sup>3</sup> G</span></span> &nbsp;|&nbsp; P = <span class="v4-frac"><span>2&pi; N T</span><span>60</span></span>',
    symbols: ['T = Torque (N·m)', 'D = Shaft diameter; G = Shear modulus', 'N = Speed (rpm)'],
    story: 'Wring a wet towel: the fibres pull tight along 45° diagonal spirals! Tape 4 gauges along ±45° and pick up the signal through brass slip rings.',
    drawSteps: ['1. Rotating shaft with ±45° crossed gauges', '2. Brass slip rings & brushes at one end'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Torsion meter shaft">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="44" y="60" width="210" height="44" rx="4"/>
        <line x1="120" y1="64" x2="156" y2="100" stroke-width="2.6"/>
        <line x1="156" y1="64" x2="120" y2="100" stroke-width="2.6"/>
        <text x="138" y="48" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">±45° Crossed Gauges</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <ellipse cx="274" cy="82" rx="8" ry="26"/><ellipse cx="294" cy="82" rx="8" ry="26"/>
        <path d="M274 56 V36 M294 56 V36"/>
        <text x="284" y="132" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Slip Rings</text>
        <text x="180" y="150" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">P = 2πNT / 60 • τ = 16T / πD³</text>
      </g>
    </svg>`,
    testMe: { hookHint: '45° twist on rotating shaft', keyPoint: 'Why are gauges mounted at ±45° instead of 0°?', equationBlank: 'P = 2πNT / ___', labelCount: 3 }
  },

  'QB2-Q5': {
    id: 'QB2-Q5', subject: 'me', code: 'QB2-Q5', refCode: 'M2.5',
    title: 'Pneumatic Load Cell (Flapper-Nozzle)',
    hook: 'LFNP',
    unpack: [
      'L — Load pushes platform/diaphragm down',
      'F-N — Flapper moves closer & restricts air Nozzle',
      'P — Back-Pressure builds inside chamber until P×A balances Load F',
      'Intrinsic fire-safe & clean (food/pharma); needs dry regulated air'
    ],
    equations: 'F = p &times; A',
    symbols: ['p = Balanced back-pressure', 'A = Effective diaphragm area', 'Flapper-nozzle = Air servo valve'],
    story: 'Put your thumb near a whistling air nozzle: push harder (Load), the gap shrinks, air back-pressure climbs until it pushes your thumb back into exact balance!',
    drawSteps: ['1. Load pan, diaphragm & stem above nozzle', '2. Air supply inlet & pressure gauge outlet'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Pneumatic Load Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="116" y="42" width="128" height="14"/><path d="M180 18 V40"/>
        <rect x="92" y="72" width="176" height="50"/><path d="M180 56 V92"/><line x1="158" y1="92" x2="202" y2="92"/>
        <path d="M174 122 V98 H186 V122"/>
        <text x="180" y="14" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Load F ↓</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M36 96 H92 M268 96 H312"/>
        <circle cx="328" cy="96" r="16"/><text x="328" y="99" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">P</text>
        <text x="64" y="88" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Air In →</text>
        <text x="180" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Flapper-Nozzle • F = p × A</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Load → Flapper → Nozzle → Pressure', keyPoint: 'One advantage & one disadvantage vs hydraulic?', equationBlank: 'Balance: F = __ × __', labelCount: 3 }
  },

  'QB2-Q6': {
    id: 'QB2-Q6', subject: 'me', code: 'QB2-Q6', refCode: 'M2.6',
    title: 'Orifice Plate Flow Meter',
    hook: 'PVC-06',
    unpack: [
      'P — Thin flat Plate with concentric/eccentric hole bolted in pipe',
      'VC — Jet pinches past hole to narrowest point = Vena Contracta',
      '0.6 — Discharge coefficient Cd ≈ 0.6; cheap & compact, high permanent head loss'
    ],
    equations: 'Q = C<sub>d</sub> <span class="v4-frac"><span>A<sub>0</sub> A<sub>1</sub> &radic;(2 g h)</span><span>&radic;(A<sub>1</sub><sup>2</sup> &minus; A<sub>0</sub><sup>2</sup>)</span></span> &nbsp;|&nbsp; h = x(<span class="v4-frac"><span>S<sub>m</sub></span><span>S</span></span> &minus; 1)',
    symbols: ['A₀ = Orifice area; A₁ = Pipe area', 'Cd ≈ 0.6', 'x = Manometer deflection'],
    story: 'Hold a coin with a hole inside a hose: water shoots through, pinches tighter at the Vena Contracta, and drops pressure read by a U-tube below!',
    drawSteps: ['1. Pipe walls & thin vertical orifice plate with hole', '2. Streamlines pinching to Vena Contracta + U-tube manometer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Orifice Flow Meter">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M24 34 H336 M24 96 H336"/>
        <line x1="142" y1="34" x2="142" y2="54" stroke-width="4"/><line x1="142" y1="76" x2="142" y2="96" stroke-width="4"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.6">
        <path d="M40 50 Q120 50 142 58 Q182 62 204 54 T310 50"/>
        <path d="M40 80 Q120 80 142 72 Q182 68 204 76 T310 80"/>
        <path d="M110 96 V142 H200 V96"/><text x="155" y="136" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">U-tube (h)</text>
        <text x="190" y="24" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Vena Contracta (Cd≈0.6)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Plate, Vena Contracta, 0.6', keyPoint: 'Main disadvantage of orifice meter vs venturi?', equationBlank: 'h = x (Sm / __ − 1)', labelCount: 3 }
  },

  'QB2-Q7': {
    id: 'QB2-Q7', subject: 'me', code: 'QB2-Q7', refCode: 'M2.7',
    title: 'Pitot Tube Velocity Measurement',
    hook: 'STOP-HEAD',
    unpack: [
      'Stops flow at nose (stagnation point) → kinetic energy becomes pressure head',
      'Measures local POINT velocity (negligible head loss)',
      'Limitation: very small Δh at low flow speeds'
    ],
    equations: 'h<sub>0</sub> = h<sub>s</sub> + <span class="v4-frac"><span>V<sup>2</sup></span><span>2g</span></span> &nbsp;|&nbsp; V = C<sub>v</sub> &radic;(2 g &Delta;h)',
    symbols: ['h₀ = Stagnation head', 'h_s = Static head', 'C_v ≈ 0.98–0.99'],
    story: 'Stick an L-shaped straw straight into a breeze: wind slams to a dead stop at the mouth and pushes liquid higher up the straw than a plain straight side-hole straw!',
    drawSteps: ['1. Pipe with straight static tube & L-shaped Pitot tube', '2. Liquid height difference Δh'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Pitot Tube">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M26 78 H334 M26 138 H334"/>
        <path d="M126 78 V24 M138 78 V24"/>
        <path d="M206 108 H246 V20 M206 96 H234 V20"/>
        <text x="58" y="112" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Flow V →</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <line x1="126" y1="54" x2="138" y2="54" stroke-width="3"/>
        <line x1="234" y1="30" x2="246" y2="30" stroke-width="3"/>
        <path d="M168 30 V54 M162 30 H174 M162 54 H174"/>
        <text x="184" y="45" font-size="9.5" font-weight="700" fill="currentColor" stroke="none">Δh</text>
        <text x="180" y="154" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">V = Cv √(2gΔh)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'STOP flow → HEAD rises', keyPoint: 'Does Pitot measure point or average velocity?', equationBlank: 'V = Cv √(2g___)', labelCount: 3 }
  },

  'QB2-Q8': {
    id: 'QB2-Q8', subject: 'me', code: 'QB2-Q8', refCode: 'M2.8',
    title: 'Rotameter (Variable-Area Flow Meter)',
    hook: 'TAFF',
    unpack: [
      'T — Tapered vertical glass tube (wider at top)',
      'A — Annular flow Area varies with float height',
      'F — Float rises until forces balance',
      'F — Fixed constant Δp across float (vertical install only!)'
    ],
    equations: 'V<sub>f</sub>(&rho;<sub>f</sub> &minus; &rho;)g = &Delta;p A<sub>f</sub> &nbsp;|&nbsp; Q = C<sub>d</sub> A<sub>a</sub> &radic;<span class="v4-frac"><span>2 g V<sub>f</sub>(&rho;<sub>f</sub> &minus; &rho;)</span><span>A<sub>f</sub> &rho;</span></span>',
    symbols: ['A_a = Annular gap area', 'ρ_f = Float density; ρ = Fluid density', 'Vertical only'],
    story: 'A hovering ping-pong ball inside a V-shaped glass cone: higher flow pushes it higher up the widening tube so the annular gap grows while pressure drop Δp stays FIXED.',
    drawSteps: ['1. Tapered V-shaped vertical tube + float', '2. Three force arrows: W↓, Buoyancy↑, Drag↑'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Rotameter">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M128 24 L152 138 H208 L232 24 Z"/>
        <polygon points="158,76 202,76 190,94 170,94"/>
        <text x="180" y="154" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Flow In ↑ (Vertical Only)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M180 94 V120"/><text x="180" y="130" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">W↓</text>
        <path d="M168 74 V50"/><text x="148" y="48" font-size="8" text-anchor="end" fill="currentColor" stroke="none">Buoyancy↑</text>
        <path d="M192 74 V50"/><text x="214" y="48" font-size="8" text-anchor="start" fill="currentColor" stroke="none">Drag↑</text>
        <text x="294" y="88" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Fixed Δp • A varies</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Tapered, Area, Float, Fixed Δp', keyPoint: 'Can a rotameter be mounted horizontally?', equationBlank: 'Q = Cd · ___ · √[2gVf(ρf−ρ)/(Afρ)]', labelCount: 3 }
  },

  'QB2-Q9': {
    id: 'QB2-Q9', subject: 'me', code: 'QB2-Q9', refCode: 'M2.9',
    title: 'Electromagnetic Flow Meter',
    hook: 'BDV-E',
    unpack: [
      'Faraday’s law: B (field), D (diameter), V (velocity) mutually perpendicular',
      'Zero obstruction & zero pressure drop; works for slurries/acids',
      'MUST be conducting liquid & FULL pipe (cannot measure oil or gas)'
    ],
    equations: 'E = B &middot; D &middot; V &nbsp;|&nbsp; Q = <span class="v4-frac"><span>&pi; D</span><span>4 B</span></span> E = K E',
    symbols: ['B = Magnetic flux density (T)', 'D = Pipe ID (m)', 'V = Mean flow velocity (m/s)'],
    story: 'Put a magnet North on top, South below, electrodes left & right across a full water pipe. As conducting water cuts magnetic lines, voltage E = B·D·V pops straight out!',
    drawSteps: ['1. Pipe cross-section circle with N top, S bottom', '2. Electrodes left & right reading voltage E'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Electromagnetic Flow Meter">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="180" cy="84" r="46"/>
        <rect x="150" y="14" width="60" height="22"/><text x="180" y="29" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">N</text>
        <rect x="150" y="132" width="60" height="22"/><text x="180" y="147" font-size="10" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">S</text>
        <line x1="180" y1="36" x2="180" y2="132" stroke-dasharray="4 3"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M134 84 H98 M226 84 H262"/>
        <circle cx="84" cy="84" r="10"/><circle cx="276" cy="84" r="10"/>
        <text x="84" y="88" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">+</text>
        <text x="276" y="88" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">−</text>
        <text x="312" y="42" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">E = B·D·V</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'B, D, V right angles → E', keyPoint: 'Why can it NOT measure crude oil or air?', equationBlank: 'Q = (πD / 4__) · E', labelCount: 3 }
  },

  'QB2-Q10': {
    id: 'QB2-Q10', subject: 'me', code: 'QB2-Q10', refCode: 'M2.10',
    title: 'Turbine Flow Meter',
    hook: 'SPIN-PULSE',
    unpack: [
      'Flow straightener → spinning rotor → magnetic pick-up coil → pulse counter',
      'Frequency f proportional to flow rate Q; total pulses N gives total volume',
      'High accuracy; needs clean fluid (bearing wear limit)'
    ],
    equations: 'f = K Q &nbsp;|&nbsp; Q = <span class="v4-frac"><span>f</span><span>K</span></span> &nbsp;|&nbsp; Volume = <span class="v4-frac"><span>N</span><span>K</span></span>',
    symbols: ['K = Meter K-factor (pulses/L)', 'f = Pulse frequency (Hz)', 'N = Total pulse count'],
    story: 'A tiny windmill spins inside a pipe; each passing blade clicks a magnetic coil on top into a clean square-wave pulse train — count pulses per second to read exact flow!',
    drawSteps: ['1. Pipe with straightener vanes & spinning propeller', '2. Magnetic pick-up coil & square wave output'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Turbine Flow Meter">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M26 62 H334 M26 122 H334"/>
        <line x1="88" y1="68" x2="88" y2="116"/><line x1="100" y1="68" x2="100" y2="116"/>
        <path d="M168 68 L184 92 L168 116 M176 92 H192"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="160" y="34" width="36" height="28"/>
        <path d="M196 48 H234 V32 H250 V52 H266 V32 H282 V52 H310"/>
        <text x="178" y="24" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Pick-up Coil</text>
        <text x="180" y="144" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Q = f / K • Vol = N / K</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'SPIN blades → PULSE output', keyPoint: 'Which fluid property shortens turbine meter life?', equationBlank: 'Volume = ___ / K', labelCount: 3 }
  }
});

Object.assign(window.TRICKS, {
  /* ==================== ME1308 QB-3 (M3.1–M3.22) ==================== */
  'QB3-Q1': {
    id: 'QB3-Q1', subject: 'me', code: 'QB3-Q1', refCode: 'M3.1',
    title: 'Classification of Temperature Instruments',
    hook: 'E-P-T-R-R',
    unpack: [
      'E — Expansion (liquid-in-glass, bimetallic solid)',
      'P — Pressure / filled thermal system (liquid, gas, vapour)',
      'T — Thermoelectric (Thermocouple: −200 to 1600 °C+)',
      'R — Resistance (RTD Pt100, Thermistor)',
      'R — Radiation / optical pyrometer (non-contact, >700 °C)'
    ],
    equations: 'K = &deg;C + 273.15 &nbsp;|&nbsp; &deg;F = <span class="v4-frac"><span>9C</span><span>5</span></span> + 32',
    symbols: ['Non-contact = Radiation pyrometer', 'Contact = E, P, T, R', 'K = Absolute Kelvin'],
    story: 'Climb a temperature ladder from ice to furnace: start with Expansion sticks & Pressure bulbs, move to Thermocouple wires & Resistance coils, and stand back with a Radiation telescope when metal glows red-hot!',
    drawSteps: ['1. Five-branch classification tree (E, P, T, R, R)', '2. Temperature range bar underneath'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Temperature instruments tree">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="112" y="14" width="136" height="24" rx="5"/><text x="180" y="30" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">TEMPERATURE</text>
        <path d="M180 38 V54 M38 54 H322 M38 54 V72 M109 54 V72 M180 54 V72 M251 54 V72 M322 54 V72"/>
        <rect x="10" y="72" width="56" height="36" rx="4"/><text x="38" y="94" font-size="7.8" text-anchor="middle" fill="currentColor" stroke="none">Expand</text>
        <rect x="81" y="72" width="56" height="36" rx="4"/><text x="109" y="94" font-size="7.8" text-anchor="middle" fill="currentColor" stroke="none">Press.</text>
        <rect x="152" y="72" width="56" height="36" rx="4"/><text x="180" y="94" font-size="7.8" text-anchor="middle" fill="currentColor" stroke="none">Thermo</text>
        <rect x="223" y="72" width="56" height="36" rx="4"/><text x="251" y="94" font-size="7.8" text-anchor="middle" fill="currentColor" stroke="none">Resist.</text>
        <rect x="294" y="72" width="56" height="36" rx="4"/><text x="322" y="94" font-size="7.8" text-anchor="middle" fill="currentColor" stroke="none">Radiat.</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="26" y1="136" x2="334" y2="136"/><path d="M324 130 l10 6 l-10 6"/>
        <text x="180" y="154" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">−200 °C ────── 850 °C (RTD) ──── 1600 °C (TC) ──── 3000 °C+ (Pyro)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'E-P-T-R-R five classes', keyPoint: 'Which type measures temperature without contact?', equationBlank: '°F = ___ / 5 + 32', labelCount: 5 }
  },

  'QB3-Q2': {
    id: 'QB3-Q2', subject: 'me', code: 'QB3-Q2', refCode: 'M3.2',
    title: 'Liquid-in-Glass Thermometer & Calibration',
    hook: 'ISCC',
    unpack: [
      'I — Ice point (0 °C melting ice bath)',
      'S — Steam point (100 °C boiling water bath)',
      'C — Compare against standard thermometer in constant-temp bath',
      'C — Correct & Chart (stem correction; dry N₂ fill above Hg to raise boiling point)'
    ],
    equations: 'Stem correction = 0.00016 &middot; n &middot; (t<sub>1</sub> &minus; t<sub>2</sub>)',
    symbols: ['n = Exposed degrees', 't₁ = Bulb temp; t₂ = Mean stem temp', 'N₂ fill stops Hg boil'],
    story: 'To trust a glass thermometer, dip it in Ice (0 °C), bathe it in Steam (100 °C), Compare side-by-side with a master, and Correct any peeking stem!',
    drawSteps: ['1. Glass thermometer: bulb, capillary bore, top expansion bulb', '2. Ice beaker calibration setup'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="LIG Thermometer calibration">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="86" y="18" width="16" height="114" rx="8"/><circle cx="94" cy="134" r="14"/>
        <line x1="94" y1="36" x2="94" y2="128" stroke-width="3"/>
        <circle cx="94" cy="24" r="4"/>
        <text x="114" y="30" font-size="8" fill="currentColor" stroke="none">Expansion bulb (N₂)</text>
        <text x="114" y="84" font-size="8" fill="currentColor" stroke="none">Capillary bore</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M220 56 V136 H312 V56"/>
        <path d="M224 84 Q266 78 308 84"/>
        <rect x="260" y="34" width="12" height="84" rx="6"/>
        <text x="266" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Ice Point (0 °C) • ISCC</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Ice, Steam, Compare, Correct', keyPoint: 'Why is dry N₂ gas filled above mercury?', equationBlank: 'Stem corr. = _______ · n · (t₁ − t₂)', labelCount: 3 }
  },

  'QB3-Q3': {
    id: 'QB3-Q3', subject: 'me', code: 'QB3-Q3', refCode: 'M3.3',
    title: 'Bimetallic Thermometer',
    hook: 'BEND-LOW',
    unpack: [
      'Two bonded metals: high-α (Brass) + low-α (Invar)',
      'When heated, strip ALWAYS BENDS toward the LOW-α side (Invar)',
      'Helical/spiral coil turns deflection into pointer angle (thermostats, ovens)'
    ],
    equations: 'r &asymp; <span class="v4-frac"><span>2 t</span><span>3 (&alpha;<sub>h</sub> &minus; &alpha;<sub>l</sub>) &Delta;T</span></span>',
    symbols: ['r = Radius of curvature', 't = Total thickness', 'α_h = Brass; α_l = Invar'],
    story: 'Glue a tall runner (Brass, expands fast) to a short runner (Invar, barely stretches). When heated, Brass pushes ahead and forces the pair to curve toward the slow Invar side!',
    drawSteps: ['1. Straight two-layer strip (Brass / Invar) then bent toward Invar', '2. Spiral helix coil driving pointer needle'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Bimetallic strip and helix">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="24" y="42" width="110" height="10"/><rect x="24" y="52" width="110" height="10" fill="currentColor" opacity="0.25"/>
        <text x="79" y="34" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Cold (Brass / Invar)</text>
        <path d="M24 106 Q92 106 138 134"/><path d="M24 116 Q88 116 130 142" stroke-width="4"/>
        <text x="80" y="154" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Hot → bends to LOW-α</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M266 84 a10 10 0 1 1 20 0 a20 20 0 1 1 -40 0 a30 30 0 1 1 60 0"/>
        <line x1="276" y1="84" x2="314" y2="46" stroke-width="2.4"/>
        <text x="276" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Helix Coil + Dial</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Always bends toward LOW-α', keyPoint: 'Common high-α and low-α metal pair?', equationBlank: 'r ≈ 2t / [3(αh − αl)___]', labelCount: 3 }
  },

  'QB3-Q4': {
    id: 'QB3-Q4', subject: 'me', code: 'QB3-Q4', refCode: 'M3.4',
    title: 'Filled Pressure Thermometer (Liquid / Gas / Vapour)',
    hook: 'BCB; LGV',
    unpack: [
      'BCB: Bulb (sensing) → Capillary tube → Bourdon gauge (dial)',
      'L — Liquid-filled: linear scale, small bulb',
      'G — Gas-filled (N₂/He): linear scale, large bulb',
      'V — Vapour-pressure: non-linear scale (follows saturation curve)'
    ],
    equations: '<span class="v4-frac"><span>p<sub>1</sub></span><span>T<sub>1</sub></span></span> = <span class="v4-frac"><span>p<sub>2</sub></span><span>T<sub>2</sub></span></span> <small>(Gas thermometer, constant V)</small>',
    symbols: ['Ambient temp error = Compensated via twin capillary', 'LGV = Linear, Linear, Non-linear'],
    story: 'A metal Bulb heats up, squeezes pressure through a curly snake Capillary, and uncoils a Bourdon dial miles away!',
    drawSteps: ['1. Sensing bulb + long snaking capillary tube', '2. C-tube Bourdon gauge & needle'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Pressure Thermometer BCB">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="28" y="64" width="38" height="64" rx="14"/>
        <path d="M47 64 V38 Q78 24 98 54 T152 54 T206 54 H232"/>
        <text x="47" y="146" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Bulb</text>
        <text x="148" y="28" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Capillary</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="276" cy="84" r="42"/><path d="M276 84 L300 58"/>
        <path d="M254 106 A26 26 0 1 1 298 68" stroke-dasharray="4 3"/>
        <text x="276" y="146" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Bourdon Dial (LGV)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Bulb-Capillary-Bourdon; Liquid-Gas-Vapour', keyPoint: 'Which fill type has a non-linear scale?', equationBlank: 'p₁ / T₁ = ___ / ___', labelCount: 3 }
  },

  'QB3-Q5': {
    id: 'QB3-Q5', subject: 'me', code: 'QB3-Q5', refCode: 'M3.5',
    title: 'Thermocouple (Seebeck Effect, Laws & Connections)',
    hook: 'SEE-3LAWS',
    unpack: [
      'Seebeck effect: two dissimilar wires at ΔT generate emf E',
      '3 Laws: Homogeneous metals, Intermediate metals, Intermediate temperatures',
      'Common types: K, J, T, S; Series (thermopile) SUMS emf, Parallel AVERAGES temp'
    ],
    equations: 'E &asymp; a&Delta;T + b&Delta;T<sup>2</sup> &nbsp;|&nbsp; E<sub>series</sub> = n &middot; e',
    symbols: ['Hot junction = Measuring', 'Cold junction = Reference', 'Series = Thermopile'],
    story: 'Twist two different wires (A & B) into two knots — one hot, one cold — and electricity flows by itself! Stack knots in series to amplify voltage.',
    drawSteps: ['1. Two dissimilar wire loop with hot/cold knots & meter', '2. Series stacked zig-zag thermopile'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Thermocouple and Thermopile">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M36 52 H166"/><path d="M36 108 H166" stroke-dasharray="5 3"/>
        <circle cx="36" cy="80" r="4" fill="currentColor"/><path d="M36 52 V108"/>
        <path d="M166 52 V108"/><circle cx="166" cy="80" r="14"/><text x="166" y="84" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">mV</text>
        <text x="101" y="44" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Metal A</text>
        <text x="101" y="122" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Metal B</text>
        <text x="36" y="142" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Hot Jct</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M224 46 L252 108 L278 46 L306 108 L334 46"/>
        <text x="278" y="138" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Thermopile (E = n·e)</text>
        <text x="278" y="28" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">K • J • T • S</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Seebeck + 3 Laws', keyPoint: 'Difference between series and parallel connection?', equationBlank: 'E ≈ a·ΔT + b·___', labelCount: 3 }
  },

  'QB3-Q6': {
    id: 'QB3-Q6', subject: 'me', code: 'QB3-Q6', refCode: 'M3.6',
    title: 'Comparison: Thermocouple vs RTD',
    hook: 'PRASE-C',
    unpack: [
      'P — Principle (Seebeck emf vs Resistance change)',
      'R — Range (TC wider up to 1600 °C+ vs RTD −200 to 850 °C)',
      'A — Accuracy (RTD higher accuracy & stability)',
      'S — Sensitivity (RTD Pt100 = 0.385 Ω/°C)',
      'E — Excitation (TC self-powered; RTD needs bridge current)',
      'C — Cold-junction compensation (TC needs it; RTD does NOT)'
    ],
    equations: 'TC: Seebeck E &nbsp;|&nbsp; RTD: R<sub>t</sub> = R<sub>0</sub>(1 + &alpha;&Delta;t) <small>(Pt100: 0.385 &Omega;/&deg;C)</small>',
    symbols: ['TC = Self-generating', 'RTD = Passive Wheatstone bridge', 'CJC = Cold junction comp.'],
    story: 'Put them head-to-head: a self-powered Thermocouple loop needs an ice-bath cold junction, while the super-accurate RTD sits calmly inside a powered diamond bridge!',
    drawSteps: ['1. Left: Thermocouple loop + mV meter', '2. Right: RTD arm inside Wheatstone bridge'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="TC vs RTD comparison">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M36 52 H126 V108 H36 Z"/><circle cx="126" cy="80" r="12"/><text x="126" y="83" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">mV</text>
        <text x="80" y="142" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">TC (Seebeck, CJC)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="266,34 322,80 266,126 210,80"/>
        <rect x="280" y="96" width="24" height="12" transform="rotate(-40 292 102)"/>
        <text x="266" y="84" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Bridge</text>
        <text x="266" y="142" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">RTD (Pt100, Exc.)</text>
      </g>
    </svg>`,
    testMe: { hookHint: '6 comparison rows: P-R-A-S-E-C', keyPoint: 'Which sensor needs cold-junction compensation?', equationBlank: 'Pt100 sensitivity = _____ Ω/°C', labelCount: 2 }
  },

  'QB3-Q7': {
    id: 'QB3-Q7', subject: 'me', code: 'QB3-Q7', refCode: 'M3.7',
    title: 'Resistance Temperature Detector (RTD)',
    hook: 'PBM3',
    unpack: [
      'P — Platinum wire (linear, corrosion-resistant, α = 0.00385)',
      'B — Bifilar winding cancels magnetic inductance pickup',
      'M — Mica cross former supports wire inside protective sheath',
      '3 — 3-wire lead connection cancels lead resistance error; limit: self-heating'
    ],
    equations: 'R<sub>t</sub> = R<sub>0</sub>(1 + &alpha;&Delta;t) &nbsp;|&nbsp; Pt100: 100 &Omega; &rarr; <strong>138.5 &Omega;</strong> at 100 &deg;C',
    symbols: ['R₀ = 100 Ω at 0 °C', 'α = 0.00385 °C⁻¹', '3-wire = Cancels lead wire ΔR'],
    story: 'Double-fold a Platinum hair around a Mica cross (Bifilar stops magnet hum), slip it inside a steel sheath, and bring 3 matching wires out!',
    drawSteps: ['1. Protective outer sheath & mica cross former', '2. Doubled bifilar wire + 3 lead wires out'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="RTD cross former and bifilar coil">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="46" y="42" width="186" height="80" rx="34"/>
        <path d="M88 64 L190 64 M88 100 L190 100 M88 82 H190"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M98 54 V110 M116 54 V110 M134 54 V110 M152 54 V110 M170 54 V110"/>
        <path d="M232 62 H302 M232 82 H302 M232 102 H302"/>
        <text x="310" y="65" font-size="8.5" fill="currentColor" stroke="none">L1</text>
        <text x="310" y="85" font-size="8.5" fill="currentColor" stroke="none">L2</text>
        <text x="310" y="105" font-size="8.5" fill="currentColor" stroke="none">L3</text>
        <text x="140" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Pt100 Bifilar on Mica • 3-Wire</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Platinum, Bifilar, Mica, 3-wire', keyPoint: 'Resistance of Pt100 at 100 °C?', equationBlank: 'Rt = R₀(1 + ______·Δt)', labelCount: 3 }
  },

  'QB3-Q8': {
    id: 'QB3-Q8', subject: 'me', code: 'QB3-Q8', refCode: 'M3.8',
    title: 'Thermistor (NTC vs PTC & Forms)',
    hook: 'N-down P-up; BPDR',
    unpack: [
      'BPDR shapes: Bead, Probe, Disc, Rod',
      'NTC (metal oxides): resistance goes DOWN sharply as T rises (sensing)',
      'PTC (barium titanate): resistance jumps UP steeply (protection/fuses)'
    ],
    equations: 'R = R<sub>0</sub> exp[&beta;(<span class="v4-frac"><span>1</span><span>T</span></span> &minus; <span class="v4-frac"><span>1</span><span>T<sub>0</sub></span></span>)] &nbsp;|&nbsp; &alpha; = &minus;<span class="v4-frac"><span>&beta;</span><span>T<sup>2</sup></span></span>',
    symbols: ['β = Material constant (K)', 'NTC = Negative Temp Coeff.', 'PTC = Positive Temp Coeff.'],
    story: 'Remember N-down P-up: NTC slides down like a playground slide (tiny ΔT gives big drop), while PTC rockets up like a safety wall to kill excess current!',
    drawSteps: ['1. Four physical forms: Bead, Probe, Disc, Rod', '2. Falling NTC curve & rising PTC curve'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Thermistor shapes and curves">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="1.8">
        <circle cx="38" cy="54" r="7"/><text x="38" y="76" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Bead</text>
        <rect x="74" y="48" width="38" height="12" rx="6"/><text x="93" y="76" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Probe</text>
        <ellipse cx="146" cy="54" rx="14" ry="8"/><text x="146" y="76" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Disc</text>
        <rect x="86" y="96" width="52" height="10"/><text x="112" y="122" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Rod</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M206 130 H330 M206 130 V26"/>
        <path d="M214 38 Q232 108 320 120"/>
        <path d="M214 118 H266 Q282 118 292 38" stroke-dasharray="5 3"/>
        <text x="238" y="64" font-size="8.5" fill="currentColor" stroke="none">NTC↓</text>
        <text x="304" y="54" font-size="8.5" fill="currentColor" stroke="none">PTC↑</text>
        <text x="268" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Temperature T →</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'N-down P-up + 4 shapes BPDR', keyPoint: 'Material used for PTC vs NTC thermistors?', equationBlank: 'α = −___ / T²', labelCount: 2 }
  },

  'QB3-Q9': {
    id: 'QB3-Q9', subject: 'me', code: 'QB3-Q9', refCode: 'M3.9',
    title: 'Disappearing-Filament Optical Pyrometer',
    hook: 'DBG',
    unpack: [
      'DBG brightness match: Dark = cold filament, Bright = hot filament, Gone = exact match!',
      'Telescope order: Objective lens → Absorber → Lamp filament → Red filter (0.65 μm) → Eyepiece',
      'Non-contact measurement above 700 °C; emissivity correction required'
    ],
    equations: 'Planck’s Law &bull; Monochromatic red filter <strong>&lambda; = 0.65 &mu;m</strong>',
    symbols: ['Dark = I too low', 'Bright = I too high', 'Gone = Read calibrated dial'],
    story: 'Peer at molten steel through a red telescope: turn the lamp knob until the glowing wire goes Dark → Bright → Gone (vanishes against the furnace)!',
    drawSteps: ['1. Optical telescope line: Lens, Absorber, Lamp, Red Filter, Eye', '2. Three match circles: Dark, Bright, Gone'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Optical Pyrometer">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <ellipse cx="52" cy="54" rx="6" ry="26"/>
        <rect x="102" y="34" width="10" height="40"/>
        <circle cx="164" cy="54" r="14"/><path d="M158 54 Q164 40 170 54"/>
        <rect x="220" y="34" width="10" height="40"/>
        <ellipse cx="282" cy="54" rx="6" ry="22"/>
        <path d="M18 54 H304" stroke-dasharray="3 3"/>
        <text x="52" y="92" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Lens</text>
        <text x="164" y="92" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Lamp</text>
        <text x="225" y="92" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">0.65μm</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="88" cy="128" r="16"/><line x1="88" y1="118" x2="88" y2="138" stroke-width="3"/>
        <circle cx="180" cy="128" r="16"/><line x1="180" y1="118" x2="180" y2="138" stroke-width="1"/>
        <circle cx="272" cy="128" r="16"/>
        <text x="88" y="158" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Dark (Cold)</text>
        <text x="180" y="158" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Bright (Hot)</text>
        <text x="272" y="158" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Gone (Match!)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Dark, Bright, Gone', keyPoint: 'Wavelength of the red filter used?', equationBlank: 'Red filter λ = ____ μm (>700 °C)', labelCount: 3 }
  },

  'QB3-Q10': {
    id: 'QB3-Q10', subject: 'me', code: 'QB3-Q10', refCode: 'M3.10',
    title: 'Liquid Level Measurement Methods',
    hook: 'SEE-INFER',
    unpack: [
      'Direct (SEE): dipstick, sight glass, hook gauge, float & tape',
      'Indirect (INFER): hydrostatic pressure, bubbler, displacer, load cell, capacitance, stepped resistance, ultrasonic, radar'
    ],
    equations: 'Ultrasonic echo: d = <span class="v4-frac"><span>c &middot; t</span><span>2</span></span>',
    symbols: ['c = Speed of sound', 't = Round-trip echo time', 'Direct = Physical/visual'],
    story: 'Two families of tank checkers: either SEE the liquid directly (stick, glass, float) or INFER it cleverly (pressure, bubbles, weight, sparks, sound echo)!',
    drawSteps: ['1. Two-branch tree: Direct vs Indirect', '2. List key instruments under each'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Level methods tree">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="110" y="16" width="140" height="28" rx="5"/><text x="180" y="34" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">LIQUID LEVEL</text>
        <path d="M180 44 V62 M92 62 H268 M92 62 V80 M268 62 V80"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <rect x="20" y="80" width="144" height="66" rx="5"/><rect x="196" y="80" width="144" height="66" rx="5"/>
        <text x="92" y="98" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Direct (SEE)</text>
        <text x="92" y="116" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Dipstick • Sight glass</text>
        <text x="92" y="130" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Hook gauge • Float</text>
        <text x="268" y="98" font-size="9" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">Indirect (INFER)</text>
        <text x="268" y="116" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">DP • Bubbler • Displacer</text>
        <text x="268" y="130" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Cap • Res • Ultrasonic</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'SEE directly vs INFER indirectly', keyPoint: 'Name 4 direct & 4 indirect level sensors', equationBlank: 'Ultrasonic d = c·t / ___', labelCount: 2 }
  },

  'QB3-Q11': {
    id: 'QB3-Q11', subject: 'me', code: 'QB3-Q11', refCode: 'M3.11',
    title: 'Float-and-Tape Liquid Level Indicator',
    hook: 'FUPD',
    unpack: [
      'F-U — Float moves UP as tank fills',
      'P-D — Pointer + counterweight outside move DOWN along inverted scale',
      'Simple, reliable, zero power; limit: sticking/corrosion on pulleys'
    ],
    equations: 'Level Change (&Delta;h) = Pointer Travel',
    symbols: ['Inverted scale = 0 at top, FULL at bottom', 'Two pulleys guide tape'],
    story: 'Play see-saw across a tank rim: as the hollow Float rides UP, the outside counterweight Pointer slides DOWN an upside-down ruler!',
    drawSteps: ['1. Tank with liquid & hollow float', '2. Tape over two pulleys down to counterweight pointer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Float and Tape Level">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="66" y="48" width="128" height="96"/><path d="M68 88 H192"/>
        <ellipse cx="130" cy="88" rx="22" ry="8"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="130" cy="24" r="8"/><circle cx="238" cy="24" r="8"/>
        <path d="M130 80 V16 H238 V98"/><rect x="228" y="98" width="20" height="24"/>
        <text x="274" y="112" font-size="8.5" text-anchor="start" fill="currentColor" stroke="none">Pointer ↓</text>
        <text x="180" y="158" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Float UP ↔ Pointer DOWN (Inverted scale)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Float Up, Pointer Down', keyPoint: 'Why is the outside scale marked inverted?', equationBlank: 'Level change = _____ travel', labelCount: 3 }
  },

  'QB3-Q12': {
    id: 'QB3-Q12', subject: 'me', code: 'QB3-Q12', refCode: 'M3.12',
    title: 'Displacer & Load-Cell Level Measurement',
    hook: 'LOSE-WEIGH',
    unpack: [
      'Displacer (Archimedes): submerged cylinder LOSES weight into torque tube',
      'Load Cell: WEIGHS whole tank from outside minus empty tare weight (no liquid contact!)'
    ],
    equations: 'Displacer: F = W &minus; &rho; g A L &nbsp;|&nbsp; Load Cell: h = <span class="v4-frac"><span>m</span><span>&rho; A</span></span>',
    symbols: ['L = Submerged length', 'W = Dry displacer weight', 'm = Net liquid mass'],
    story: 'Two weight tricks: dunk a heavy log in water and feel it LOSE weight (Displacer), OR just set the entire tank on a giant bathroom scale (Load Cell)!',
    drawSteps: ['1. Left: long displacer cylinder on torque tube arm', '2. Right: tank resting on two load cell blocks'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Displacer vs Load Cell">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="34" y="42" width="110" height="96"/><rect x="78" y="60" width="22" height="62"/>
        <path d="M89 60 V28 H148"/><text x="89" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Displacer (LOSE)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="216" y="42" width="110" height="78"/>
        <rect x="224" y="120" width="28" height="16"/><rect x="290" y="120" width="28" height="16"/>
        <text x="271" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Load Cell (WEIGH)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'LOSE weight vs WEIGH whole tank', keyPoint: 'Advantage of load cell for corrosive liquids?', equationBlank: 'F = W − ____·g·A·L', labelCount: 2 }
  },

  'QB3-Q13': {
    id: 'QB3-Q13', subject: 'me', code: 'QB3-Q13', refCode: 'M3.13',
    title: 'Hydrostatic Pressure Level Measurement (Open & Closed)',
    hook: 'BMT',
    unpack: [
      'B-M-T — Bottom pressure Minus Top pressure gives liquid head',
      'Open tank: simple bottom pressure gauge; Closed tank: DP cell cancels vapour pressure',
      'Limitation: density ρ changes create level error'
    ],
    equations: 'Open: P = &rho; g h &nbsp;|&nbsp; Closed: h = <span class="v4-frac"><span>P<sub>H</sub> &minus; P<sub>L</sub></span><span>&rho; g</span></span>',
    symbols: ['P_H = Bottom high port', 'P_L = Top vapour port', 'ρ = Liquid density'],
    story: 'To find how deep a swimming pool is, just feel the ear pressure at the bottom! If there is a lid with gas pressure on top, subtract Top from Bottom (BMT)!',
    drawSteps: ['1. Open tank with single bottom dial', '2. Closed tank with high/low pipes to DP cell'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Hydrostatic Level">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M28 42 V128 H118 V42"/><path d="M118 118 H138"/><circle cx="152" cy="118" r="14"/>
        <text x="152" y="121" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">P</text>
        <text x="73" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Open: P = ρgh</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="200" y="42" width="84" height="86"/>
        <path d="M284 56 H318 V76 M284 114 H318 V96"/>
        <rect x="304" y="76" width="28" height="20"/>
        <text x="318" y="89" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">DP</text>
        <text x="260" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Closed: (PH − PL)/ρg</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Bottom Minus Top', keyPoint: 'Why does a closed tank need a DP cell?', equationBlank: 'Closed: h = (PH − PL) / ____', labelCount: 3 }
  },

  'QB3-Q14': {
    id: 'QB3-Q14', subject: 'me', code: 'QB3-Q14', refCode: 'M3.14',
    title: 'Air-Purge (Bubbler) Level System',
    hook: 'ARRGD',
    unpack: [
      'A — Air supply; R — Regulator; R — Rotameter (constant trickle)',
      'G — Pressure Gauge reads back-pressure; D — Dip tube submerged near tank bottom',
      'Back-pressure equals hydrostatic head; ideal for corrosive/slurry liquids'
    ],
    equations: 'p = &rho; g h',
    symbols: ['Rotameter = Constant slow bubble rate', 'Dip tube = Only part touching liquid'],
    story: 'Blow bubbles into milk with a drinking straw: the deeper the glass, the harder your cheeks push! Measure that air back-pressure on a gauge.',
    drawSteps: ['1. Air → Regulator → Rotameter → Gauge line', '2. Dip tube into tank releasing 3 rising bubbles'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Bubbler Level System">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 46 H266"/>
        <rect x="52" y="34" width="38" height="24"/><text x="71" y="49" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Reg</text>
        <rect x="116" y="34" width="38" height="24"/><text x="135" y="49" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">Rota</text>
        <circle cx="192" cy="24" r="14"/><path d="M192 38 V46"/>
        <text x="192" y="27" font-size="7.5" text-anchor="middle" fill="currentColor" stroke="none">G</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="234" y="64" width="96" height="76"/>
        <path d="M266 46 V126"/>
        <circle cx="272" cy="112" r="3"/><circle cx="278" cy="96" r="3"/><circle cx="272" cy="80" r="3"/>
        <text x="282" y="154" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Dip Tube (p = ρgh)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'A-R-R-G-D pipeline', keyPoint: 'Role of rotameter in bubbler system?', equationBlank: 'p = __ · g · h', labelCount: 5 }
  },

  'QB3-Q15': {
    id: 'QB3-Q15', subject: 'me', code: 'QB3-Q15', refCode: 'M3.15',
    title: 'Capacitance Liquid Level Sensor',
    hook: 'BARE-COAT',
    unpack: [
      'BARE rod probe for non-conducting liquids (oil, fuel)',
      'COATED (insulated sleeve) probe for conducting liquids (water, acids)',
      'Read by AC bridge; limitation: sticky coating buildup error'
    ],
    equations: 'C = <span class="v4-frac"><span>2 &pi; &epsilon;<sub>0</sub> &epsilon;<sub>r</sub> L</span><span>ln(D / d)</span></span>',
    symbols: ['ε_r = Dielectric constant', 'D = Tank ID; d = Probe OD', 'Coated prevents short circuit'],
    story: 'A metal rod inside a metal tank acts like a cylindrical capacitor: oil leaves the rod BARE, while salty water needs a rubber COAT so it does not short-circuit!',
    drawSteps: ['1. Left tank: bare metal rod (non-conducting liquid)', '2. Right tank: insulated coated rod (conducting liquid)'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Capacitance Level Probes">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="44" y="42" width="102" height="90"/><line x1="95" y1="24" x2="95" y2="122" stroke-width="4"/>
        <text x="95" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">BARE (Oil / Non-cond.)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="214" y="42" width="102" height="90"/>
        <rect x="259" y="24" width="12" height="98" stroke-width="2.2"/>
        <text x="265" y="148" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">COATED (Water / Cond.)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'BARE vs COATED probe', keyPoint: 'Which liquid needs a coated probe?', equationBlank: 'C = 2πε₀εrL / ln(___ / d)', labelCount: 2 }
  },

  'QB3-Q16': {
    id: 'QB3-Q16', subject: 'me', code: 'QB3-Q16', refCode: 'M3.16',
    title: 'Stepped Resistance Probe Level Sensor',
    hook: 'WET-UP',
    unpack: [
      'Multiple stepped electrode rods like organ pipes inside conducting liquid',
      'More WET probes → more parallel resistors → lower R_eq → higher AC current!',
      'AC excitation avoids electrolysis; works for conducting liquids only'
    ],
    equations: '<span class="v4-frac"><span>1</span><span>R<sub>eq</sub></span></span> = &Sigma;<span class="v4-frac"><span>1</span><span>R<sub>i</sub></span></span> &nbsp;|&nbsp; I = <span class="v4-frac"><span>V</span><span>R<sub>eq</sub></span></span>',
    symbols: ['AC stops plating/electrolysis', 'Discrete step output', 'Parallel circuit'],
    story: 'Dip 5 organ-pipe rods of different lengths into salty water: as the tide rises, each WET pipe opens another parallel lane so current climbs UP step by step!',
    drawSteps: ['1. Five stepped rods in tank like organ pipes', '2. Resistors wired in parallel to AC ammeter'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Stepped Resistance Probe">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="44" y="48" width="180" height="88"/>
        <line x1="74" y1="34" x2="74" y2="122"/><line x1="104" y1="34" x2="104" y2="106"/>
        <line x1="134" y1="34" x2="134" y2="90"/><line x1="164" y1="34" x2="164" y2="74"/>
        <line x1="194" y1="34" x2="194" y2="58"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M74 34 H284 V78"/><circle cx="284" cy="94" r="14"/><text x="284" y="97" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">A</text>
        <path d="M284 108 V126 H224"/>
        <text x="180" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">More WET probes → R↓ → I↑ (AC)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'WET rods → current UP', keyPoint: 'Why use AC instead of DC excitation?', equationBlank: '1/Req = Σ(1/___) • I = V / Req', labelCount: 2 }
  },

  'QB3-Q17': {
    id: 'QB3-Q17', subject: 'me', code: 'QB3-Q17', refCode: 'M3.17',
    title: 'Classification of Speed (Tachometer) Methods',
    hook: 'MECO',
    unpack: [
      'M — Mechanical (centrifugal flyball, revolution counter)',
      'E — Electrical (drag cup, DC/AC tachogenerator)',
      'C — Contactless (magnetic proximity / inductive pickup)',
      'O — Optical (stroboscope, photoelectric encoder)'
    ],
    equations: '&omega; = <span class="v4-frac"><span>2 &pi; N</span><span>60</span></span> &nbsp;|&nbsp; N = <span class="v4-frac"><span>60 f</span><span>teeth</span></span>',
    symbols: ['N = Speed (rpm)', 'ω = Angular velocity (rad/s)', 'f = Pulse frequency (Hz)'],
    story: 'Four ways to catch a spinning wheel: touch it Mechanically, spin magnets Electrically, listen Contactlessly to teeth, or freeze it Optically with flashes!',
    drawSteps: ['1. Root box "Speed Methods"', '2. Four branches: M, E, C, O'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Speed Methods MECO tree">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="116" y="18" width="128" height="28" rx="5"/><text x="180" y="36" font-size="9.5" font-weight="700" text-anchor="middle" fill="currentColor" stroke="none">SPEED (RPM)</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="1.8">
        <path d="M180 46 V68 M50 68 H310 M50 68 V88 M136 68 V88 M224 68 V88 M310 68 V88"/>
        <rect x="14" y="88" width="72" height="44" rx="5"/><text x="50" y="114" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Mech. (M)</text>
        <rect x="100" y="88" width="72" height="44" rx="5"/><text x="136" y="114" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Elec. (E)</text>
        <rect x="188" y="88" width="72" height="44" rx="5"/><text x="224" y="114" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Contactless</text>
        <rect x="274" y="88" width="72" height="44" rx="5"/><text x="310" y="114" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Optical (O)</text>
        <text x="180" y="152" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">ω = 2πN/60 • N = 60f/teeth</text>
      </g>
    </svg>`,
    testMe: { hookHint: '4 classes: M-E-C-O', keyPoint: 'Give one example in each of the 4 classes', equationBlank: 'N = 60·f / ____', labelCount: 4 }
  },

  'QB3-Q18': {
    id: 'QB3-Q18', subject: 'me', code: 'QB3-Q18', refCode: 'M3.18',
    title: 'Centrifugal (Flyball) Tachometer',
    hook: 'FLY-SLIDE',
    unpack: [
      'Two rotating balls FLY outward under centrifugal force F = mω²r',
      'Lower sleeve SLIDES upward against spring; linkage sweeps pointer',
      'Non-uniform scale (F ∝ ω²); sturdy, needs no external power'
    ],
    equations: 'F = m &omega;<sup>2</sup> r',
    symbols: ['m = Ball mass', 'r = Orbit radius', 'Non-linear scale'],
    story: 'Spin two heavy carnival balls on a pole: faster spin makes them FLY wider, pulling a collar to SLIDE up against a spring and flick the needle!',
    drawSteps: ['1. Central rotating shaft, diamond links & two flyballs', '2. Sliding collar, return spring & pointer'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Centrifugal Tachometer">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="148" y1="22" x2="148" y2="142"/>
        <path d="M148 34 L106 72 L148 110 L190 72 Z"/>
        <circle cx="106" cy="72" r="9"/><circle cx="190" cy="72" r="9"/>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <rect x="136" y="106" width="24" height="12"/>
        <path d="M148 40 l-6 8 l12 8 l-12 8 l12 8 l-6 8"/>
        <path d="M160 112 H250 L282 72"/>
        <text x="278" y="140" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">F = mω²r (Non-linear)</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Balls FLY → Sleeve SLIDES', keyPoint: 'Why is the centrifugal tachometer scale non-uniform?', equationBlank: 'F = m · ___ · r', labelCount: 3 }
  },

  'QB3-Q19': {
    id: 'QB3-Q19', subject: 'me', code: 'QB3-Q19', refCode: 'M3.19',
    title: 'Revolution Counter (Hand Counter)',
    hook: 'TWC',
    unpack: [
      'T — Rubber Tip pressed lightly against spinning shaft centre',
      'W — Worm gear reduces high turns cleanly',
      'C — Counter dials record total revolutions in timed interval t → AVERAGE speed'
    ],
    equations: 'N = <span class="v4-frac"><span>Count &times; 60</span><span>t (sec)</span></span>',
    symbols: ['Measures average speed over time t', 'Good up to ~2000–3000 rpm'],
    story: 'Press a rubber Tip against a shaft, watch a stopwatch while the Worm turns clock Counter dials, lift off, and multiply to get average rpm!',
    drawSteps: ['1. Rubber tip & worm screw shaft', '2. Reduction gear & revolution dial'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Revolution counter">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <polygon points="36,84 68,68 68,100"/>
        <path d="M68 84 H154"/><path d="M98 76 l8 16 m8-16 l8 16 m8-16 l8 16"/>
        <text x="52" y="116" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Rubber Tip</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="210" cy="84" r="24"/><circle cx="282" cy="84" r="28"/>
        <text x="210" y="88" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Worm</text>
        <text x="282" y="88" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">1234</text>
        <text x="180" y="148" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">N = (Count × 60) / t</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Tip, Worm, Counter', keyPoint: 'Does it measure instantaneous or average speed?', equationBlank: 'N = Count × ___ / t', labelCount: 3 }
  },

  'QB3-Q20': {
    id: 'QB3-Q20', subject: 'me', code: 'QB3-Q20', refCode: 'M3.20',
    title: 'Eddy-Current (Drag Cup) Tachometer',
    hook: 'MCS',
    unpack: [
      'M — Spinning permanent Magnet induces eddy currents (Lenz’s law)',
      'C — Aluminum drag Cup gets dragged in same direction (T ∝ ω)',
      'S — Hairspring holds cup at equilibrium → UNIFORM linear scale; temp error!'
    ],
    equations: 'k<sub>1</sub> &omega; = k<sub>2</sub> &theta; &rArr; &theta; = (<span class="v4-frac"><span>k<sub>1</sub></span><span>k<sub>2</sub></span></span>) &omega;',
    symbols: ['θ = Linear dial angle', 'k₁ω = Eddy-current torque', 'k₂θ = Spring torque'],
    story: 'A classic car speedometer: spin a Magnet inside an aluminum Cup — invisible magnetic whirlpools drag the cup against a tiny hairSpring for a dead-straight linear scale!',
    drawSteps: ['1. Outer iron ring, aluminum cup & inner spinning magnet', '2. Hairspring & pointer needle'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Drag cup tachometer">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="150" cy="84" r="52"/><circle cx="150" cy="84" r="36" stroke-dasharray="5 3"/>
        <rect x="132" y="72" width="36" height="24"/>
        <text x="150" y="88" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">N  S</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="150" y1="84" x2="210" y2="44" stroke-width="2.4"/>
        <path d="M188 84 a12 12 0 1 1 24 0"/>
        <text x="276" y="76" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Uniform Scale</text>
        <text x="276" y="94" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">θ = (k₁/k₂)·ω</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'Magnet, Cup, Spring', keyPoint: 'Main error affecting drag-cup tachometers?', equationBlank: 'θ = (k₁ / ___) · ω', labelCount: 3 }
  },

  'QB3-Q21': {
    id: 'QB3-Q21', subject: 'me', code: 'QB3-Q21', refCode: 'M3.21',
    title: 'Mechanical vs Electrical Tachometers',
    hook: 'PARLS-C',
    unpack: [
      'P — Principle (inertia/gear vs voltage/frequency/eddy)',
      'A — Accuracy (electrical higher)',
      'R — Remote reading (electrical easy; mechanical local only)',
      'L — Loading on shaft (mechanical higher)',
      'S — Speed range & C — Cost'
    ],
    equations: 'Both report rotational speed <strong>N (rpm)</strong>',
    symbols: ['Mechanical = Flyball / counter', 'Electrical = Drag cup / tachogenerator'],
    story: 'Six comparison lenses PARLS-C: compare heavy local Flyball on the left vs sleek remote Drag Cup on the right!',
    drawSteps: ['1. Left column: Mechanical Flyball', '2. Right column: Electrical Drag Cup'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Mechanical vs Electrical tachometer">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="180" y1="18" x2="180" y2="148" stroke-dasharray="4 4"/>
        <path d="M90 36 L60 66 L90 96 L120 66 Z"/><circle cx="60" cy="66" r="6"/><circle cx="120" cy="66" r="6"/>
        <text x="90" y="124" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Mechanical</text>
        <text x="90" y="138" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Local • Higher load</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="270" cy="68" r="28"/><rect x="256" y="60" width="28" height="16"/>
        <text x="270" y="124" font-size="9" text-anchor="middle" fill="currentColor" stroke="none">Electrical</text>
        <text x="270" y="138" font-size="8" text-anchor="middle" fill="currentColor" stroke="none">Remote • Accurate</text>
      </g>
    </svg>`,
    testMe: { hookHint: '6 axes: P-A-R-L-S-C', keyPoint: 'Which type allows easy remote indication?', equationBlank: 'Compare on: Principle, Accuracy, ______, Loading, Speed, Cost', labelCount: 2 }
  },

  'QB3-Q22': {
    id: 'QB3-Q22', subject: 'me', code: 'QB3-Q22', refCode: 'M3.22',
    title: 'Stroboscope (Non-Contact Speed Measurement)',
    hook: 'ONE-STILL',
    unpack: [
      'Dial flash frequency DOWN from high until ONE stationary mark appears → true speed!',
      'Types: slotted spinning disc or variable xenon/LED flash lamp',
      'Beware harmonics (multiple marks at higher f); electrical safety near machinery'
    ],
    equations: 'N = 60 f &nbsp;|&nbsp; Disc: f = rps &times; slots<br>Multi-image: n = <span class="v4-frac"><span>f<sub>1</sub> f<sub>m</sub> (m &minus; 1)</span><span>f<sub>1</sub> &minus; f<sub>m</sub></span></span>',
    symbols: ['f_m = f₂ in QB3-Q22 (m-th single image)', 'N = True rpm', 'See VERIFY.md notation note'],
    story: 'Flash a strobe lamp at a spinning fan mark: catch the HIGHEST flash rate showing ONE STILL mark — freeze time with zero contact!',
    drawSteps: ['1. Spinning slotted disc + strobe lamp', '2. Aimed at shaft bearing a single mark'],
    drawSvg: `<svg viewBox="0 0 360 165" class="trick-svg" aria-label="Stroboscope">
      <g data-stroke="1" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="88" cy="84" r="38"/><line x1="88" y1="46" x2="88" y2="58" stroke-width="3"/><line x1="88" y1="110" x2="88" y2="122" stroke-width="3"/>
        <text x="88" y="140" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">Slotted Disc / Lamp</text>
      </g>
      <g data-stroke="2" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M126 70 L238 78 M126 98 L238 90" stroke-dasharray="4 3"/>
        <circle cx="272" cy="84" r="28"/><line x1="272" y1="56" x2="272" y2="68" stroke-width="4"/>
        <text x="272" y="140" font-size="8.5" text-anchor="middle" fill="currentColor" stroke="none">1 Still Mark → N=60f</text>
      </g>
    </svg>`,
    testMe: { hookHint: 'ONE STILL mark = true rpm', keyPoint: 'Why tune down from a HIGH flash frequency?', equationBlank: 'N = ___ × f', labelCount: 2 }
  }
});
