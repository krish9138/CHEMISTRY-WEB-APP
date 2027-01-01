window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q1',
  unit: 'QB-3',
  code: 'QB3-Q1',
  marks: 7,
  title: 'Temperature Measurement: Scales, Classification & Applications',
  keywords: 'Temperature scales Celsius Kelvin Fahrenheit 273.15 9C/5+32 expansion pressure thermoelectric resistance radiation optical pyrometer range bar',
  diagrams: [
    {
      title: 'Classification Tree of Temperature Instruments & Operating Range Bar Chart',
      caption: 'Fig. 3.1: Temperature sensor classification by physical effect (Expansion, Pressure, Thermoelectric, Resistance, Radiation) with comparative °C operating spans',
      drawSteps: [
        'Draw the top root box "Temperature Instruments" splitting into Physical Effect classes and Contact vs Non-Contact / Mechanical vs Electrical groups.',
        'Construct the 6 instrument family nodes: Liquid-in-Glass, Bimetal, Filled-System, Thermocouples, RTD & Thermistors, and Pyrometers.',
        'Draw the calibrated temperature range bar chart on the right from -200 °C to +3000 °C showing each instrument span.',
        'Include the fixed-point & scale conversion inset (Ice 0 °C = 273.15 K = 32 °F; Steam 100 °C = 212 °F).',
        'Add 9+ non-overlapping labels cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb301-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">TEMPERATURE INSTRUMENTS: CLASSIFICATION &amp; OPERATING RANGES</text>

        <!-- Step 1: Classification Tree (Left) -->
        <g data-step="1">
          <rect x="64" y="48" width="290" height="36" rx="8" fill="#0F766E" stroke="#0f172a" stroke-width="1.8"/>
          <text x="209" y="71" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">TEMPERATURE INSTRUMENTS</text>

          <line x1="209" y1="84" x2="209" y2="106" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="120" y1="106" x2="310" y2="106" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="120" y1="106" x2="120" y2="124" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="310" y1="106" x2="310" y2="124" stroke="#0f172a" stroke-width="1.6"/>

          <rect x="30" y="124" width="180" height="32" rx="6" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.6"/>
          <text x="120" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">Contact (Mech. / Elec.)</text>

          <rect x="234" y="124" width="152" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <text x="310" y="144" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Non-Contact (Radiation)</text>
        </g>

        <!-- Step 2: 6 Physical Effect Family Boxes -->
        <g data-step="2">
          <!-- Vertical trunk down from Contact -->
          <line x1="38" y1="156" x2="38" y2="484" stroke="#0F766E" stroke-width="1.8"/>
          <line x1="38" y1="194" x2="62" y2="194" stroke="#0F766E" stroke-width="1.6"/>
          <line x1="38" y1="252" x2="62" y2="252" stroke="#0F766E" stroke-width="1.6"/>
          <line x1="38" y1="310" x2="62" y2="310" stroke="#0F766E" stroke-width="1.6"/>
          <line x1="38" y1="368" x2="62" y2="368" stroke="#0F766E" stroke-width="1.6"/>
          <line x1="38" y1="426" x2="62" y2="426" stroke="#0F766E" stroke-width="1.6"/>
          <line x1="310" y1="156" x2="310" y2="484" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,2"/>
          <line x1="310" y1="484" x2="294" y2="484" stroke="#d97706" stroke-width="1.6"/>

          <rect x="62" y="176" width="232" height="36" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
          <text x="178" y="198" text-anchor="middle" font-size="11.5" font-weight="700">1. Liquid Expansion (Liquid-in-Glass)</text>

          <rect x="62" y="234" width="232" height="36" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
          <text x="178" y="256" text-anchor="middle" font-size="11.5" font-weight="700">2. Solid Expansion (Bimetal Strip)</text>

          <rect x="62" y="292" width="232" height="36" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
          <text x="178" y="314" text-anchor="middle" font-size="11.5" font-weight="700">3. Pressure Change (Filled Systems)</text>

          <rect x="62" y="350" width="232" height="36" rx="5" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="178" y="372" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">4. Thermoelectric (Thermocouples)</text>

          <rect x="62" y="408" width="232" height="36" rx="5" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="178" y="430" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">5. Resistance (RTD &amp; Thermistors)</text>

          <rect x="62" y="466" width="232" height="36" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="178" y="488" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">6. Radiation (Optical / Total Pyrometer)</text>
        </g>

        <!-- Step 3: Horizontal Range Bar Chart (Right) -->
        <g data-step="3">
          <rect x="410" y="64" width="468" height="368" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="644" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Operating Temperature Span (&deg;C)</text>

          <!-- Vertical grid lines: -200 (x=470), 0 (x=520), 500 (x=610), 1000 (x=690), 1600 (x=770), 3000 (x=845) -->
          <line x1="470" y1="106" x2="470" y2="394" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="520" y1="106" x2="520" y2="394" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,2"/>
          <line x1="610" y1="106" x2="610" y2="394" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="690" y1="106" x2="690" y2="394" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="770" y1="106" x2="770" y2="394" stroke="#cbd5e1" stroke-width="1.2"/>
          <line x1="845" y1="106" x2="845" y2="394" stroke="#cbd5e1" stroke-width="1.2"/>

          <text x="470" y="414" text-anchor="middle" font-size="10" font-weight="600">-200</text>
          <text x="520" y="414" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">0&deg;C</text>
          <text x="610" y="414" text-anchor="middle" font-size="10" font-weight="600">500</text>
          <text x="690" y="414" text-anchor="middle" font-size="10" font-weight="600">1000</text>
          <text x="770" y="414" text-anchor="middle" font-size="10" font-weight="600">1600</text>
          <text x="845" y="414" text-anchor="middle" font-size="10" font-weight="600">3000+</text>

          <!-- Range Bars -->
          <!-- Hg Glass: -38 to 350 -->
          <rect x="510" y="122" width="76" height="22" rx="4" fill="#0284C7"/>
          <text x="594" y="137" font-size="10.5" font-weight="700">-38 to 350 &deg;C (Hg)</text>
          <!-- Bimetal: -50 to 500 -->
          <rect x="506" y="164" width="104" height="22" rx="4" fill="#0F766E"/>
          <text x="618" y="179" font-size="10.5" font-weight="700">-50 to 500 &deg;C</text>
          <!-- Filled System: -100 to 600 -->
          <rect x="494" y="206" width="132" height="22" rx="4" fill="#0d9488"/>
          <text x="634" y="221" font-size="10.5" font-weight="700">-100 to 600 &deg;C</text>
          <!-- Thermocouples: -200 to 1600+ -->
          <rect x="470" y="248" width="305" height="22" rx="4" fill="#b45309"/>
          <text x="782" y="263" font-size="10.5" font-weight="700" fill="#b45309">-200 to 1600+</text>
          <!-- RTD: -200 to 850 -->
          <rect x="470" y="290" width="196" height="22" rx="4" fill="#1d4ed8"/>
          <text x="674" y="305" font-size="10.5" font-weight="700" fill="#1d4ed8">RTD -200 to 850</text>
          <!-- Thermistor: -50 to 150 -->
          <rect x="506" y="330" width="44" height="18" rx="4" fill="#7c3aed"/>
          <text x="558" y="343" font-size="10.5" font-weight="700" fill="#7c3aed">Thermistor -50 to 150</text>
          <!-- Optical Pyrometer: >700 to 3000+ -->
          <rect x="642" y="362" width="203" height="22" rx="4" fill="#dc2626"/>
          <text x="636" y="377" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">&gt;700 to 3000+ &deg;C</text>
        </g>

        <!-- Step 4: Scale Conversions & Fixed Points Box -->
        <g data-step="4">
          <rect x="410" y="446" width="468" height="86" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="644" y="470" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Temperature Scales &amp; Standard Fixed Points</text>
          <text x="644" y="494" text-anchor="middle" font-size="11.5" font-weight="600">K = &deg;C + 273.15 &nbsp;|&nbsp; &deg;F = (9/5)&deg;C + 32</text>
          <text x="644" y="516" text-anchor="middle" font-size="11" fill="#475569">Ice Point: 0 &deg;C = 273.15 K = 32 &deg;F &nbsp;|&nbsp; Steam Point: 100 &deg;C = 212 &deg;F</text>
        </g>

        <!-- Labels (Non-overlapping perimeter tags for study/quiz mode) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="122" width="90" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="459" y="137" text-anchor="middle" fill="#0284C7">Liquid Exp.</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="164" width="88" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="458" y="179" text-anchor="middle" fill="#0F766E">Solid Exp.</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="206" width="76" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="452" y="221" text-anchor="middle" fill="#0d9488">Pressure</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="248" width="52" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="440" y="263" text-anchor="middle" fill="#b45309">EMF</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="290" width="52" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="440" y="305" text-anchor="middle" fill="#1d4ed8">RTD</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="330" width="84" height="20" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="456" y="344" text-anchor="middle" fill="#7c3aed">Thermistor</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="414" y="362" width="118" height="22" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="473" y="377" text-anchor="middle" fill="#dc2626">Optical Pyrometer</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="62" y="514" width="232" height="24" rx="4" fill="#ffffff" fill-opacity="0.95"/>
            <text x="178" y="530" text-anchor="middle" fill="#0F766E">Selection depends on range &amp; job</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: TEMPERATURE CLASSIFICATION &amp; RANGES</text>
        <rect x="310" y="56" width="280" height="40" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="450" y="81" text-anchor="middle" font-weight="700">Temperature Sensors</text>
        <line x1="450" y1="96" x2="450" y2="120" stroke="#0f172a" stroke-width="2"/>
        <line x1="90" y1="120" x2="810" y2="120" stroke="#0f172a" stroke-width="2"/>
        <rect x="30" y="140" width="145" height="90" fill="none" stroke="#0f172a"/><text x="102" y="180" text-anchor="middle" font-weight="700">Expansion</text><text x="102" y="202" text-anchor="middle" font-size="11">Hg (-38..350)</text><text x="102" y="218" text-anchor="middle" font-size="11">Bimetal (-50..500)</text>
        <rect x="195" y="140" width="145" height="90" fill="none" stroke="#0f172a"/><text x="267" y="180" text-anchor="middle" font-weight="700">Pressure</text><text x="267" y="202" text-anchor="middle" font-size="11">Filled (-100..600)</text>
        <rect x="360" y="140" width="145" height="90" fill="none" stroke="#0f172a"/><text x="432" y="180" text-anchor="middle" font-weight="700">Thermoelectric</text><text x="432" y="202" text-anchor="middle" font-size="11">TC (-200..1600+)</text>
        <rect x="525" y="140" width="145" height="90" fill="none" stroke="#0f172a"/><text x="597" y="180" text-anchor="middle" font-weight="700">Resistance</text><text x="597" y="202" text-anchor="middle" font-size="11">RTD (-200..850)</text><text x="597" y="218" text-anchor="middle" font-size="11">Thermistor (-50..150)</text>
        <rect x="690" y="140" width="175" height="90" fill="none" stroke="#0f172a"/><text x="777" y="180" text-anchor="middle" font-weight="700">Radiation</text><text x="777" y="202" text-anchor="middle" font-size="11">Optical (&gt;700 &deg;C)</text>
        <line x1="90" y1="360" x2="810" y2="360" stroke="#0f172a" stroke-width="2"/>
        <text x="450" y="340" text-anchor="middle" font-size="14" font-weight="700">Range Bar: -200 &deg;C -------- 0 &deg;C -------- 500 &deg;C -------- 1600+ &deg;C -------- 3000 &deg;C</text>
        <text x="450" y="450" text-anchor="middle" font-size="14" font-weight="700">K = &deg;C + 273.15 &nbsp;|&nbsp; &deg;F = (9C/5) + 32 &nbsp;|&nbsp; Ice: 0 &deg;C = 273.15 K = 32 &deg;F | Steam: 100 &deg;C = 212 &deg;F</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Temperature Scales & Conversion Formulas',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Temperature:</strong> A fundamental thermal property measuring the <em>degree of hotness or coldness</em> of a body; temperature difference alone decides the direction of spontaneous heat flow (from higher to lower temperature).
        </div>
        <div class="me-eq">
          Kelvin: &nbsp; <strong>K = &deg;C + 273.15</strong> &nbsp;&nbsp;|&nbsp;&nbsp; Fahrenheit: &nbsp; <strong>&deg;F = <span class="me-frac"><span class="me-num">9 C</span><span class="me-den">5</span></span> + 32</strong><br>
          Standard Fixed Points: &nbsp; <strong>Ice Point = 0 &deg;C = 273.15 K = 32 &deg;F</strong> &nbsp;|&nbsp; <strong>Steam Point = 100 &deg;C = 212 &deg;F</strong>
        </div>
      `
    },
    {
      heading: '2. Classification by Physical Effect & Operating Range',
      icon: '&#128202;',
      html: `
        <table>
          <thead><tr><th>Effect Used</th><th>Instruments</th><th>Approximate Operating Range</th></tr></thead>
          <tbody>
            <tr><td><strong>Liquid expansion</strong></td><td>Liquid-in-glass (mercury / alcohol)</td><td>&minus;38 to +350 &deg;C (mercury)</td></tr>
            <tr><td><strong>Solid expansion</strong></td><td>Bimetallic strip thermometer</td><td>&minus;50 to +500 &deg;C</td></tr>
            <tr><td><strong>Pressure change</strong></td><td>Filled-system (liquid, gas, vapour)</td><td>&minus;100 to +600 &deg;C</td></tr>
            <tr><td><strong>Thermoelectric</strong></td><td>Thermocouples (Types K, J, T, S, R)</td><td>&minus;200 to +1600 &deg;C and above</td></tr>
            <tr><td><strong>Resistance</strong></td><td>RTD (Pt100), Thermistor (NTC/PTC)</td><td>RTD: &minus;200 to +850 &deg;C; Thermistor: &minus;50 to +150 &deg;C typical</td></tr>
            <tr><td><strong>Radiation</strong></td><td>Optical &amp; total radiation pyrometers</td><td>Above 700 &deg;C for optical (up to 3000+ &deg;C)</td></tr>
          </tbody>
        </table>
        <ul>
          <li><strong>Additional Groupings:</strong> <em>Contact vs. Non-Contact</em>, and <em>Mechanical/Expansion vs. Electrical</em>.</li>
          <li><strong>Expansion types</strong> are mechanical and require no external power; <strong>electrical types</strong> excel at remote readout and automatic control; <strong>radiation types</strong> measure glowing targets without touching them.</li>
        </ul>
      `
    },
    {
      heading: '3. Applications & Instrument Selection Criteria',
      icon: '&#128295;',
      html: `
        <p><strong>Applications:</strong> Metallurgical furnaces and heat-treatment kilns, automotive engines, power-plant boilers, HVAC conditioning ducts, food pasteurisation, clinical medicine, and electronics over-temperature protection.</p>
        <p><strong>Selection Factors:</strong> Required temperature range, accuracy &amp; repeatability, speed of thermal response, corrosive/high-pressure environment, total cost, and need for remote electrical transmission. <strong>Conclusion:</strong> No single sensor spans all ranges equally well, so instrument selection always matches the exact application.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>6 Physical Effects:</strong> Liquid exp., Solid exp., Pressure, Thermoelectric, Resistance, Radiation.',
      '<strong>Functional Split:</strong> Expansion = mechanical (no power); Electrical = remote control; Radiation = non-contact (>700 °C).',
      '<strong>Fixed Points:</strong> Ice = 0 °C = 273.15 K = 32 °F; Steam = 100 °C = 212 °F.'
    ],
    equations: 'K = °C + 273.15 | °F = (9/5)°C + 32 | RTD: -200 to 850 °C | Optical: >700 °C',
    bullets: [
      'Hg glass: -38..350 °C; Bimetal: -50..500 °C; Filled: -100..600 °C; TC: -200..1600+ °C.',
      'Select by range, accuracy, response speed, environment, cost, and remote reading.'
    ]
  },
  memory: {
    mnemonic: 'Expand, Press, Volt, Resist, Glow.',
    expansion: [
      'Expand: liquid-in-glass (-38..350 °C) and solid bimetal (-50..500 °C)',
      'Press: filled-system thermometers (-100..600 °C)',
      'Volt: thermocouples (-200..1600+ °C), Resist: RTD (-200..850 °C) & thermistor (-50..150 °C), Glow: pyrometers (>700 °C)'
    ],
    story: 'Follow a thermometer getting hotter: first liquid/metal expands, then trapped gas presses, then wires generate voltage, then metals resist, and finally white-hot metal glows!',
    flow: 'Temperature Range -> Contact vs Non-Contact -> Expansion / Pressure / EMF / R / Radiation',
    revise30s: [
      'Ice 0 °C = 273.15 K = 32 °F; Steam 100 °C = 212 °F.',
      'Conversion: °F = 9C/5 + 32.',
      'No single instrument covers all ranges; match to range, accuracy, response, cost.'
    ]
  },
  flashcards: [
    { front: 'Give exact Celsius-to-Kelvin and Celsius-to-Fahrenheit formulas plus ice & steam points.', back: 'K = °C + 273.15; °F = (9/5)°C + 32. Ice point: 0 °C = 273.15 K = 32 °F. Steam point: 100 °C = 212 °F.' },
    { front: 'State the approximate temperature ranges of Mercury glass, Bimetal, RTD, Thermocouple, and Optical Pyrometer.', back: 'Hg glass: -38 to 350 °C; Bimetal: -50 to 500 °C; RTD: -200 to 850 °C; Thermocouple: -200 to 1600+ °C; Optical pyrometer: >700 °C.' },
    { front: 'When do engineers prefer expansion, electrical, and radiation thermometers respectively?', back: 'Expansion: local mechanical indication with no power; Electrical (TC/RTD): remote control & logging; Radiation: non-contact high temperature or moving targets.' }
  ],
  quiz: [
    {
      q: 'What is 100 °C expressed on the Kelvin and Fahrenheit scales?',
      options: ['273.15 K and 180 °F', '373.15 K and 212 °F', '373.15 K and 180 °F', '212 K and 373.15 °F'],
      answer: 1,
      explain: 'K = 100 + 273.15 = 373.15 K; °F = (9×100/5) + 32 = 212 °F.'
    },
    {
      q: 'Which thermometer family is non-contact and operates above ~700 °C?',
      options: ['Bimetal strip', 'Platinum RTD', 'Optical pyrometer', 'Vapour-pressure filled thermometer'],
      answer: 2,
      explain: 'Optical and radiation pyrometers measure thermal emission from >700 °C bodies without touching them.'
    }
  ],
  selfTest: [
    { q: 'Tabulate the 6 physical effects, instruments, and approximate °C ranges.', a: 'Liquid exp. (glass -38..350 °C), Solid exp. (bimetal -50..500 °C), Pressure (filled -100..600 °C), Thermoelectric (TC -200..1600+ °C), Resistance (RTD -200..850 °C, thermistor -50..150 °C), Radiation (optical >700 °C).' },
    { q: 'Compare expansion, electrical, and radiation classes and give 6 industrial applications.', a: 'Expansion needs no power; electrical suits remote automation; radiation needs no contact. Uses: furnaces, engines, boilers, HVAC, food, medicine, electronics.' },
    { q: 'Convert 0 °C and 100 °C into K and °F and list selection criteria.', a: '0 °C = 273.15 K = 32 °F; 100 °C = 373.15 K = 212 °F. Criteria: range, accuracy, response, environment, cost, remote reading.' }
  ],
  commonMistakes: [
    'Converting Celsius to Kelvin using +273 instead of 273.15 when precision is asked.',
    'Listing RTDs as self-generating or optical pyrometers as contact sensors.',
    'Omitting thermistor range (-50 to 150 °C typical) from the classification table.'
  ]
});
