window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 3,
  unit: 'Unit 1',
  code: 'U1-Q3',
  marks: 6,
  title: 'Ion-Exchange (Demineralization) Process and Comparison',
  keywords: 'ion exchange demineralization deionization cation anion resin RH ROH SO3H COOH quaternary ammonium HCl NaOH degasifier CO2 mixed-bed 0-2 ppm conductivity',
  diagrams: [
    {
      title: 'Three-Column Ion-Exchange (Demineralization) Plant',
      caption: 'Fig. 1.4: Ion-Exchange Plant — Cation Column, Degasifier Tower, Anion Column & Regenerant Tanks (0–2 ppm DM Water)',
      drawSteps: [
        'Draw the Cation Exchanger column on the left with overhead HCl Tank, hard water inlet, resin bed, gravel bed, and acid drain.',
        'Draw the central Degasifier Tower with internal staggered baffles, top CO2 vent, and bottom air blower + transfer pump.',
        'Draw the Anion Exchanger column on the right with overhead NaOH Tank, anion resin bed, gravel bed, alkali drain, and DM water outlet.',
        'Connect the piping from Cation -> Degasifier -> Pump -> Anion -> DM Water Tank with directional flow arrows.',
        'Label every column, tank, bed, vent, and outlet cleanly with straight leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q3v2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q3v2-cat" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#fef2f2"/>
            <circle cx="3" cy="3" r="1.6" fill="#dc2626" fill-opacity="0.35" stroke="#991b1b" stroke-width="0.8"/>
            <circle cx="8" cy="8" r="1.6" fill="#dc2626" fill-opacity="0.35" stroke="#991b1b" stroke-width="0.8"/>
          </pattern>
          <pattern id="q3v2-an" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#eff6ff"/>
            <circle cx="3" cy="3" r="1.6" fill="#0284C7" fill-opacity="0.35" stroke="#075985" stroke-width="0.8"/>
            <circle cx="8" cy="8" r="1.6" fill="#0284C7" fill-opacity="0.35" stroke="#075985" stroke-width="0.8"/>
          </pattern>
          <pattern id="q3v2-grav" width="14" height="10" patternUnits="userSpaceOnUse">
            <rect width="14" height="10" fill="#e2e8f0"/>
            <ellipse cx="4" cy="4" rx="3" ry="1.8" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
            <ellipse cx="11" cy="8" rx="3" ry="1.8" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="26" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ION-EXCHANGE (DEMINERALIZATION) WATER TREATMENT PLANT</text>

        <!-- Step 1: Cation Column + HCl Tank -->
        <g data-step="1">
          <rect x="92" y="46" width="110" height="44" rx="4" fill="#fef2f2" stroke="#991b1b" stroke-width="1.6"/>
          <text x="147" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Acid Tank</text>
          <text x="147" y="80" text-anchor="middle" font-size="9.5" fill="#991b1b">(dil. HCl)</text>
          <line x1="147" y1="90" x2="147" y2="148" stroke="#0f172a" stroke-width="2"/>
          <polygon points="140,108 154,120 154,108 140,120" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="22,128 124,128 124,148" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <polygon points="58,121 74,135 74,121 58,135" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="82" y="148" width="130" height="252" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <path d="M 84 176 Q 116 171 148 176 T 210 176" fill="none" stroke="#0284C7" stroke-width="1.3"/>
          <rect x="84" y="188" width="126" height="142" fill="url(#q3v2-cat)" stroke="#991b1b" stroke-width="1.2"/>
          <rect x="84" y="330" width="126" height="44" fill="url(#q3v2-grav)" stroke="#475569" stroke-width="1.1"/>
          <line x1="84" y1="374" x2="210" y2="374" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6,3"/>
          <line x1="147" y1="400" x2="147" y2="462" stroke="#0f172a" stroke-width="2"/>
          <polygon points="140,420 154,434 154,420 140,434" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
        </g>

        <!-- Step 2: Degasifier Tower -->
        <g data-step="2">
          <rect x="355" y="128" width="130" height="252" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <line x1="357" y1="184" x2="445" y2="200" stroke="#334155" stroke-width="2.2"/>
          <line x1="483" y1="220" x2="395" y2="236" stroke="#334155" stroke-width="2.2"/>
          <line x1="357" y1="256" x2="445" y2="272" stroke="#334155" stroke-width="2.2"/>
          <line x1="483" y1="292" x2="395" y2="308" stroke="#334155" stroke-width="2.2"/>
          <path d="M 357 346 Q 388 341 420 346 T 483 346" fill="none" stroke="#0284C7" stroke-width="1.4"/>
          <line x1="448" y1="128" x2="448" y2="66" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="485" y1="330" x2="544" y2="330" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 3: Anion Column + NaOH Tank + DM Water Tank -->
        <g data-step="3">
          <rect x="598" y="46" width="110" height="44" rx="4" fill="#eff6ff" stroke="#0284C7" stroke-width="1.6"/>
          <text x="653" y="65" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">Alkali Tank</text>
          <text x="653" y="80" text-anchor="middle" font-size="9.5" fill="#075985">(dil. NaOH)</text>
          <line x1="653" y1="90" x2="653" y2="148" stroke="#0f172a" stroke-width="2"/>
          <polygon points="646,108 660,120 660,108 646,120" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <rect x="588" y="148" width="130" height="252" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <path d="M 590 176 Q 622 171 654 176 T 716 176" fill="none" stroke="#0284C7" stroke-width="1.3"/>
          <rect x="590" y="188" width="126" height="142" fill="url(#q3v2-an)" stroke="#0284C7" stroke-width="1.2"/>
          <rect x="590" y="330" width="126" height="44" fill="url(#q3v2-grav)" stroke="#475569" stroke-width="1.1"/>
          <line x1="590" y1="374" x2="716" y2="374" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6,3"/>
          <line x1="653" y1="400" x2="653" y2="462" stroke="#0f172a" stroke-width="2"/>
          <polygon points="646,420 660,434 660,420 646,434" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <!-- DM Water Storage Tank -->
          <rect x="780" y="334" width="96" height="92" rx="6" fill="#f0fdf4" stroke="#15803D" stroke-width="2"/>
          <path d="M 782 362 Q 806 357 830 362 T 874 362" fill="none" stroke="#15803D" stroke-width="1.5"/>
          <text x="828" y="388" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803D">DM Water</text>
          <text x="828" y="403" text-anchor="middle" font-size="10" font-weight="700" fill="#15803D">Tank</text>
        </g>

        <!-- Step 4: Transfer Piping & Pump -->
        <g data-step="4">
          <polyline points="212,388 286,388 286,104 420,104 420,128" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <polyline points="420,380 420,428 548,428 548,128 632,128 632,148" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="484" cy="428" r="15" fill="#e0f2fe" stroke="#0f172a" stroke-width="1.8"/>
          <polygon points="478,420 494,428 478,436" fill="#0284C7"/>
          <polyline points="718,388 780,388" fill="none" stroke="#15803D" stroke-width="2.4"/>
          <polygon points="738,381 752,395 752,381 738,395" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
        </g>

        <!-- Step 5: Animated Flow + Labels -->
        <g data-step="5">
          <line x1="26" y1="128" x2="52" y2="128" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q3v2-arr)"/>
          <line x1="286" y1="260" x2="286" y2="190" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q3v2-arr)"/>
          <line x1="448" y1="100" x2="448" y2="68" class="flow-anim" stroke="#dc2626" stroke-width="2" marker-end="url(#q3v2-arr)"/>
          <line x1="534" y1="330" x2="496" y2="330" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q3v2-arr)"/>
          <line x1="548" y1="260" x2="548" y2="190" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q3v2-arr)"/>
          <line x1="756" y1="388" x2="778" y2="388" class="flow-anim" stroke="#15803D" stroke-width="2" marker-end="url(#q3v2-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><line x1="22" y1="128" x2="48" y2="108" stroke="#475569" stroke-width="1"/><circle cx="22" cy="128" r="2.6" fill="#0f172a"/><rect class="label-bg" x="12" y="84" width="76" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="16" y="98">Hard Water</text><text x="16" y="112">Inlet</text></g>
          <g class="svg-label-item"><line x1="147" y1="252" x2="215" y2="252" stroke="#475569" stroke-width="1"/><circle cx="147" cy="252" r="2.6" fill="#991b1b"/><rect class="label-bg" x="92" y="236" width="110" height="30" rx="4" fill="#fff" fill-opacity="0.92"/><text x="147" y="250" text-anchor="middle" fill="#991b1b">Cation Resin</text><text x="147" y="263" text-anchor="middle" font-size="10.5" fill="#991b1b">(RH<tspan dy="-4" font-size="78%">+</tspan><tspan dy="4" font-size="100%">)</tspan></text></g>
          <g class="svg-label-item"><line x1="147" y1="462" x2="147" y2="484" stroke="#475569" stroke-width="1"/><circle cx="147" cy="462" r="2.6" fill="#991b1b"/><rect class="label-bg" x="78" y="486" width="138" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="147" y="502" text-anchor="middle" fill="#991b1b">Acid Drain</text></g>
          <g class="svg-label-item"><line x1="448" y1="66" x2="448" y2="54" stroke="#475569" stroke-width="1"/><circle cx="448" cy="66" r="2.6" fill="#dc2626"/><rect class="label-bg" x="392" y="34" width="112" height="22" rx="4" fill="#fff" fill-opacity="0.92"/><text x="448" y="49" text-anchor="middle" fill="#dc2626">CO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"> Vent</tspan></text></g>
          <g class="svg-label-item"><line x1="420" y1="144" x2="420" y2="162" stroke="#475569" stroke-width="1"/><circle cx="420" cy="144" r="2.6" fill="#0f172a"/><rect class="label-bg" x="364" y="148" width="112" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="420" y="164" text-anchor="middle">Degasifier Baffles</text></g>
          <g class="svg-label-item"><line x1="544" y1="330" x2="544" y2="300" stroke="#475569" stroke-width="1"/><circle cx="544" cy="330" r="2.6" fill="#0284C7"/><rect class="label-bg" x="498" y="276" width="84" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="540" y="292" text-anchor="middle">Air Blower</text></g>
          <g class="svg-label-item"><line x1="484" y1="443" x2="484" y2="462" stroke="#475569" stroke-width="1"/><circle cx="484" cy="443" r="2.6" fill="#0f172a"/><rect class="label-bg" x="432" y="464" width="104" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="484" y="480" text-anchor="middle">Transfer Pump</text></g>
          <g class="svg-label-item"><line x1="653" y1="252" x2="720" y2="252" stroke="#475569" stroke-width="1"/><circle cx="653" cy="252" r="2.6" fill="#075985"/><rect class="label-bg" x="598" y="236" width="110" height="30" rx="4" fill="#fff" fill-opacity="0.92"/><text x="653" y="250" text-anchor="middle" fill="#075985">Anion Resin</text><text x="653" y="263" text-anchor="middle" font-size="10.5" fill="#075985">(R'OH<tspan dy="-4" font-size="78%">&minus;</tspan><tspan dy="4" font-size="100%">)</tspan></text></g>
          <g class="svg-label-item"><line x1="653" y1="462" x2="653" y2="484" stroke="#475569" stroke-width="1"/><circle cx="653" cy="462" r="2.6" fill="#075985"/><rect class="label-bg" x="584" y="486" width="138" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="653" y="502" text-anchor="middle" fill="#075985">Alkali Drain</text></g>
          <g class="svg-label-item"><line x1="828" y1="334" x2="828" y2="298" stroke="#475569" stroke-width="1"/><circle cx="828" cy="334" r="2.6" fill="#15803D"/><rect class="label-bg" x="742" y="264" width="146" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="815" y="279" text-anchor="middle" fill="#15803D">Demineralized Water</text><text x="815" y="292" text-anchor="middle" font-size="10.5" fill="#475569">(0–2 ppm)</text></g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q3v2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: ION-EXCHANGE PLANT</text>
        <g data-step="1"><rect x="85" y="140" width="120" height="250" fill="none" stroke="#0f172a" stroke-width="2.2"/><rect x="100" y="55" width="90" height="40" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="145" y1="95" x2="145" y2="140" stroke="#0f172a" stroke-width="1.8"/><line x1="145" y1="390" x2="145" y2="455" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q3v2s-arr)"/><line x1="25" y1="125" x2="120" y2="125" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q3v2s-arr)"/></g>
        <g data-step="2"><rect x="355" y="130" width="120" height="240" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="355" y1="190" x2="435" y2="210" stroke="#0f172a" stroke-width="1.6"/><line x1="475" y1="245" x2="395" y2="265" stroke="#0f172a" stroke-width="1.6"/><line x1="440" y1="130" x2="440" y2="68" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q3v2s-arr)"/><line x1="530" y1="320" x2="475" y2="320" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q3v2s-arr)"/></g>
        <g data-step="3"><rect x="590" y="140" width="120" height="250" fill="none" stroke="#0f172a" stroke-width="2.2"/><rect x="605" y="55" width="90" height="40" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="650" y1="95" x2="650" y2="140" stroke="#0f172a" stroke-width="1.8"/><line x1="650" y1="390" x2="650" y2="455" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q3v2s-arr)"/><rect x="780" y="330" width="90" height="80" fill="none" stroke="#0f172a" stroke-width="2"/></g>
        <g data-step="4"><polyline points="205,370 280,370 280,105 415,105 415,130" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q3v2s-arr)"/><polyline points="415,370 415,420 540,420 540,120 630,120 630,140" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q3v2s-arr)"/><circle cx="480" cy="420" r="12" fill="#fff" stroke="#0f172a" stroke-width="1.6"/><line x1="710" y1="370" x2="780" y2="370" stroke="#0f172a" stroke-width="2" marker-end="url(#q3v2s-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="105" y="65" width="80" height="22" fill="#fff"/><text x="145" y="80" text-anchor="middle">HCl Tank</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="95" y="245" width="100" height="24" fill="#fff"/><text x="145" y="262" text-anchor="middle">Cation (RH+)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="395" y="45" width="90" height="22" fill="#fff"/><text x="440" y="60" text-anchor="middle">CO2 Vent</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="610" y="65" width="80" height="22" fill="#fff"/><text x="650" y="80" text-anchor="middle">NaOH Tank</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="600" y="245" width="100" height="24" fill="#fff"/><text x="650" y="262" text-anchor="middle">Anion (R'OH-)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="770" y="360" width="110" height="24" fill="#fff"/><text x="825" y="376" text-anchor="middle">DM Water</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Ion-Exchange Process)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Principle:</strong> reversible exchange of ions between a stationary ion-exchange phase and the external liquid mobile phase.</div>
      <p><strong>Resins:</strong> insoluble, cross-linked organic polymers with micro-porous structure; functional groups on the chain do the exchange. Acidic groups exchange H<sup>+</sup> for other cations: cation exchange resin RH<sup>+</sup>. Basic groups exchange anions: anion exchange resin ROH<sup>&minus;</sup>.</p>
      <p><strong>Process:</strong> hard water first passes through the cation column which removes all cations and releases equal H<sup>+</sup>:</p>
      <div class="eq">2RH<sup>+</sup> + Ca<sup>2+</sup> &rarr; R<sub>2</sub>Ca<sup>2+</sup> + 2H<sup>+</sup><br>2RH<sup>+</sup> + Mg<sup>2+</sup> &rarr; R<sub>2</sub>Mg<sup>2+</sup> + 2H<sup>+</sup></div>
      <p>Then through the anion column which removes all anions and releases equal OH<sup>&minus;</sup>:</p>
      <div class="eq">ROH<sup>&minus;</sup> + Cl<sup>&minus;</sup> &rarr; RCl + OH<sup>&minus;</sup><br>2ROH + SO<sub>4</sub><sup>2&minus;</sup> &rarr; R<sub>2</sub>SO<sub>4</sub> + 2OH<sup>&minus;</sup><br>2ROH + CO<sub>3</sub><sup>2&minus;</sup> &rarr; R<sub>2</sub>CO<sub>3</sub> + 2OH<sup>&minus;</sup><br>H<sup>+</sup> + OH<sup>&minus;</sup> &rarr; H<sub>2</sub>O</div>
      <p>Water free from cations and anions is <strong>demineralised water</strong>.</p>
      <p><strong>Regeneration:</strong> cation resin by HCl or dil. H<sub>2</sub>SO<sub>4</sub>: R<sub>2</sub>Ca<sup>2+</sup> + 2H<sup>+</sup> &rarr; 2RH<sup>+</sup> + Ca<sup>2+</sup>, then wash with deionised water. Anion resin by dil. NaOH: R<sub>2</sub>SO<sub>4</sub><sup>2&minus;</sup> + 2OH<sup>&minus;</sup> &rarr; 2ROH + SO<sub>4</sub><sup>2&minus;</sup>, then wash. Both are reused.</p>
      <div class="block-adv"><strong>Advantages:</strong> softens highly acidic or alkaline water; very low hardness.</div>
      <div class="block-lim"><strong>Disadvantages:</strong> costly equipment and chemicals; turbidity reduces output.</div>`
    },
    {
      heading: 'Additional points — Definition, Introduction & Ion-Exchange Resins',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Ion-Exchange (Demineralization or Deionization)</strong> is a water purification process in which practically all dissolved mineral cations and anions are completely removed from water by passing it sequentially through beds of insoluble, cross-linked, microporous organic polymer resins, yielding ultra-pure water chemically equivalent to distilled water (<strong>0–2 ppm residual hardness</strong>).
        </div>
        <p><strong>Introduction &amp; Resin Structure:</strong> Unlike Zeolite softening (which exchanges Na<sup>+</sup> for Ca<sup>2+</sup>/Mg<sup>2+</sup> and leaves dissolved sodium salts behind), demineralization replaces <strong>all cations with H<sup>+</sup></strong> and <strong>all anions with OH<sup>&minus;</sup></strong> without boiling. Chemically, ion-exchange resins are insoluble, three-dimensional, cross-linked organic polymers synthesized by copolymerization of <strong>styrene and divinylbenzene (DVB)</strong>, followed by functionalization with ionizable acidic or basic active groups:</p>
        <ul>
          <li><strong>1. Cation Exchange Resins (RH<sup>+</sup>):</strong> Styrene&ndash;DVB copolymers carrying exchangeable acidic functional groups such as sulphonic acid (<code>&minus;SO<sub>3</sub>H</code>) or carboxylic acid (<code>&minus;COOH</code>) or phenolic (<code>&minus;OH</code>) groups. Strong-acid cation resins exchange H<sup>+</sup> rapidly for all dissolved metallic cations (Ca<sup>2+</sup>, Mg<sup>2+</sup>, Na<sup>+</sup>, K<sup>+</sup>, Fe<sup>2+</sup>) across a wide pH range.</li>
          <li><strong>2. Anion Exchange Resins (R'OH<sup>&minus;</sup>):</strong> Styrene&ndash;DVB copolymers carrying basic functional groups such as quaternary ammonium hydroxide (<code>&minus;N<sup>+</sup>(CH<sub>3</sub>)<sub>3</sub>OH<sup>&minus;</sup></code>), amine (<code>&minus;NH<sub>2</sub></code>), or substituted amino groups capable of exchanging OH<sup>&minus;</sup> ions for all dissolved acid anions (Cl<sup>&minus;</sup>, SO<sub>4</sub><sup>2&minus;</sup>, NO<sub>3</sub><sup>&minus;</sup>, HCO<sub>3</sub><sup>&minus;</sup>, CO<sub>3</sub><sup>2&minus;</sup>, and weakly acidic silicate HSiO<sub>3</sub><sup>&minus;</sup> in strong-base resins).</li>
        </ul>
      `
    },
    {
      heading: 'Additional points — Working, Degasifier, Mixed-Bed Option & Reactions',
      icon: '&#9883;',
      html: `
        <p><strong>Why Two Columns Are Needed:</strong> In the first column, cation resin replaces every metal cation with <strong>H<sup>+</sup></strong>, converting all salts into their corresponding mineral acids (HCl, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>CO<sub>3</sub>), so the effluent is strongly acidic (low pH). In the second column, anion resin replaces all acid anions with <strong>OH<sup>&minus;</sup></strong>, which instantaneously neutralizes H<sup>+</sup> to form pure H<sub>2</sub>O.</p>
        <p><strong>Step-by-Step Working (Fig. 1.4):</strong> Raw clarified water first enters from the top of the <strong>Cation Exchange Column (RH<sup>+</sup>)</strong>, passes downward through the resin and supporting gravel bed, travels through a <strong>Degasifier Tower</strong> to strip dissolved CO<sub>2</sub>, and is then pumped through the <strong>Anion Exchange Column (R'OH<sup>&minus;</sup>)</strong> before exiting as demineralized (DM) water:</p>
        <div class="eq">
          <strong>Cation Exchange Column Reactions:</strong><br>
          2RH + Ca<sup>2+</sup> &rarr; R<sub>2</sub>Ca + 2H<sup>+</sup> &nbsp; | &nbsp; 2RH + Mg<sup>2+</sup> &rarr; R<sub>2</sub>Mg + 2H<sup>+</sup> &nbsp; | &nbsp; RH + Na<sup>+</sup> &rarr; RNa + H<sup>+</sup><br><br>
          <strong>Degasification of Carbonic Acid:</strong><br>
          H<sup>+</sup> + HCO<sub>3</sub><sup>&minus;</sup> &rarr; H<sub>2</sub>CO<sub>3</sub> &rarr; H<sub>2</sub>O + CO<sub>2</sub>&uarr;<br><br>
          <strong>Anion Exchange Column Reactions:</strong><br>
          R'OH + Cl<sup>&minus;</sup> &rarr; R'Cl + OH<sup>&minus;</sup><br>
          2R'OH + SO<sub>4</sub><sup>2&minus;</sup> &rarr; R'<sub>2</sub>SO<sub>4</sub> + 2OH<sup>&minus;</sup> &nbsp; | &nbsp; 2R'OH + CO<sub>3</sub><sup>2&minus;</sup> &rarr; R'<sub>2</sub>CO<sub>3</sub> + 2OH<sup>&minus;</sup><br><br>
          <strong>Neutralisation to Pure Demineralized Water:</strong> H<sup>+</sup> + OH<sup>&minus;</sup> &rarr; H<sub>2</sub>O
        </div>
        <p><strong>Role of the Degasifier Tower:</strong> Acidic water cascading down perforated baffles meets a counter-current blast of air from a blower, stripping dissolved CO<sub>2</sub> gas out through the top vent. Removing CO<sub>2</sub> mechanically prevents unnecessary exhaustion of the expensive anion resin and saves substantial NaOH regenerant.</p>
        <p><strong>Mixed-Bed Deionizer Option:</strong> For ultra-pure water (boiler &gt; 60 atm or electronics), cation and anion resins are intimately mixed in a single vessel, creating thousands of microscopic alternating cation&ndash;anion stages and suppressing ion leakage completely. Before regeneration, upward backwashing classifies the bed cleanly by density (lighter anion resin settles on top, denser cation resin on bottom) so HCl and NaOH can be fed separately.</p>
      `
    },
    {
      heading: 'Additional points — Exhaustion, Regeneration, Advantages & Limitations',
      icon: '&#9881;',
      html: `
        <p><strong>Exhaustion &amp; Four-Step Regeneration Cycle:</strong> When active H<sup>+</sup> and OH<sup>&minus;</sup> sites become saturated with Ca<sup>2+</sup>/Mg<sup>2+</sup> and Cl<sup>&minus;</sup>/SO<sub>4</sub><sup>2&minus;</sup>, outlet <strong>electrical conductivity rises</strong> and pH shifts abruptly. Regeneration follows four steps: (i) <strong>Backwash</strong> (upward water flow loosens trapped fines), (ii) <strong>Chemical Injection</strong> (2–5% dilute HCl or H<sub>2</sub>SO<sub>4</sub> to cation bed; 4% dilute NaOH to anion bed), (iii) <strong>Slow Rinse</strong> (displaces regenerant evenly), and (iv) <strong>Fast Rinse</strong> until effluent conductivity returns to baseline:</p>
        <div class="eq">
          <strong>Cation Regeneration (dilute HCl / H<sub>2</sub>SO<sub>4</sub>):</strong> R<sub>2</sub>Ca + 2H<sup>+</sup> &rarr; 2RH + Ca<sup>2+</sup> &nbsp; (R<sub>2</sub>Mg + 2H<sup>+</sup> &rarr; 2RH + Mg<sup>2+</sup>, drained as soluble chloride/sulphate)<br>
          <strong>Anion Regeneration (dilute NaOH):</strong> R'<sub>2</sub>SO<sub>4</sub> + 2OH<sup>&minus;</sup> &rarr; 2R'OH + SO<sub>4</sub><sup>2&minus;</sup> &nbsp; | &nbsp; R'Cl + OH<sup>&minus;</sup> &rarr; R'OH + Cl<sup>&minus;</sup> &nbsp; (to alkali drain)
        </div>
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Produces ultra-soft, salt-free water (<strong>0–2 ppm hardness</strong>) essential for high-pressure power-plant boilers; (2) Treats <strong>strongly acidic or alkaline raw water</strong> effortlessly; (3) Completely removes both <strong>cations and anions</strong>, eliminating caustic embrittlement risk; (4) Generates zero solid sludge; (5) Resins remain chemically durable over hundreds of regeneration cycles.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) <strong>High capital and chemical cost</strong> (resins, acid-proof linings, HCl, NaOH); (2) Raw water <strong>turbidity must stay below ~10 ppm</strong> (suspended silt fouls resin beads and raises pressure drop); (3) Dissolved organics, oil, and free chlorine oxidize and degrade anion resins rapidly; (4) Effluent quality falls quickly if heavy metal ions poison resin sites.
        </div>
      `
    },
    {
      heading: 'Additional points — Comparison Table & Conclusion',
      icon: '&#9878;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Lime-soda (hot)</th><th>Zeolite</th><th>Ion exchange</th></tr>
            <tr><td><strong>Residual hardness</strong></td><td>15–30 ppm</td><td>about 10 ppm</td><td><strong>0–2 ppm</strong></td></tr>
            <tr><td><strong>Sludge</strong></td><td>large</td><td>none</td><td>none</td></tr>
            <tr><td><strong>Acidic water</strong></td><td>can treat</td><td>cannot</td><td><strong>can treat</strong></td></tr>
            <tr><td><strong>Running cost</strong></td><td>low</td><td>moderate</td><td>high</td></tr>
            <tr><td><strong>Boiler use</strong></td><td>low pressure</td><td>medium pressure</td><td><strong>high pressure</strong></td></tr>
          </table>
        </div>
        <p><strong>Applications &amp; Conclusion:</strong> Ion-exchange is the best of the three softening methods for water purity and is selected for <strong>high-pressure power-plant boilers, pharmaceutical manufacturing, chemical laboratories, and semiconductor/electronics</strong> rinsing.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Resins:</strong> Cation RH<sup>+</sup> (-SO<sub>3</sub>H / -COOH) &amp; Anion R\'OH<sup>&minus;</sup> (quaternary ammonium / -NH<sub>2</sub>).',
      '<strong>Sequence:</strong> Hard water &rarr; Cation column &rarr; Degasifier (CO<sub>2</sub> vent) &rarr; Pump &rarr; Anion column &rarr; DM water (<strong>0–2 ppm</strong>).',
      '<strong>Regeneration:</strong> Cation with <strong>dil. HCl</strong>; Anion with <strong>dil. NaOH</strong>.'
    ],
    equations: '2RH + Ca2+ -> R2Ca + 2H+ | R\'OH + Cl- -> R\'Cl + OH- | H+ + OH- -> H2O | R2Ca + 2H+ -> 2RH + Ca2+',
    bullets: [
      'Degasifier reduces anion load and NaOH usage by stripping CO2.',
      'Mixed-bed gives ultra-pure water; resins separated by density.',
      'Turbidity must be <10 ppm; detects exhaustion via conductivity rise.'
    ]
  },
  memory: {
    mnemonic: 'CAT first, AN next, WATER last',
    expansion: [
      'Resin = insoluble, cross-linked, porous',
      'Cation releases H⁺',
      'Anion releases OH⁻',
      'H⁺ + OH⁻ = demineralised water',
      'Acid recharges cation; alkali recharges anion',
      'Merits: acid/alkali water, very soft; Demerits: cost, turbidity'
    ],
    story: 'Think of a two-step security checkpoint: Guard 1 (Cation) swaps every metal troublemaker for a hydrogen pass (H+). Before Guard 2, a fan (Degasifier) blows away fizzy CO2 gas so Guard 2 (Anion) works less hard swapping anions for OH-. Inside the exit hall, H+ and OH- shake hands and become pure H2O!',
    flow: 'Hard Water -> Cation (H+) -> Degasifier (-CO2) -> Pump -> Anion (OH-) -> Pure DM Water (0–2 ppm)',
    revise30s: [
      'RH+ (-SO3H/-COOH) + R\'OH- (amine/quaternary ammonium).',
      'Degasifier blows out CO2 to save NaOH.',
      'Acid recharges cation (dil. HCl); Alkali recharges anion (dil. NaOH).',
      '0–2 ppm hardness; best for high-pressure boilers; turbidity < 10 ppm.'
    ]
  },
  flashcards: [
    { front: 'What functional groups are present in Cation vs. Anion exchange resins?', back: 'Cation (RH+): -SO3H or -COOH. Anion (R\'OH-): quaternary ammonium or amino (-NH2) groups.' },
    { front: 'Why is a Degasifier tower placed between the Cation and Anion columns?', back: 'To strip CO2 formed from H2CO3 using air, reducing the ionic load on the anion column and saving NaOH.' },
    { front: 'How are exhausted Cation and Anion beds regenerated?', back: 'Cation with dilute HCl (R2Ca + 2H+ -> 2RH + Ca2+); Anion with dilute NaOH (R\'2SO4 + 2OH- -> 2R\'OH + SO4^2-).' },
    { front: 'How are mixed-bed cation and anion resins separated before regeneration?', back: 'By density difference via upward backwashing (lighter anion resin floats above denser cation resin).' },
    { front: 'Compare residual hardness and boiler suitability: Hot Lime-Soda vs. Zeolite vs. Ion Exchange.', back: 'Hot Lime-Soda: 15–30 ppm (low P); Zeolite: ~10 ppm (medium P); Ion Exchange: 0–2 ppm (high P).' }
  ],
  quiz: [
    {
      q: 'What is the residual hardness achieved by Ion-Exchange demineralization?',
      options: ['50–60 ppm', '15–30 ppm', 'About 10 ppm', '0–2 ppm'],
      answer: 3,
      explain: 'Ion-exchange removes practically all cations and anions, giving 0–2 ppm DM water.'
    },
    {
      q: 'Which parameter signals that ion-exchange columns are exhausted?',
      options: ['Drop in pH below 2', 'Rise in outlet electrical conductivity', 'Sludge buildup', 'Temperature drop'],
      answer: 1,
      explain: 'Leaking ions sharply raise electrical conductivity at the outlet.'
    },
    {
      q: 'What maximum raw-water turbidity is recommended for Ion-Exchange columns?',
      options: ['Below 10 ppm', '100 ppm', '500 ppm', 'Any turbidity is fine'],
      answer: 0,
      explain: 'Turbidity above ~10 ppm clogs fine polymer resin pores and lowers output.'
    }
  ],
  selfTest: [
    { q: 'Define demineralization and describe the functional groups on cation and anion resins.', a: 'Removal of practically all cations and anions using cross-linked polymer resins: RH+ has -SO3H or -COOH groups; R\'OH- has quaternary ammonium or amino groups.' },
    { q: 'Write all balanced ion-exchange reactions for Ca2+, Na+, Cl-, SO4^2-, CO3^2-, and neutralization.', a: '2RH + Ca2+ -> R2Ca + 2H+; RH + Na+ -> RNa + H+; R\'OH + Cl- -> R\'Cl + OH-; 2R\'OH + SO4^2- -> R\'2SO4 + 2OH-; 2R\'OH + CO3^2- -> R\'2CO3 + 2OH-; H+ + OH- -> H2O.' },
    { q: 'Explain the purpose of the degasifier and how mixed-bed ion exchangers operate.', a: 'The degasifier blows air to strip CO2 from H2CO3, saving anion resin and NaOH. Mixed-bed columns mix both resins for multi-stage purity and separate them by density during backwash.' },
    { q: 'Write regeneration equations and explain how exhaustion is detected.', a: 'Exhaustion is detected by rising outlet conductivity. Regeneration: R2Ca + 2H+ -> 2RH + Ca2+ (dil. HCl) and R\'2SO4 + 2OH- -> 2R\'OH + SO4^2- (dil. NaOH).' },
    { q: 'Compare Hot Lime-Soda, Zeolite, and Ion-Exchange across residual hardness, sludge, acidic water, cost, and boiler use.', a: 'Hot L-S: 15–30 ppm, large sludge, treats acid, low cost, low-P boilers. Zeolite: ~10 ppm, no sludge, cannot treat acid, moderate cost, medium-P. Ion-Exchange: 0–2 ppm, no sludge, treats acid, high cost, high-P.' }
  ],
  commonMistakes: [
    'Omitting the Degasifier tower and transfer pump between Cation and Anion columns in the plant diagram.',
    'Writing that Ion-Exchange uses 10% NaCl brine for regeneration instead of dilute HCl and dilute NaOH.',
    'Forgetting the H+ + OH- -> H2O neutralization step.'
  ]
});
