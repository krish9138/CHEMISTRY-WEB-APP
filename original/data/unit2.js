window.QUESTIONS.push(
  {
    id: 8,
    unit: 'Unit 2',
    code: 'U2-Q8',
    title: 'Corrosion & Dry Corrosion (Direct Chemical Attack) Mechanism',
    keywords: 'dry corrosion direct chemical attack oxidation pilling bedworth stable porous unstable volatile hydrogen embrittlement decarburization liquid metal',
    cap: 'Fig. 2.1: Mechanism of Dry Oxidation Corrosion & Behavior of Four Oxide Film Types (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q8-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <marker id="q8-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q8-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.4"/>
        </pattern>
        <pattern id="q8-oxide" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.2" fill="#94a3b8"/><circle cx="8" cy="8" r="1.2" fill="#64748b"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">DRY OXIDATION CORROSION MECHANISM &amp; OXIDE FILM TYPES</text>

      <!-- LEFT/CENTER: OXIDATION MECHANISM CUTAWAY -->
      <rect x="26" y="42" width="446" height="362" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="249" y="63" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1e3a8a">(A) Outward Diffusion Oxidation Mechanism</text>

      <!-- Air / Oxygen Environment -->
      <circle cx="155" cy="96" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><text x="155" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">O₂</text>
      <circle cx="245" cy="90" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><text x="245" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">O₂</text>
      <circle cx="335" cy="96" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><text x="335" y="100" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">O₂</text>
      <line x1="155" y1="109" x2="155" y2="132" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q8-arrow)"/>
      <line x1="245" y1="103" x2="245" y2="132" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q8-arrow)"/>
      <line x1="335" y1="109" x2="335" y2="132" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q8-arrow)"/>
      <text x="64" y="102" font-size="10.5" font-weight="600" fill="#0f172a">Dry Air (O₂)</text>

      <!-- Oxide Scale Layer (M2On) -->
      <rect x="64" y="146" width="370" height="84" fill="url(#q8-oxide)" stroke="#0f172a" stroke-width="1.8"/>
      <!-- O2- ions at air-oxide interface -->
      <circle cx="155" cy="158" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/><text x="155" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">O²⁻</text>
      <circle cx="245" cy="158" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/><text x="245" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">O²⁻</text>
      <circle cx="335" cy="158" r="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/><text x="335" y="162" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">O²⁻</text>

      <!-- Outward M^n+ and e- diffusion arrows -->
      <line x1="175" y1="230" x2="175" y2="175" stroke="#dc2626" stroke-width="1.7" marker-end="url(#q8-red)"/>
      <text x="192" y="205" font-size="10" font-weight="700" fill="#dc2626">Mⁿ⁺</text>
      <line x1="275" y1="230" x2="275" y2="175" stroke="#dc2626" stroke-width="1.7" marker-end="url(#q8-red)"/>
      <text x="292" y="205" font-size="10" font-weight="700" fill="#dc2626">e⁻</text>
      <rect x="348" y="184" width="76" height="32" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#475569" stroke-width="1"/>
      <text x="386" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Oxide Scale</text>
      <text x="386" y="211" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">(M₂Oₙ)</text>

      <!-- Hatched Metal Base -->
      <rect x="64" y="230" width="370" height="74" fill="url(#q8-hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="164" y="254" width="170" height="24" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <text x="249" y="270" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Pure Metal Base (M)</text>

      <!-- Equations Box -->
      <rect x="44" y="316" width="410" height="76" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.2"/>
      <text x="249" y="335" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Anodic Oxidation: 2M &rarr; 2Mⁿ⁺ + 2ne⁻</text>
      <text x="249" y="353" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Cathodic Reduction: (n/2)O₂ + 2ne⁻ &rarr; nO²⁻</text>
      <text x="249" y="371" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Overall: 2M + (n/2)O₂ &rarr; M₂Oₙ (Pilling-Bedworth Ratio = V_oxide / V_metal)</text>
      <text x="249" y="386" text-anchor="middle" font-size="9.5" fill="#475569">Rate limited by outward diffusion of smaller Mⁿ⁺ ions &amp; electrons</text>

      <!-- RIGHT PANEL: 4 OXIDE FILM TYPES -->
      <text x="615" y="58" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">(B) 4 Oxide Film Types</text>

      <!-- 1. Stable -->
      <rect x="492" y="72" width="246" height="74" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
      <rect x="504" y="114" width="84" height="22" fill="url(#q8-hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <rect x="504" y="102" width="84" height="12" fill="#86efac" stroke="#166534" stroke-width="1.2"/>
      <path d="M 546 82 L 546 98 L 560 88" fill="none" stroke="#16a34a" stroke-width="1.5"/>
      <text x="600" y="92" font-size="11" font-weight="700" fill="#166534">1. Stable / Non-Porous</text>
      <text x="600" y="107" font-size="9.8" fill="#0f172a">Al, Cr, Cu, Pb (V_ox &ge; V_m)</text>
      <text x="600" y="121" font-size="9.5" fill="#166534">Acts as protective barrier</text>

      <!-- 2. Porous -->
      <rect x="492" y="156" width="246" height="74" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
      <rect x="504" y="198" width="84" height="22" fill="url(#q8-hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <rect x="504" y="184" width="22" height="14" fill="#fde047" stroke="#854d0e" stroke-width="1"/>
      <rect x="534" y="184" width="22" height="14" fill="#fde047" stroke="#854d0e" stroke-width="1"/>
      <rect x="564" y="184" width="24" height="14" fill="#fde047" stroke="#854d0e" stroke-width="1"/>
      <line x1="530" y1="168" x2="530" y2="196" stroke="#dc2626" stroke-width="1.4" marker-end="url(#q8-red)"/>
      <text x="600" y="176" font-size="11" font-weight="700" fill="#854d0e">2. Porous Oxide Film</text>
      <text x="600" y="191" font-size="9.8" fill="#0f172a">Na, K, Ca, Mg (V_ox &lt; V_m)</text>
      <text x="600" y="205" font-size="9.5" fill="#854d0e">Cracks let O₂ continue attack</text>

      <!-- 3. Unstable -->
      <rect x="492" y="240" width="246" height="74" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <rect x="504" y="282" width="84" height="22" fill="url(#q8-hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M 546 278 Q 546 260 562 256" fill="none" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#q8-arrow)"/>
      <text x="565" y="260" font-size="9.5" font-weight="700" fill="#1d4ed8">O₂&uarr;</text>
      <text x="600" y="260" font-size="11" font-weight="700" fill="#1e3a8a">3. Unstable Oxide</text>
      <text x="600" y="275" font-size="9.8" fill="#0f172a">Ag, Au, Pt (Noble metals)</text>
      <text x="600" y="289" font-size="9.5" fill="#1e3a8a">Decomposes back: M₂O &rarr; M+O₂</text>

      <!-- 4. Volatile -->
      <rect x="492" y="324" width="246" height="78" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <rect x="504" y="368" width="84" height="22" fill="url(#q8-hatch)" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M 526 364 Q 520 350 530 338" fill="none" stroke="#dc2626" stroke-width="1.5" marker-end="url(#q8-red)"/>
      <path d="M 556 364 Q 550 350 560 338" fill="none" stroke="#dc2626" stroke-width="1.5" marker-end="url(#q8-red)"/>
      <text x="600" y="345" font-size="11" font-weight="700" fill="#991b1b">4. Volatile Oxide (Fastest!)</text>
      <text x="600" y="360" font-size="9.8" fill="#0f172a">Molybdenum (Mo &rarr; MoO₃&uarr;)</text>
      <text x="600" y="374" font-size="9.5" fill="#dc2626">Oxide vaporizes immediately,</text>
      <text x="600" y="388" font-size="9.5" fill="#dc2626">exposing fresh metal nonstop</text>
    </svg>`,
    body: `
      <h3>1. Definition of Corrosion &amp; Influencing Factors</h3>
      <p><strong>Corrosion</strong> is defined as the gradual, spontaneous destruction or deterioration of a metal or alloy caused by unwanted chemical or electrochemical reaction with its surrounding environment (air, moisture, acids, gases, or soils), converting refined metals back into their stable natural ore state (oxides, sulphides, carbonates).</p>
      <p><strong>Factors governing corrosion rate:</strong> (a) Nature of metal (position in galvanic series, purity, physical state, nature of oxide film), and (b) Nature of environment (temperature, humidity, pH, dissolved O<sub>2</sub>/gases, impurities).</p>

      <h3>2. Dry (Direct Chemical) Corrosion</h3>
      <p><strong>Dry corrosion</strong> occurs through direct chemical attack of dry atmospheric gases (O<sub>2</sub>, Cl<sub>2</sub>, SO<sub>2</sub>, H<sub>2</sub>S) or anhydrous liquids on bare metal surfaces in the <strong>absence of moisture or conducting electrolyte</strong>. It comprises three major types:</p>

      <h3>3. Type A: Oxidation Corrosion (Action of Oxygen)</h3>
      <p>Direct attack of atmospheric oxygen on metals at ambient or elevated temperatures (except noble metals Ag, Au, Pt). It proceeds through four sequential steps (Fig. 2.1A):</p>
      <ol>
        <li><strong>Adsorption &amp; Dissociation:</strong> Dry O<sub>2</sub> gas molecules physically adsorb on the bare metal surface and dissociate into oxygen atoms.</li>
        <li><strong>Electron Transfer:</strong> Metal atoms lose valence electrons (oxidation) and oxygen atoms accept them (reduction), forming positive metal ions (M<sup>n+</sup>) and oxide ions (O<sup>2&minus;</sup>):
          <div class="eq">
            2M &rarr; 2M<sup>n+</sup> + 2ne<sup>&minus;</sup> &nbsp; (Loss of electrons)<br>
            (n/2)O<sub>2</sub> + 2ne<sup>&minus;</sup> &rarr; nO<sup>2&minus;</sup> &nbsp; (Gain of electrons)<br>
            <strong>Overall:</strong> 2M + (n/2)O<sub>2</sub> &rarr; M<sub>2</sub>O<sub>n</sub> (Metal oxide scale)
          </div>
        </li>
        <li><strong>Scale Formation &amp; Outward Diffusion:</strong> An initial monolayer of metal oxide forms. For corrosion to continue, either M<sup>n+</sup> ions must diffuse <em>outward</em> or O<sup>2&minus;</sup> ions must diffuse <em>inward</em>. Because M<sup>n+</sup> ions have a much smaller ionic radius than O<sup>2&minus;</sup> ions, outward diffusion of M<sup>n+</sup> ions and electrons controls the rate.</li>
      </ol>

      <h4>Four Types of Oxide Films &amp; Pilling–Bedworth Rule</h4>
      <p>Whether oxidation stops or accelerates depends on the <strong>Pilling–Bedworth Ratio</strong> (<code>V<sub>oxide</sub> / V<sub>metal</sub></code>):</p>
      <ul>
        <li><strong>1. Stable / Non-Porous Oxide Film (Protective):</strong> Volume of oxide &ge; volume of metal consumed (e.g., <code>Al<sub>2</sub>O<sub>3</sub>, Cr<sub>2</sub>O<sub>3</sub>, CuO, PbO</code>). The dense, tightly adhering film blocks O<sub>2</sub> diffusion and halts further corrosion.</li>
        <li><strong>2. Porous Oxide Film (Non-Protective):</strong> Volume of oxide &lt; volume of metal (e.g., alkali &amp; alkaline-earth metals <code>Na, K, Ca, Mg</code>). Tensile stress cracks the thin layer into pores through which oxygen continuously attacks fresh metal.</li>
        <li><strong>3. Unstable Oxide Film:</strong> Oxide immediately decomposes back into pure metal and oxygen (<code>2Ag<sub>2</sub>O &rarr; 4Ag + O<sub>2</sub></code>; Au, Pt). Hence, noble metals undergo zero oxidation corrosion.</li>
        <li><strong>4. Volatile Oxide Film (Fastest Corrosion):</strong> Oxide volatilizes as gas as soon as it forms, leaving fresh metal perpetually exposed (e.g., Molybdenum forming volatile <code>MoO<sub>3</sub>&uarr;</code> at high temperatures).</li>
      </ul>

      <h3>4. Type B: Corrosion by Other Dry Gases</h3>
      <ul>
        <li><strong>Dry Chlorine (Cl<sub>2</sub>):</strong> Attacks tin to form volatile stannic chloride (<code>Sn + 2Cl<sub>2</sub> &rarr; SnCl<sub>4</sub>&uarr;</code>), rapidly destroying tin containers; conversely, Cl<sub>2</sub> on silver forms a protective, non-porous AgCl film.</li>
        <li><strong>Hydrogen Sulphide (H<sub>2</sub>S) — Hydrogen Embrittlement &amp; Decarburization:</strong> In oil refineries, H<sub>2</sub>S reacts with steel to liberate atomic hydrogen (<code>Fe + H<sub>2</sub>S &rarr; FeS + 2H</code>). Atomic H diffuses easily into steel voids and causes:
          <div class="eq">
            <strong>Hydrogen Embrittlement (Room Temp):</strong> 2H &rarr; H<sub>2</sub>&uarr; (builds huge internal pressure, blistering/cracking steel)<br>
            <strong>Decarburization (High Temp):</strong> 4H + C (from steel) &rarr; CH<sub>4</sub>&uarr; (strips carbon, weakening steel)
          </div>
        </li>
      </ul>

      <h3>5. Type C: Anhydrous Liquid &amp; Liquid Metal Corrosion</h3>
      <p>Occurs when anhydrous organic liquids (e.g., phenol attacking Al), inorganic anhydrous liquids (Br<sub>2</sub>, HF), or molten liquid metals (molten Na, Pb, Bi in nuclear reactor heat exchangers) dissolve or penetrate solid metal walls along grain boundaries via alloying or thermal mass transfer.</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("O-G-L + S-P-U-V"):</strong><br>
    <b>3 Dry Types:</b> <b>O</b>xygen, <b>G</b>ases (Cl<sub>2</sub>, H<sub>2</sub>S), <b>L</b>iquids (Anhydrous / Molten metal).<br>
    <b>4 Oxide Films:</b> <b>S</b>table (Al/Cr stops), <b>P</b>orous (Na/Ca cracks), <b>U</b>nstable (Ag/Au safe), <b>V</b>olatile (MoO<sub>3</sub> = <b>Fastest!</b>).`
  },
  {
    id: 9,
    unit: 'Unit 2',
    code: 'U2-Q9',
    title: 'Wet (Electrochemical) Corrosion: Hydrogen Evolution & Oxygen Absorption (Rusting of Iron)',
    keywords: 'wet electrochemical corrosion rusting of iron hydrogen evolution oxygen absorption anode cathode galvanic cell dry vs wet',
    cap: 'Fig. 2.2: Electrochemical Rusting of Iron via Oxygen Absorption Mechanism (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q9-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <marker id="q9-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q9-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.4"/>
        </pattern>
        <pattern id="q9-rust" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.5" fill="#b45309"/><circle cx="6" cy="6" r="1.4" fill="#dc2626"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">ELECTROCHEMICAL (WET) CORROSION — RUSTING OF IRON (O₂ ABSORPTION)</text>

      <!-- Air & O2 entering electrolyte -->
      <circle cx="150" cy="68" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><text x="150" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">O₂</text>
      <circle cx="520" cy="68" r="11" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><text x="520" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">O₂</text>
      <line x1="150" y1="81" x2="150" y2="118" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q9-arrow)"/>
      <line x1="520" y1="81" x2="520" y2="118" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q9-arrow)"/>
      <text x="340" y="75" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Atmospheric Oxygen Dissolving in Moisture Film</text>

      <!-- Aqueous Neutral Electrolyte Film -->
      <path d="M 62 112 Q 112 104 162 112 T 262 112 T 362 112 T 462 112 T 562 112 T 698 112 L 698 205 L 62 205 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="615" y="138" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">Neutral Aqueous</text>
      <text x="615" y="152" text-anchor="middle" font-size="10.5" font-weight="600" fill="#1e3a8a">Electrolyte (H₂O)</text>

      <!-- Surface Oxide Film (Large Cathodic Area) left & right of Crack -->
      <rect x="62" y="190" width="210" height="22" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="318" y="190" width="380" height="22" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
      <text x="167" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Oxide Film (CATHODE)</text>
      <text x="510" y="205" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Large Surface Oxide Film (CATHODE)</text>

      <!-- Iron Metal Base (with Crack = Small Anodic Area) -->
      <path d="M 62 212 L 272 212 L 284 274 L 306 274 L 318 212 L 698 212 L 698 334 L 62 334 Z" fill="url(#q9-hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="272" y="212" width="46" height="62" fill="#fef2f2"/>
      <polyline points="272,212 284,274 306,274 318,212" fill="none" stroke="#dc2626" stroke-width="2.2"/>

      <!-- Porous Rust Mound over Crack Mouth -->
      <path d="M 248 190 Q 295 140 342 190 Z" fill="url(#q9-rust)" stroke="#991b1b" stroke-width="1.6"/>
      <line x1="295" y1="156" x2="295" y2="112" stroke="#991b1b" stroke-width="1" stroke-dasharray="3,2"/>
      <rect x="215" y="92" width="160" height="26" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="1"/>
      <text x="295" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Yellow Rust: Fe(OH)₃</text>

      <!-- Ions & Electron Flows -->
      <line x1="295" y1="258" x2="295" y2="196" stroke="#dc2626" stroke-width="1.6" marker-end="url(#q9-red)"/>
      <text x="326" y="246" font-size="10" font-weight="700" fill="#dc2626">Fe²⁺</text>
      <line x1="445" y1="184" x2="352" y2="178" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q9-arrow)"/>
      <text x="415" y="170" font-size="10" font-weight="700" fill="#1d4ed8">OH⁻ ions</text>
      <line x1="175" y1="184" x2="240" y2="178" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q9-arrow)"/>
      <text x="182" y="170" font-size="10" font-weight="700" fill="#1d4ed8">OH⁻</text>

      <!-- Electron flow arrows inside Iron -->
      <path d="M 282 282 Q 210 296 150 232" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q9-arrow)"/>
      <path d="M 308 282 Q 410 296 490 232" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q9-arrow)"/>
      <rect x="405" y="274" width="110" height="22" rx="4" fill="#ffffff" stroke="#1e3a8a" stroke-width="1"/>
      <text x="460" y="289" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">e⁻ Flow in Iron</text>

      <rect x="230" y="294" width="130" height="24" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
      <text x="295" y="310" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Crack = Small ANODE</text>
      <text x="615" y="282" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Iron Base (Fe)</text>

      <!-- Bottom Reaction Boxes -->
      <rect x="26" y="346" width="225" height="60" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
      <text x="138" y="365" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">At Anode (Crack):</text>
      <text x="138" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Fe &rarr; Fe²⁺ + 2e⁻ (Oxidation)</text>

      <rect x="264" y="346" width="232" height="60" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="380" y="365" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">At Cathode (Oxide Surface):</text>
      <text x="380" y="384" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">½O₂ + H₂O + 2e⁻ &rarr; 2OH⁻</text>

      <rect x="509" y="346" width="225" height="60" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
      <text x="621" y="365" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Precipitation &amp; Rusting:</text>
      <text x="621" y="383" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Fe²⁺ + 2OH⁻ &rarr; Fe(OH)₂</text>
      <text x="621" y="397" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b45309">4Fe(OH)₂ + O₂ + 2H₂O &rarr; 4Fe(OH)₃</text>
    </svg>`,
    body: `
      <h3>1. Principle of Wet (Electrochemical) Corrosion</h3>
      <p><strong>Wet corrosion</strong> is the most common and destructive form of corrosion. It occurs when a conducting liquid or moist electrolyte contacts a metal surface and sets up millions of microscopic <strong>galvanic cells</strong> due to inhomogeneities (impurities, scratches, differential aeration, or contact between two dissimilar metals):</p>
      <ul>
        <li><strong>Anodic Area (Oxidation):</strong> Always undergoes corrosion—metal atoms oxidize into soluble cations releasing electrons: <code>M &rarr; M<sup>n+</sup> + ne<sup>&minus;</sup></code>.</li>
        <li><strong>Cathodic Area (Reduction):</strong> Electrons travel through the metal body to the cathode where non-metallic species in the electrolyte accept them without dissolving the cathode.</li>
      </ul>

      <h3>2. Mechanism 1: Hydrogen Evolution Mechanism (Acidic / O<sub>2</sub>-Free Medium)</h3>
      <p>Occurs in <strong>acidic environments</strong> (industrial pickling tanks, acidic mine water) in the absence of dissolved oxygen. Usually, a <strong>large anodic area</strong> and a <strong>small cathodic area</strong> exist (e.g., an iron tank holding small noble metal impurities).</p>
      <div class="eq">
        <strong>At Anode (Oxidation):</strong> Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup><br>
        <strong>At Cathode (Acidic medium):</strong> 2H<sup>+</sup> + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>&uarr;<br>
        <strong>At Cathode (Neutral/Alkaline O<sub>2</sub>-free):</strong> 2H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup> + H<sub>2</sub>&uarr;<br>
        <strong>Overall Reaction:</strong> Fe + 2H<sup>+</sup> &rarr; Fe<sup>2+</sup> + H<sub>2</sub>&uarr;
      </div>
      <p>All metals placed <strong>above Hydrogen</strong> in the electrochemical series (Zn, Fe, Al, Mg) dissolve with H<sub>2</sub> gas liberation in acidic solutions.</p>

      <h3>3. Mechanism 2: Oxygen Absorption Mechanism — Rusting of Iron</h3>
      <p>Occurs in <strong>neutral aqueous electrolytes</strong> (tap water, seawater, humid air) containing <strong>dissolved oxygen</strong>. As shown in Fig. 2.2, an iron surface covered by an oxide film develops a tiny crack:</p>
      <ol>
        <li><strong>Small Anode at Crack:</strong> Iron exposed at the bottom of the narrow crack is oxygen-starved and acts as a <strong>small anode</strong>, dissolving rapidly as ferrous ions:
          <div class="eq"><strong>At Anode:</strong> Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup></div>
        </li>
        <li><strong>Large Cathode on Oxide Surface:</strong> Electrons flow through the iron metal to the surrounding large oxide-coated surface exposed to abundant dissolved oxygen, which acts as the <strong>cathode</strong>:
          <div class="eq"><strong>At Cathode:</strong> &frac12;O<sub>2</sub> + H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup></div>
        </li>
        <li><strong>Formation of Rust:</strong> The smaller, lighter <code>Fe<sup>2+</sup></code> ions diffuse outward faster than heavier <code>OH<sup>&minus;</sup></code> ions diffuse inward, meeting near the crack mouth to precipitate insoluble ferrous hydroxide, which oxidizes further into porous hydrated ferric oxide (<strong>yellow rust</strong>):
          <div class="eq">
            Fe<sup>2+</sup> + 2OH<sup>&minus;</sup> &rarr; Fe(OH)<sub>2</sub>&darr;<br>
            4Fe(OH)<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O &rarr; <strong>4Fe(OH)<sub>3</sub></strong> (or 2Fe<sub>2</sub>O<sub>3</sub>&middot;3H<sub>2</sub>O — Yellow Rust)<br>
            <em>(If O<sub>2</sub> supply is limited, black anhydrous magnetite Fe<sub>3</sub>O<sub>4</sub> forms)</em>
          </div>
        </li>
      </ol>
      <p><em>Key Danger:</em> Because corrosion occurs at the tiny anode while the large cathode receives vast O<sub>2</sub>, intense localized pitting occurs right inside the crack!</p>

      <h3>4. Differential Aeration Principle &amp; Factors Affecting Wet Corrosion</h3>
      <p>Whenever one region of a metal surface receives less oxygen than an adjacent region (underneath rust mounds, mud, sand, gaskets, or crevices), an <strong>oxygen concentration cell (differential aeration)</strong> develops: the <strong>poorly oxygenated region always becomes the Anode</strong> and corrodes rapidly, whereas the well-aerated region acts as the Cathode. Key factors accelerating wet corrosion include: (1) high humidity &amp; temperature, (2) acidic pH (&lt;5), (3) high concentration of dissolved O<sub>2</sub> or aggressive Cl<sup>&minus;</sup> ions, and (4) smaller anode-to-cathode surface area ratio.</p>

      <h3>5. Comparison: Dry vs. Wet Corrosion</h3>
      <table>
        <tr><th>Feature</th><th>Dry (Chemical) Corrosion</th><th>Wet (Electrochemical) Corrosion</th></tr>
        <tr><td><strong>Medium Required</strong></td><td>Dry gases or anhydrous liquids (no moisture)</td><td>Presence of moisture / conducting electrolyte</td></tr>
        <tr><td><strong>Mechanism</strong></td><td>Direct chemical attack via adsorption &amp; diffusion</td><td>Formation of separate anodic &amp; cathodic galvanic cells</td></tr>
        <tr><td><strong>Speed</strong></td><td>Slow process (faster only at high temperatures)</td><td>Rapid electrochemical process even at room temp</td></tr>
        <tr><td><strong>Corrosion Site</strong></td><td>Uniform across entire exposed surface</td><td>Localized at anode; rust may deposit elsewhere</td></tr>
        <tr><td><strong>Examples</strong></td><td>Tarnishing of Ag in H<sub>2</sub>S; high-temp scale on boilers</td><td>Rusting of iron pipes, underground tanks, bridges</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("A-O, C-R | Acid = H<sub>2</sub>, Neutral + O<sub>2</sub> = Rust"):</strong><br>
    <b>A</b>node = <b>O</b>xidation (Metal dissolves) | <b>C</b>athode = <b>R</b>eduction.<br>
    Acidic + No O<sub>2</sub> &rarr; <b>H<sub>2</sub> Evolution</b>.<br>
    Neutral + With O<sub>2</sub> &rarr; <b>O<sub>2</sub> Absorption</b> &rarr; Fe<sup>2+</sup> + OH<sup>&minus;</sup> &rarr; <b>Fe(OH)<sub>3</sub> Yellow Rust</b>!`
  },
  {
    id: 10,
    unit: 'Unit 2',
    code: 'U2-Q10',
    title: 'Corrosion Control by Proper Engineering Design',
    keywords: 'corrosion control proper design dissimilar metals galvanic gaskets sharp corners bends crevices butt weld lap joint drainage',
    cap: 'Fig. 2.3: Poor Design vs. Good Engineering Design Practices for Corrosion Prevention (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q10-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <pattern id="q10-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CORROSION CONTROL BY PROPER ENGINEERING DESIGN</text>
      <text x="195" y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#dc2626">&#10008; POOR DESIGN (Accelerates Corrosion)</text>
      <text x="565" y="42" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#166534">&#10004; GOOD DESIGN (Prevents Corrosion)</text>

      <!-- ROW 1: SHARP 90 CORNERS VS SMOOTH ROUNDED BENDS -->
      <rect x="20" y="52" width="350" height="106" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
      <polyline points="85,68 85,134 220,134" fill="none" stroke="#0f172a" stroke-width="3"/>
      <polyline points="118,68 118,104 220,104" fill="none" stroke="#0f172a" stroke-width="3"/>
      <!-- Trapped stagnant solids at corner -->
      <polygon points="87,132 108,132 87,112" fill="#dc2626" fill-opacity="0.45"/>
      <circle cx="96" cy="124" r="2.2" fill="#991b1b"/><circle cx="102" cy="128" r="2" fill="#991b1b"/>
      <text x="235" y="88" font-size="10.5" font-weight="700" fill="#991b1b">1. Sharp 90&deg; Pipe Elbow</text>
      <text x="235" y="104" font-size="9.5" fill="#0f172a">Traps solids &amp; causes</text>
      <text x="235" y="118" font-size="9.5" fill="#0f172a">turbulent erosion-corrosion</text>

      <rect x="390" y="52" width="350" height="106" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
      <path d="M 455 68 L 455 104 Q 455 134 485 134 L 580 134" fill="none" stroke="#0f172a" stroke-width="3"/>
      <path d="M 488 68 L 488 94 Q 488 104 498 104 L 580 104" fill="none" stroke="#0f172a" stroke-width="3"/>
      <path d="M 471 74 L 471 102 Q 471 119 492 119 L 555 119" fill="none" stroke="#16a34a" stroke-width="1.6" marker-end="url(#q10-arrow)"/>
      <text x="595" y="88" font-size="10.5" font-weight="700" fill="#166534">Smooth Rounded Bend</text>
      <text x="595" y="104" font-size="9.5" fill="#0f172a">Streamline fluid flow;</text>
      <text x="595" y="118" font-size="9.5" fill="#0f172a">zero stagnant deposits</text>

      <!-- ROW 2: RIVETED LAP JOINT VS FLUSH BUTT WELD -->
      <rect x="20" y="170" width="350" height="110" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
      <rect x="44" y="202" width="120" height="18" fill="url(#q10-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="104" y="220" width="120" height="18" fill="url(#q10-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="128" y="196" width="12" height="48" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Crevice moisture -->
      <line x1="104" y1="220" x2="128" y2="220" stroke="#dc2626" stroke-width="3"/>
      <text x="235" y="198" font-size="10.5" font-weight="700" fill="#991b1b">2. Riveted Lap Joint</text>
      <text x="235" y="214" font-size="9.5" fill="#0f172a">Creates hidden crevice</text>
      <text x="235" y="228" font-size="9.5" fill="#dc2626">trapping O₂-poor moisture</text>
      <text x="235" y="242" font-size="9.5" fill="#0f172a">(Differential aeration)</text>

      <rect x="390" y="170" width="350" height="110" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
      <rect x="424" y="212" width="76" height="20" fill="url(#q10-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="506" y="212" width="76" height="20" fill="url(#q10-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="500" y="211" width="6" height="22" fill="#16a34a" stroke="#0f172a" stroke-width="1.2"/>
      <text x="595" y="198" font-size="10.5" font-weight="700" fill="#166534">Flush Butt-Welded Joint</text>
      <text x="595" y="214" font-size="9.5" fill="#0f172a">Continuous flush seam;</text>
      <text x="595" y="228" font-size="9.5" fill="#166534">completely eliminates crevices</text>
      <text x="595" y="242" font-size="9.5" fill="#0f172a">&amp; prevents liquid trapping</text>

      <!-- ROW 3: FLAT BOTTOM TANK VS SLOPED SELF-DRAINING TANK + GASKET -->
      <rect x="20" y="292" width="350" height="114" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.4"/>
      <polyline points="62,312 62,386 192,386 192,312" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="176" y1="362" x2="215" y2="362" stroke="#0f172a" stroke-width="2"/>
      <rect x="64" y="366" width="126" height="18" fill="#fca5a5" fill-opacity="0.7"/>
      <text x="127" y="379" text-anchor="middle" font-size="9" font-weight="700" fill="#991b1b">Leftover Corrosive Pool</text>
      <text x="235" y="324" font-size="10.5" font-weight="700" fill="#991b1b">3. Flat-Bottom Tank</text>
      <text x="235" y="340" font-size="9.5" fill="#0f172a">Side tap leaves residual</text>
      <text x="235" y="354" font-size="9.5" fill="#0f172a">liquid pool causing severe</text>
      <text x="235" y="368" font-size="9.5" fill="#dc2626">bottom pitting + Cu-Fe bolts</text>

      <rect x="390" y="292" width="350" height="114" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1.4"/>
      <path d="M 432 312 L 432 358 Q 432 380 486 382 L 494 382 L 494 398 M 504 398 L 504 382 L 512 382 Q 562 380 562 358 L 562 312" fill="none" stroke="#0f172a" stroke-width="2.5"/>
      <polygon points="493,388 505,396 505,388 493,396" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <text x="595" y="318" font-size="10.5" font-weight="700" fill="#166534">Sloped Self-Draining Tank</text>
      <text x="595" y="334" font-size="9.5" fill="#0f172a">100% complete drainage;</text>
      <text x="595" y="352" font-size="9.5" font-weight="700" fill="#1e3a8a">+ Insulating Gasket Rule:</text>
      <text x="595" y="366" font-size="9.2" fill="#0f172a">Separate dissimilar metals</text>
      <text x="595" y="380" font-size="9.2" fill="#0f172a">&amp; keep Large Anode / Small Cathode</text>
    </svg>`,
    body: `
      <h3>1. Introduction: Why Design Prevents Corrosion at the Root</h3>
      <p>Nearly 30–40% of industrial corrosion failures can be prevented before fabrication simply through <strong>proper engineering design</strong>. Even corrosion-resistant alloys fail prematurely if poor mechanical geometry traps moisture, creates stagnant liquid pockets, concentrates mechanical stresses, or forces dissimilar metals into direct electrical contact. Good corrosion-oriented mechanical design ensures uniform fluid flow, easy inspection, complete drainage, and electrical isolation of galvanic couples throughout the equipment’s service lifetime.</p>

      <h3>2. Six Core Principles of Corrosion-Resistant Engineering Design</h3>
      <ol>
        <li><strong>Avoid Direct Contact of Dissimilar Metals:</strong> Never bolt, rivet, or weld two metals of widely different electrode potentials directly together (e.g., copper pipe connected to an iron valve). In moisture, this creates a powerful bimetallic galvanic cell where the more active metal (anode) corrodes rapidly.</li>
        <li><strong>Select Metals Close Together in the Galvanic Series:</strong> When two different metals must be used in the same structure, choose metals situated very close to each other in the galvanic series (e.g., brass with copper rather than aluminium with copper) so the driving EMF is negligible.</li>
        <li><strong>Insert Insulating Gaskets, Washers &amp; Bushings:</strong> Where dissimilar metal joints are unavoidable, completely break the metallic electrical path using non-conducting <strong>rubber, nylon, Bakelite, or PTFE gaskets, sleeves, and washers</strong>—preventing electron flow between anode and cathode.</li>
        <li><strong>Avoid Sharp 90&deg; Corners &amp; Bends (Use Smooth Rounded Curves):</strong> Sharp L-bends in pipelines or storage tanks create localized turbulence (impingement erosion-corrosion) on outer walls and stagnant dead pockets on inner corners where corrosive sediments accumulate. Always design <strong>smooth, large-radius bends</strong> for streamlined fluid flow.</li>
        <li><strong>Avoid Crevices — Prefer Butt-Welding Over Riveted/Bolted Lap Joints:</strong> Overlapping riveted or bolted lap joints leave narrow capillary crevices where stagnant electrolyte becomes oxygen-depleted relative to the exposed outer metal, triggering severe <strong>differential aeration crevice corrosion</strong>. Always use <strong>continuous flush butt-welding</strong> (ground smooth) to eliminate crevices completely.</li>
        <li><strong>Maintain Large Anode-to-Small Cathode Area Ratio &amp; Complete Drainage:</strong>
          <ul>
            <li><em>Area Ratio Rule:</em> If dissimilar metals are joined, ensure the <strong>anodic metal area is huge</strong> and the <strong>cathodic metal area is tiny</strong> (e.g., stainless steel bolts on large carbon steel plates—safe; never carbon steel bolts on large copper plates, which fail within weeks!).</li>
            <li><em>Complete Drainage &amp; Structural Orientation:</em> Never design flat-bottomed chemical tanks with side-wall drain nozzles that leave puddles of concentrated corrosive liquid when emptied. Design <strong>sloped or dished bottoms with center lowest-point drain valves</strong>. Structural L- and U-channels must face downward so rainwater drains automatically instead of collecting inside troughs.</li>
            <li><em>Stress-Relief Annealing &amp; Insulation Selection:</em> Cold bending, punching, or welding builds residual internal stresses that turn bent zones anodic relative to unstressed metal; heat-treating (annealing) relieves stress. Furthermore, use non-absorbent closed-cell thermal insulation (avoiding damp asbestos/glass wool that traps chloride moisture against pipes).</li>
          </ul>
        </li>
      </ol>

      <h3>3. Advantages of Design Control &amp; Summary Checklist</h3>
      <p>Designing out corrosion eliminates recurring chemical inhibitor costs, avoids toxic coating failures, prevents sudden structural leaks or boiler explosions, and extends equipment service life by 2–3&times; at negligible extra fabrication cost. In chemical plants, combining smooth welded piping, insulated bimetallic flanges, and self-draining conical vessels routinely cuts annual maintenance expenses by over half while keeping inspection access simple and reliable.</p>
      <table>
        <tr><th>Design Flaw</th><th>Corrosion Problem Caused</th><th>Corrective Engineering Solution</th></tr>
        <tr><td>Direct Cu–Fe contact</td><td>Bimetallic galvanic corrosion of Fe</td><td>Insert insulating nylon/PTFE gaskets &amp; washers</td></tr>
        <tr><td>Small anode bolt on large cathode plate</td><td>Rapid bolt failure &amp; structural collapse</td><td>Use noble bolts (SS) on active plates (Large Anode)</td></tr>
        <tr><td>Riveted / bolted lap joints</td><td>Differential aeration crevice corrosion</td><td>Use smooth continuous flush butt-welding</td></tr>
        <tr><td>Sharp 90&deg; pipe elbows</td><td>Erosion-corrosion &amp; sludge trapping</td><td>Use smooth large-radius bends</td></tr>
        <tr><td>Flat tank floor / upward U-channels</td><td>Pitting under stagnant liquid puddles</td><td>Use sloped/conical self-draining bottoms</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("No D-S-C!"):</strong><br>
    Avoid <b>D</b>issimilar metal contact (use insulating gaskets + Large Anode),<br>
    Avoid <b>S</b>harp 90&deg; corners (use smooth rounded bends + sloped drainage),<br>
    Avoid <b>C</b>revices (replace riveted lap joints with smooth <b>Butt Welds</b>!).`
  },
  {
    id: 11,
    unit: 'Unit 2',
    code: 'U2-Q11',
    title: 'Material Selection for Corrosion Control (Assignment Q24)',
    keywords: 'material selection corrosion control pure metals alloying passivation stainless steel chromium Cr2O3 galvanic series environment PVC PTFE FRP',
    cap: 'Fig. 2.4: (A) Galvanic Series Reactivity Ladder; (B) Self-Healing Cr₂O₃ Passivation Layer on Stainless Steel (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q11-up" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="q11-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <pattern id="q11-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">MATERIAL SELECTION &amp; PASSIVATION FOR CORROSION CONTROL</text>

      <!-- PANEL A: GALVANIC SERIES LADDER -->
      <rect x="24" y="38" width="330" height="368" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="189" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">(A) Galvanic Series Ladder (Seawater)</text>

      <!-- Vertical Reactivity Arrow -->
      <line x1="56" y1="210" x2="56" y2="82" stroke="#dc2626" stroke-width="2.2" marker-end="url(#q11-up)"/>
      <line x1="56" y1="220" x2="56" y2="348" stroke="#16a34a" stroke-width="2.2" marker-end="url(#q11-down)"/>
      <text x="38" y="145" text-anchor="middle" transform="rotate(-90 38 145)" font-size="9.8" font-weight="700" fill="#dc2626">ANODIC (Corrodes)</text>
      <text x="38" y="290" text-anchor="middle" transform="rotate(-90 38 290)" font-size="9.8" font-weight="700" fill="#166534">CATHODIC (Protected)</text>

      <!-- Ladder Bars -->
      <rect x="84" y="76" width="246" height="68" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
      <text x="207" y="94" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Active / Anodic End (Sacrificial)</text>
      <text x="207" y="112" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Mg &gt; Mg Alloys &gt; Zn &gt; Al &gt; Cd</text>
      <text x="207" y="129" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Mild Steel &gt; Cast Iron</text>

      <rect x="84" y="158" width="246" height="72" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.4"/>
      <text x="207" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Intermediate Engineering Alloys</text>
      <text x="207" y="196" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Pb–Sn Solder &gt; Brass &gt; Copper</text>
      <text x="207" y="214" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Bronze &gt; Cupronickel &gt; Nickel (Passive)</text>

      <rect x="84" y="244" width="246" height="86" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
      <text x="207" y="263" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Noble / Cathodic End (Corrosion Resistant)</text>
      <text x="207" y="282" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Inconel &gt; Stainless Steel (Passive Cr₂O₃)</text>
      <text x="207" y="300" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f172a">Silver &gt; Titanium &gt; Graphite &gt; Gold &gt; Pt</text>
      <text x="207" y="318" text-anchor="middle" font-size="9.2" fill="#166534">Rule: Pair metals close together in series!</text>

      <text x="189" y="362" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Higher Purity = Fewer Local Cells</text>
      <text x="189" y="378" text-anchor="middle" font-size="9.5" fill="#475569">99.99% pure Al/Zn resists acid far better</text>
      <text x="189" y="392" text-anchor="middle" font-size="9.5" fill="#475569">than impure commercial grades</text>

      <!-- PANEL B: STAINLESS STEEL PASSIVATION + ENVIRONMENT TABLE -->
      <rect x="372" y="38" width="364" height="368" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="554" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">(B) Passivation of Stainless Steel (Cr₂O₃)</text>

      <!-- Deflected Corrosive Attack Arrows -->
      <path d="M 435 84 L 465 130 L 495 92" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q11-up)"/>
      <path d="M 535 84 L 560 130 L 585 92" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q11-up)"/>
      <path d="M 625 84 L 650 130 L 675 92" fill="none" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q11-up)"/>
      <text x="554" y="79" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Corrosive Attack (O₂, H₂O, HNO₃) Deflected!</text>

      <!-- Thin Non-Porous Cr2O3 Passive Film -->
      <rect x="398" y="135" width="312" height="16" fill="#86efac" stroke="#166534" stroke-width="1.6"/>
      <text x="554" y="147" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Self-Healing Cr₂O₃ Passive Film (4Cr + 3O₂ &rarr; 2Cr₂O₃)</text>

      <!-- Stainless Steel Alloy Matrix -->
      <rect x="398" y="151" width="312" height="62" fill="url(#q11-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="442" y="168" width="224" height="28" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <text x="554" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Stainless Steel (Fe + &gt;12% Cr + Ni)</text>

      <!-- Environment-to-Material Quick Match Box -->
      <rect x="394" y="232" width="320" height="158" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="554" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Environment-to-Material Selection Matrix</text>
      <text x="406" y="274" font-size="10" font-weight="700" fill="#0f172a">&bull; Oxidising Acids (HNO₃):</text><text x="555" y="274" font-size="10" fill="#1d4ed8">Stainless Steel, Al, Ti</text>
      <text x="406" y="294" font-size="10" font-weight="700" fill="#0f172a">&bull; Reducing Acids (H₂SO₄/HCl):</text><text x="555" y="294" font-size="10" fill="#1d4ed8">Lead (Pb), Hastelloy, Monel</text>
      <text x="406" y="314" font-size="10" font-weight="700" fill="#0f172a">&bull; Caustic Alkalis (NaOH):</text><text x="555" y="314" font-size="10" fill="#1d4ed8">Nickel, Cast Iron (No Al/Zn!)</text>
      <text x="406" y="334" font-size="10" font-weight="700" fill="#0f172a">&bull; Seawater / Marine:</text><text x="555" y="334" font-size="10" fill="#1d4ed8">Titanium, Cupronickel</text>
      <text x="406" y="354" font-size="10" font-weight="700" fill="#0f172a">&bull; High-Temp Furnace Gases:</text><text x="555" y="354" font-size="10" fill="#1d4ed8">Inconel (Ni–Cr–Fe alloy)</text>
      <text x="406" y="376" font-size="10" font-weight="700" fill="#166534">&bull; Non-Metals / Linings:</text><text x="555" y="376" font-size="10" fill="#166534">PVC, PTFE (Teflon), FRP, Glass</text>
    </svg>`,
    body: `
      <h3>1. Introduction &amp; Importance of Material Selection</h3>
      <p><strong>Material selection</strong> is the most fundamental and cost-effective step in corrosion engineering. Choosing a material solely on initial purchase price often causes catastrophic plant failures, toxic leaks, product contamination, and costly unscheduled shutdowns. Engineers must carefully match a metal, alloy, or polymer to the exact chemical environment, operating temperature, flow velocity, and mechanical load over the equipment’s expected service life.</p>

      <h3>2. Use of Pure Metals</h3>
      <p>Impurities inside a commercial metal act as tiny local cathodes (heterogeneities) that accelerate galvanic micro-cell corrosion. Removing trace impurities dramatically reduces corrosion (for instance, 99.99% pure aluminium or zinc resists dilute acid attack many times better than impure commercial metal). <em>Limitation:</em> Ultra-pure metals are very expensive and mechanically soft (low tensile strength), restricting them to specialized coatings or electrical parts rather than heavy structural frames.</p>

      <h3>3. Alloying &amp; Passivation</h3>
      <p>Addition of suitable alloying elements improves both mechanical strength and corrosion resistance by forming a dense, inert, self-healing passive oxide film on the metal surface:</p>
      <ul>
        <li><strong>Stainless Steel (Fe + &gt;12% Cr + ~8% Ni):</strong> Chromium selectively oxidizes in air or oxidizing media to form an ultra-thin, invisible, non-porous barrier of chromic oxide (<code>Cr<sub>2</sub>O<sub>3</sub></code>) that stops oxygen and acid penetration:
          <div class="eq">4Cr + 3O<sub>2</sub> &rarr; 2Cr<sub>2</sub>O<sub>3</sub> (Self-healing passive barrier)</div>
        </li>
        <li><strong>High-Performance Alloys:</strong> <strong>Monel</strong> (Ni–Cu, resists HF &amp; seawater), <strong>Inconel</strong> (Ni–Cr–Fe, high-temperature oxidation resistance), <strong>Cupronickel</strong> (70% Cu + 30% Ni, marine condensers), and <strong>Titanium</strong> (forms ultra-stable TiO<sub>2</sub>).</li>
      </ul>

      <h3>4. Using the Galvanic Series</h3>
      <p>When designing multi-metal assemblies, engineers consult the <strong>Galvanic Series</strong> (practical ranking of metals and commercial alloys in flowing seawater, unlike the theoretical single-ion EMF series). Always avoid coupling metals placed far apart in the series; choose noble alloys where structural durability is critical and keep active metals easily replaceable (sacrificial). For example, stainless steel impellers can safely sit inside cast-iron pump casings (large anode), whereas carbon-steel bolts in bronze marine valves corrode rapidly.</p>

      <h3>5. Environment-to-Material Selection Matrix</h3>
      <table>
        <tr><th>Corrosive Environment</th><th>Recommended Materials</th><th>Materials Strictly Avoided</th></tr>
        <tr><td><strong>Oxidising Acids (HNO<sub>3</sub>)</strong></td><td>Stainless steel (304/316), Aluminium, Titanium</td><td>Plain carbon steel, Copper, Brass</td></tr>
        <tr><td><strong>Reducing Acids (dil. H<sub>2</sub>SO<sub>4</sub>, HCl)</strong></td><td>Lead (Pb forms insoluble PbSO<sub>4</sub>), Hastelloy, Monel</td><td>Stainless steel (Cl<sup>&minus;</sup> breaks passive film!), Carbon steel</td></tr>
        <tr><td><strong>Strong Alkalis (NaOH)</strong></td><td>Nickel, Nickel–Iron alloys, Cast iron</td><td>Aluminium, Zinc, Tin (amphoteric—dissolve rapidly!)</td></tr>
        <tr><td><strong>Seawater &amp; Marine Brine</strong></td><td>Titanium, Cupronickel (70/30), Admiralty brass</td><td>Mild steel without cathodic protection, Aluminium</td></tr>
        <tr><td><strong>High-Temp Oxidising Gases</strong></td><td>Inconel, Nichrome, Cr–Al heat-resistant steels</td><td>Molybdenum (volatile MoO<sub>3</sub>), plain carbon steel</td></tr>
      </table>

      <h3>6. Non-Metallic Materials &amp; Protective Linings</h3>
      <p>Where even expensive alloys corrode (e.g., mixed strong acids, wet chlorine, or brine pickling tanks), non-metallic corrosion-proof materials or steel-backed linings are selected: <strong>PVC &amp; CPVC</strong> (acid piping and fume ducts), <strong>PTFE / Teflon</strong> (universal chemical resistance up to 260 &deg;C for valve seats and gaskets), <strong>FRP (Fibre-Reinforced Plastic)</strong> lightweight chemical storage tanks, <strong>Borosilicate Glass</strong> linings inside pharmaceutical reactors, and <strong>Vulcanized Natural/Butyl Rubber</strong> linings inside HCl pickling vats and scrubbers.</p>

      <h3>7. Four Key Engineering Selection Factors</h3>
      <ol>
        <li><strong>Corrosion Resistance:</strong> Acceptable uniform corrosion penetration rate (mils/year or mm/year) and immunity to localized pitting, stress-corrosion cracking (e.g., avoiding standard 304 SS in hot chloride brines), and intergranular decay.</li>
        <li><strong>Mechanical Properties:</strong> Adequate tensile strength, yield strength, ductility, creep strength, and impact toughness at operating pressure and temperature.</li>
        <li><strong>Fabricability &amp; Weldability:</strong> Ease of casting, machining, bending, and welding without precipitating chromium carbides at weld zones (hence low-carbon 316L SS or Ti-stabilized 321 SS is preferred).</li>
        <li><strong>Economics (Life-Cycle Cost):</strong> Evaluating total lifecycle cost—balancing upfront capital cost against maintenance downtime, replacement labor, and safety risks (often Titanium outlasts cheap steel by 15&times; in seawater condensers).</li>
      </ol>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("P-A-G-E-N"):</strong><br>
    <b>P</b>ure metals (no local cells, weak) | <b>A</b>lloying (Cr &rarr; Cr<sub>2</sub>O<sub>3</sub> passivation)<br>
    <b>G</b>alvanic series (pair close neighbors) | <b>E</b>nvironment match (HNO<sub>3</sub>=SS, HCl=Hastelloy/Pb, NaOH=Ni)<br>
    <b>N</b>on-metals (PVC, PTFE/Teflon, FRP, Glass/Rubber).`
  },
  {
    id: 12,
    unit: 'Unit 2',
    code: 'U2-Q12',
    title: 'Hot Dipping: Galvanizing and Tinning (Process, Differences & Scratch Behavior)',
    keywords: 'hot dipping galvanizing tinning zinc tin pickling NH4Cl ZnCl2 palm oil annealing anodic cathodic food cans comparison',
    cap: 'Fig. 2.5: Continuous Industrial Hot-Dip Galvanizing Process & Anodic vs. Cathodic Scratch Protection (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q12-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q12-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CONTINUOUS HOT-DIP GALVANIZING PROCESS &amp; SCRATCH PROTECTION</text>

      <!-- Uncoiling Steel Sheet -->
      <circle cx="46" cy="112" r="22" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
      <circle cx="46" cy="112" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="46" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Steel Sheet</text>

      <!-- Station 1: Pickling Tank (Dil. H2SO4) -->
      <rect x="92" y="138" width="118" height="78" fill="#fef2f2" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 94 156 Q 114 152 134 156 T 174 156 T 208 156" fill="none" stroke="#dc2626" stroke-width="1.3"/>
      <text x="151" y="177" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">1. Pickling Bath</text>
      <text x="151" y="191" text-anchor="middle" font-size="9.2" fill="#0f172a">dil. H₂SO₄ (60–90 °C)</text>
      <text x="151" y="205" text-anchor="middle" font-size="9" fill="#475569">Removes Rust/Scale</text>

      <!-- Station 2: Washing & Drying Chamber -->
      <rect x="228" y="128" width="112" height="88" fill="#eff6ff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="284" y="174" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">2. Wash &amp; Dry</text>
      <text x="284" y="188" text-anchor="middle" font-size="9.2" fill="#0f172a">Water Rinse +</text>
      <text x="284" y="202" text-anchor="middle" font-size="9.2" fill="#0f172a">Hot Air Dryer</text>

      <!-- Station 3: Molten Zinc Furnace Bath -->
      <rect x="358" y="136" width="144" height="94" fill="url(#q12-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="366" y="140" width="128" height="78" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3"/>
      <!-- NH4Cl Flux Layer floating on molten Zn -->
      <rect x="366" y="140" width="46" height="12" fill="#fef08a" stroke="#ca8a04" stroke-width="1"/>
      <text x="389" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">NH₄Cl Flux</text>
      <text x="430" y="196" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">3. Molten Zn</text>
      <text x="430" y="210" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">(425–430 °C)</text>
      <!-- Furnace flames below -->
      <path d="M 385 248 Q 393 230 401 248 Q 409 230 417 248 Q 425 230 433 248 Q 441 230 449 248 Q 457 230 465 248" fill="none" stroke="#dc2626" stroke-width="1.6"/>
      <text x="430" y="262" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dc2626">Furnace Heat</text>

      <!-- Station 4: Pair of Hot Rollers -->
      <circle cx="536" cy="112" r="11" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <circle cx="558" cy="112" r="11" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <text x="547" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">4. Hot Rollers</text>
      <text x="547" y="139" text-anchor="middle" font-size="9" fill="#475569">Uniform Coat</text>

      <!-- Station 5: Annealing Chamber -->
      <rect x="588" y="114" width="108" height="72" rx="6" fill="#fefce8" stroke="#0f172a" stroke-width="1.8"/>
      <text x="642" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">5. Annealing</text>
      <text x="642" y="161" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">(~650 °C)</text>
      <text x="642" y="175" text-anchor="middle" font-size="9" fill="#475569">&amp; Slow Cool</text>

      <!-- Continuous Steel Sheet Path over Guide Rollers -->
      <polyline points="46,90 112,90 151,182 192,90 250,90 284,158 320,90 385,90 430,178 485,90 547,90 547,112 588,128 696,128 738,128" fill="none" stroke="#1e3a8a" stroke-width="2.2" marker-end="url(#q12-arrow)"/>
      <circle cx="112" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="151" cy="182" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="192" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="250" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="320" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="385" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="430" cy="178" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="485" cy="90" r="5" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <text x="722" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Galvanized</text>
      <text x="722" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Sheet</text>

      <!-- BOTTOM INSETS: SCRATCH BEHAVIOR COMPARISON -->
      <rect x="24" y="282" width="346" height="122" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
      <text x="197" y="302" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Galvanized Scratch: Anodic Zn Protects Fe</text>
      <rect x="64" y="338" width="260" height="30" fill="url(#q12-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="64" y="324" width="110" height="14" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>
      <rect x="214" y="324" width="110" height="14" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.2"/>
      <text x="194" y="333" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Scratch (Fe Safe)</text>
      <text x="119" y="334" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Zn (Anode)</text>
      <text x="269" y="334" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Zn (Anode)</text>
      <text x="197" y="390" text-anchor="middle" font-size="10" font-weight="600" fill="#166534">Zn sacrifices itself (Zn &rarr; Zn²⁺ + 2e⁻); Iron stays intact!</text>

      <rect x="390" y="282" width="346" height="122" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
      <text x="563" y="302" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Tinned Scratch: Cathodic Sn Speeds Fe Rust!</text>
      <rect x="430" y="338" width="260" height="30" fill="url(#q12-hatch)" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="430" y="324" width="110" height="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
      <rect x="580" y="324" width="110" height="14" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>
      <path d="M 544 338 L 554 362 L 566 362 L 576 338 Z" fill="#dc2626" fill-opacity="0.7"/>
      <text x="485" y="334" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Sn (Cathode)</text>
      <text x="635" y="334" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Sn (Cathode)</text>
      <text x="563" y="390" text-anchor="middle" font-size="10" font-weight="600" fill="#991b1b">Exposed Fe (small anode) pits intensely; Safe ONLY if intact!</text>
    </svg>`,
    body: `
      <h3>1. Principle of Hot Dipping</h3>
      <p><strong>Hot dipping</strong> is a metallic coating technique used to protect high-melting-point base metals (iron, steel, copper) by immersing them into a molten bath of a low-melting-point protective metal such as <strong>Zinc (m.p. 419 &deg;C)</strong> or <strong>Tin (m.p. 232 &deg;C)</strong>.</p>

      <h3>2. Galvanizing (Coating Iron/Steel with Zinc)</h3>
      <p><strong>Definition:</strong> The process of coating iron or steel sheets with a thin, adherent layer of <strong>zinc (anodic to iron)</strong> to prevent rusting.</p>
      <h4>Five-Step Industrial Process (Fig. 2.5):</h4>
      <ol>
        <li><strong>Pickling:</strong> Iron/steel sheets are first immersed in dilute <code>H<sub>2</sub>SO<sub>4</sub></code> (or HCl) at <strong>60–90 &deg;C for 15–20 minutes</strong> to strip away surface oxide scale, rust, and grease.</li>
        <li><strong>Washing &amp; Drying:</strong> Acid-cleaned sheets are thoroughly rinsed with water to remove residual acid and dried in a hot-air chamber.</li>
        <li><strong>Molten Zinc Dipping:</strong> Dried sheets pass into a bath of molten zinc maintained at <strong>425–430 &deg;C</strong>, whose surface is covered with <strong>ammonium chloride (NH<sub>4</sub>Cl) flux</strong> to dissolve remaining traces of oxide and prevent molten zinc oxidation.</li>
        <li><strong>Hot Roller Squeezing:</strong> Exiting sheets pass through a pair of heated rollers to wipe off excess molten zinc and produce a uniform coating thickness.</li>
        <li><strong>Annealing:</strong> Coated sheets are annealed at <strong>650 &deg;C</strong> and cooled slowly to relieve internal stress, prevent flaking during bending, and form a tightly bonded <code>Fe&ndash;Zn</code> intermetallic alloy interface beneath the outer pure zinc layer.</li>
      </ol>
      <p><strong>Why Galvanized Iron Survives Scratches (Sacrificial Anode):</strong> Zinc has a lower standard reduction potential (&minus;0.76 V) than iron (&minus;0.44 V). If the zinc coat gets scratched, zinc acts as a large anode and oxidizes preferentially while exposed iron remains cathodic and completely rust-free until all nearby zinc is consumed. In contrast, tin has a higher reduction potential (&minus;0.14 V) than iron—so a scratch on a tinned steel can makes the tiny exposed iron spot an intense small anode surrounded by a huge tin cathode, causing rapid localized rust pitting!</p>
      <p><strong>Galvanizing Applications:</strong> Roofing sheets, barbed wire, buckets, transmission towers, GI water pipes, streetlamp poles, bolts, and nails.<br>
      <strong>Why Unsafe for Food Cans:</strong> Food acids (citric, acetic, tartaric acids) react with zinc to form <strong>poisonous soluble zinc salts</strong> that cause severe food poisoning.</p>

      <h3>3. Tinning (Coating Iron/Steel with Tin)</h3>
      <p><strong>Definition:</strong> The process of coating cleaned steel/iron sheets with a thin, uniform, non-toxic layer of <strong>tin (cathodic to iron)</strong>.</p>
      <h4>Four-Step Industrial Process:</h4>
      <ol>
        <li><strong>Pickling:</strong> Base sheet is pickled in dilute <code>H<sub>2</sub>SO<sub>4</sub></code> for <strong>3–5 minutes</strong> to remove oxide scale and washed well.</li>
        <li><strong>Flux Bath:</strong> Sheet passes through a bath of <strong>zinc chloride (ZnCl<sub>2</sub>) flux</strong>, which helps molten tin wet the steel uniformly.</li>
        <li><strong>Molten Tin Bath:</strong> Sheet is dipped in molten tin kept at <strong>240–250 &deg;C</strong>.</li>
        <li><strong>Palm Oil Roller Finishing:</strong> Coated sheet passes through rollers immersed in a bath of <strong>palm oil</strong>, which prevents oxidation of the hot tin surface and produces a bright, uniform, pinhole-free coating.</li>
      </ol>
      <p><strong>Applications:</strong> Food and beverage cans, dairy equipment, cooking utensils (copper/brass), and electrical wire/PCB soldering.</p>

      <h3>4. Comparison: Galvanizing vs. Tinning</h3>
      <table>
        <tr><th>Parameter</th><th>Galvanizing</th><th>Tinning</th></tr>
        <tr><td><strong>Coating Metal &amp; M.P.</strong></td><td>Zinc (m.p. 419 &deg;C)</td><td>Tin (m.p. 232 &deg;C)</td></tr>
        <tr><td><strong>Electrochemical Nature</strong></td><td><strong>Anodic (Sacrificial)</strong> relative to Fe</td><td><strong>Cathodic (Noble)</strong> relative to Fe</td></tr>
        <tr><td><strong>Pickling Duration</strong></td><td>15–20 min in dil. H<sub>2</sub>SO<sub>4</sub> (60–90 &deg;C)</td><td>3–5 min in dil. H<sub>2</sub>SO<sub>4</sub></td></tr>
        <tr><td><strong>Flux &amp; Bath Temp</strong></td><td>NH<sub>4</sub>Cl flux | <strong>425–430 &deg;C</strong></td><td>ZnCl<sub>2</sub> flux | <strong>240–250 &deg;C</strong></td></tr>
        <tr><td><strong>Post-Dip Finishing</strong></td><td>Hot rollers + Annealing at 650 &deg;C</td><td>Rollers inside <strong>Palm Oil</strong> bath</td></tr>
        <tr><td><strong>Behavior When Scratched</strong></td><td><strong>Iron stays protected</strong> (Zn sacrifices itself)</td><td><strong>Iron rusts rapidly</strong> (intense pitting at small anode)</td></tr>
        <tr><td><strong>Food Container Safety</strong></td><td><strong>Unsafe</strong> (forms toxic Zn salts with food acids)</td><td><strong>Safe &amp; Non-toxic</strong> (ideal for food tins &amp; utensils)</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("G-Z-A-N vs. T-S-C-Z-P"):</strong><br>
    <b>G</b>alvanizing = <b>Z</b>n, <b>A</b>nodic (sacrificial), <b>N</b>H<sub>4</sub>Cl flux, 425 &deg;C + Annealing (No food!).<br>
    <b>T</b>inning = <b>S</b>n, <b>C</b>athodic (scratches rust fast!), <b>Z</b>nCl<sub>2</sub> flux, 240 &deg;C + <b>P</b>alm oil (Food safe!).`
  },
  {
    id: 13,
    unit: 'Unit 2',
    code: 'U2-Q13',
    title: 'Composite Materials: Constituents, Classification, Superior Properties & Uses',
    keywords: 'composite materials matrix phase reinforcement PMC MMC CMC particle fiber FRP GFRP CFRP aramid kevlar structural laminar sandwich',
    cap: 'Fig. 2.6: Microstructural Classification of Composite Materials (Particle, Fiber & Structural) (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 410" width="760" height="410" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q13-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q13-matrix" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="760" height="410" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CLASSIFICATION OF COMPOSITE MATERIALS BY REINFORCEMENT</text>

      <!-- PANEL 1: PARTICLE-REINFORCED -->
      <rect x="22" y="42" width="224" height="352" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="134" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. Particle-Reinforced</text>
      <!-- Large Particle Box -->
      <rect x="38" y="80" width="192" height="122" fill="url(#q13-matrix)" stroke="#334155" stroke-width="1.4"/>
      <polygon points="62,102 88,94 96,118 70,126" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="122,92 152,100 144,126 116,118" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="175,112 204,104 212,134 182,138" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="56,148 86,144 92,174 64,178" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <polygon points="122,146 154,142 162,172 130,178" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="195" cy="168" r="14" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <text x="134" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Large-Particle (Concrete, Cermets)</text>

      <!-- Dispersion-Strengthened Box -->
      <rect x="38" y="236" width="192" height="96" fill="#eff6ff" stroke="#334155" stroke-width="1.4"/>
      <circle cx="62" cy="258" r="3" fill="#0f172a"/><circle cx="94" cy="252" r="3" fill="#0f172a"/><circle cx="128" cy="264" r="3" fill="#0f172a"/>
      <circle cx="164" cy="254" r="3" fill="#0f172a"/><circle cx="202" cy="262" r="3" fill="#0f172a"/><circle cx="76" cy="292" r="3" fill="#0f172a"/>
      <circle cx="112" cy="306" r="3" fill="#0f172a"/><circle cx="148" cy="290" r="3" fill="#0f172a"/><circle cx="184" cy="306" r="3" fill="#0f172a"/>
      <circle cx="212" cy="294" r="3" fill="#0f172a"/>
      <text x="134" y="349" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Dispersion-Strengthened</text>
      <text x="134" y="366" text-anchor="middle" font-size="9.5" fill="#475569">Nano-oxides (ThO₂ in Ni/Al)</text>
      <text x="134" y="381" text-anchor="middle" font-size="9.5" fill="#475569">Blocks dislocation slip</text>

      <!-- PANEL 2: FIBER-REINFORCED (FRP) -->
      <rect x="268" y="42" width="224" height="352" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="380" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">2. Fiber-Reinforced (FRP)</text>
      <!-- Continuous Aligned Fibers -->
      <rect x="284" y="80" width="192" height="122" fill="#eff6ff" stroke="#334155" stroke-width="1.4"/>
      <line x1="286" y1="96" x2="474" y2="96" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="286" y1="116" x2="474" y2="116" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="286" y1="136" x2="474" y2="136" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="286" y1="156" x2="474" y2="156" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="286" y1="176" x2="474" y2="176" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="286" y1="192" x2="474" y2="192" stroke="#1e3a8a" stroke-width="3.2"/>
      <line x1="274" y1="141" x2="286" y2="141" stroke="#dc2626" stroke-width="2" marker-end="url(#q13-arrow)"/>
      <line x1="486" y1="141" x2="474" y2="141" stroke="#dc2626" stroke-width="2" marker-end="url(#q13-arrow)"/>
      <text x="380" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Continuous Aligned Fibers</text>

      <!-- Random Discontinuous Chopped Fibers -->
      <rect x="284" y="236" width="192" height="96" fill="#fefce8" stroke="#334155" stroke-width="1.4"/>
      <line x1="296" y1="252" x2="328" y2="270" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="342" y1="266" x2="375" y2="248" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="392" y1="250" x2="420" y2="280" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="436" y1="270" x2="466" y2="248" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="302" y1="302" x2="338" y2="292" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="354" y1="288" x2="380" y2="320" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="400" y1="316" x2="438" y2="298" stroke="#0f172a" stroke-width="2.4"/>
      <line x1="448" y1="306" x2="468" y2="324" stroke="#0f172a" stroke-width="2.4"/>
      <text x="380" y="349" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Random Short Chopped Fibers</text>
      <text x="380" y="366" text-anchor="middle" font-size="9.5" fill="#475569">GFRP (Glass), CFRP (Carbon),</text>
      <text x="380" y="381" text-anchor="middle" font-size="9.5" fill="#475569">Aramid (Kevlar) in Epoxy</text>

      <!-- PANEL 3: STRUCTURAL COMPOSITES -->
      <rect x="514" y="42" width="224" height="352" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="626" y="64" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">3. Structural Composites</text>
      <!-- Laminar Stack -->
      <rect x="536" y="88" width="180" height="22" fill="#dbeafe" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="536" y="110" width="180" height="22" fill="#eff6ff" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="536" y="132" width="180" height="22" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="536" y="154" width="180" height="22" fill="#93c5fd" stroke="#0f172a" stroke-width="1.3"/>
      <text x="626" y="103" text-anchor="middle" font-size="9.5" font-weight="700">0&deg; Fiber Ply</text>
      <text x="626" y="125" text-anchor="middle" font-size="9.5" font-weight="700">90&deg; Fiber Ply</text>
      <text x="626" y="147" text-anchor="middle" font-size="9.5" font-weight="700">+45&deg; Fiber Ply</text>
      <text x="626" y="169" text-anchor="middle" font-size="9.5" font-weight="700">&minus;45&deg; Fiber Ply</text>
      <text x="626" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Laminar Multi-Ply Stack</text>

      <!-- Sandwich Panel -->
      <rect x="536" y="236" width="180" height="14" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="536" y="250" width="180" height="62" fill="#fefce8" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="566" y1="250" x2="566" y2="312" stroke="#ca8a04" stroke-width="1.5"/>
      <line x1="596" y1="250" x2="596" y2="312" stroke="#ca8a04" stroke-width="1.5"/>
      <line x1="626" y1="250" x2="626" y2="312" stroke="#ca8a04" stroke-width="1.5"/>
      <line x1="656" y1="250" x2="656" y2="312" stroke="#ca8a04" stroke-width="1.5"/>
      <line x1="686" y1="250" x2="686" y2="312" stroke="#ca8a04" stroke-width="1.5"/>
      <rect x="536" y="312" width="180" height="14" fill="#334155" stroke="#0f172a" stroke-width="1.3"/>
      <text x="626" y="285" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">Honeycomb Core</text>
      <text x="626" y="349" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Sandwich Panel</text>
      <text x="626" y="366" text-anchor="middle" font-size="9.5" fill="#475569">High Bending Stiffness</text>
      <text x="626" y="381" text-anchor="middle" font-size="9.5" fill="#475569">at Ultra-Low Weight</text>
    </svg>`,
    body: `
      <h3>1. Formal Definition</h3>
      <p>A <strong>Composite Material</strong> is a macroscopic engineered combination of two or more chemically distinct constituent materials having a sharp, well-bonded interface between them, tailored to achieve superior mechanical, thermal, or chemical properties (such as ultra-high strength-to-weight ratio and fatigue resistance) that none of the individual constituents can achieve alone. Crucially, the constituents do not dissolve or merge completely into a single alloy—they remain distinct phases working synergistically.</p>

      <h3>2. Two Constituent Phases &amp; Their Functions</h3>
      <ul>
        <li><strong>1. Matrix Phase (Continuous Phase):</strong> Surrounds, binds, and holds the dispersed reinforcement in position. It distributes external mechanical loads evenly onto the reinforcement fibers, protects fragile fibers from abrasion, moisture, and chemical attack, and determines thermal/electrical behavior. <em>Examples:</em> Polymers (Epoxy, Polyester), Metals (Al, Ti), Ceramics (SiC, Al<sub>2</sub>O<sub>3</sub>).</li>
        <li><strong>2. Reinforcement / Dispersed Phase (Discontinuous Phase):</strong> Embedded inside the matrix to carry the primary tensile, compressive, or impact load, boosting stiffness, strength, and creep resistance. <em>Examples:</em> Carbon fibers, Glass fibers, Aramid (Kevlar), SiC particles, or whiskers.</li>
      </ul>

      <h3>3. Classification of Composites</h3>
      <h4>A. Classification Based on Matrix Material</h4>
      <table>
        <tr><th>Type</th><th>Matrix &amp; Typical Reinforcement</th><th>Key Advantages &amp; Uses</th></tr>
        <tr><td><strong>PMC</strong> (Polymer Matrix)</td><td>Epoxy/Polyester + Glass, Carbon, or Kevlar fibers (<strong>FRP</strong>)</td><td>Lightweight, corrosion-proof, easy molding; aircraft bodies, boat hulls, wind blades</td></tr>
        <tr><td><strong>MMC</strong> (Metal Matrix)</td><td>Aluminium, Magnesium, or Titanium + SiC/Al<sub>2</sub>O<sub>3</sub> particles/fibers</td><td>High temperature strength, wear resistance; jet engine blades, piston crowns, brake rotors</td></tr>
        <tr><td><strong>CMC</strong> (Ceramic Matrix)</td><td>SiC, Al<sub>2</sub>O<sub>3</sub>, or ZrO<sub>2</sub> + Carbon/SiC whiskers</td><td>Extreme heat resistance (&gt;1200 &deg;C), high fracture toughness; rocket nozzles, heat shields</td></tr>
      </table>

      <h4>B. Classification Based on Reinforcement Form (Fig. 2.6)</h4>
      <ol>
        <li><strong>Particle-Reinforced Composites:</strong> Contain equiaxed particles. Divided into <em>Large-Particle</em> (e.g., Portland Concrete = gravel + cement; Cermets = WC + Co cutting tools) and <em>Dispersion-Strengthened</em> (nano-dispersed ThO<sub>2</sub> in Ni blocking crystal slip).</li>
        <li><strong>Fiber-Reinforced Composites (FRP):</strong> Most structurally important class, governed by fiber orientation and critical aspect ratio (<code>L/d</code>):
          <ul>
            <li><em>GFRP (Glass Fiber — E-Glass &amp; S-Glass):</em> High tensile strength, electrical insulation, and low cost (pipes, chemical tanks, car panels).</li>
            <li><em>CFRP (Carbon Fiber — PAN/Pitch-derived):</em> Exceptional stiffness-to-weight ratio and zero thermal expansion (Boeing 787 wings, Formula-1 chassis).</li>
            <li><em>Aramid (Kevlar-49):</em> Extreme impact toughness and energy absorption (bulletproof vests, aerospace).</li>
            <li>Arrangements: <em>Continuous aligned</em> (maximum unidirectional strength along load axis), <em>Discontinuous aligned</em>, or <em>Randomly oriented chopped fibers</em> (isotropic properties for complex moldings).</li>
          </ul>
        </li>
        <li><strong>Structural Composites:</strong> Multi-layer engineered architectures—<strong>Laminar Composites</strong> and <strong>Sandwich Panels</strong>.</li>
      </ol>

      <h3>4. Key Superior Properties &amp; Limitations of Composites</h3>
      <ul>
        <li><strong>High Strength-to-Weight &amp; Stiffness-to-Weight Ratios:</strong> CFRP can be 5&times; stronger than steel at one-fifth its weight, drastically slashing aircraft fuel burn.</li>
        <li><strong>Superior Fatigue, Creep &amp; Impact Resistance:</strong> Fibers arrest crack propagation across the compliant matrix and absorb shock energy.</li>
        <li><strong>Corrosion &amp; Chemical Immunity:</strong> PMCs do not rust in marine, acidic, or humid environments, lowering maintenance costs.</li>
        <li><strong>Design Flexibility (Tailored Anisotropy):</strong> Fiber directions can be aligned strictly along primary stress trajectories.</li>
        <li><strong>Limitations:</strong> Higher raw material &amp; molding cost compared to mild steel, anisotropic weakness perpendicular to fibers if poorly laid, difficult recycling of thermoset epoxy matrices, and sensitivity to impact delamination.</li>
      </ul>

      <h3>5. Engineering &amp; Industrial Applications</h3>
      <ul>
        <li><strong>Aerospace &amp; Defense:</strong> Aircraft fuselages (Boeing 787 / Airbus A350 are &gt;50% composites), helicopter rotor blades, satellite solar panels, rocket nose cones, and stealth structures.</li>
        <li><strong>Automobile &amp; Transport:</strong> Leaf springs, bumpers, drive shafts, carbon brake discs (C/C), and lightweight EV battery enclosures.</li>
        <li><strong>Marine &amp; Offshore:</strong> Corrosion-free boat hulls, minesweeper hulls, sonar domes, and offshore oil rig risers.</li>
        <li><strong>Civil, Energy &amp; Infrastructure:</strong> Fiber-reinforced concrete bridges, corrosion-proof chemical storage tanks, and 80-meter wind turbine blades.</li>
        <li><strong>Sports &amp; Biomedical:</strong> Carbon tennis rackets, racing bicycles, golf shafts, lightweight prosthetic limbs, and dental resin fillings.</li>
      </ul>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Matrix = P-M-C | Reinforcement = P-F-S | Uses = A-A-M-S"):</strong><br>
    <b>Matrix:</b> <b>P</b>MC (FRP), <b>M</b>MC (Al+SiC), <b>C</b>MC (Turbines/Rockets).<br>
    <b>Reinforcement:</b> <b>P</b>article (Concrete/Cermets), <b>F</b>iber (GFRP/CFRP/Kevlar), <b>S</b>tructural (Laminar + Sandwich).<br>
    <b>Uses:</b> <b>A</b>erospace, <b>A</b>uto, <b>M</b>arine, <b>S</b>ports/Medical.`
  },
  {
    id: 14,
    unit: 'Unit 2',
    code: 'U2-Q14',
    title: 'Structural Composite Materials: Laminar & Sandwich Composites (Assignment Q25)',
    keywords: 'structural composites laminar sandwich plywood bulletproof glass alclad honeycomb core face sheets bending stiffness',
    cap: 'Fig. 2.7: (A) Multi-Angle Exploded Laminar Composite; (B) Honeycomb Sandwich Panel Under Bending Load (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q14-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q14-deg0" width="10" height="6" patternUnits="userSpaceOnUse">
          <line x1="0" y1="3" x2="10" y2="3" stroke="#1e3a8a" stroke-width="1.3"/>
        </pattern>
        <pattern id="q14-deg90" width="6" height="10" patternUnits="userSpaceOnUse">
          <line x1="3" y1="0" x2="3" y2="10" stroke="#166534" stroke-width="1.3"/>
        </pattern>
        <pattern id="q14-deg45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#991b1b" stroke-width="1.3"/>
        </pattern>
        <pattern id="q14-degm45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#713f12" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">STRUCTURAL COMPOSITES: LAMINAR PLIES &amp; HONEYCOMB SANDWICH PANEL</text>

      <!-- PANEL A: EXPLODED LAMINAR COMPOSITE -->
      <rect x="22" y="38" width="340" height="368" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="192" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">(A) Exploded Laminar Composite Stack</text>

      <!-- Vertical alignment dashed lines -->
      <line x1="72" y1="115" x2="72" y2="335" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="252" y1="115" x2="252" y2="335" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>

      <!-- Ply 1 (0 deg) -->
      <polygon points="72,115 212,82 252,115 112,148" fill="url(#q14-deg0)" stroke="#1e3a8a" stroke-width="1.8"/>
      <text x="275" y="114" font-size="10.5" font-weight="700" fill="#1e3a8a">Ply 1 (0&deg;)</text>

      <!-- Ply 2 (90 deg) -->
      <polygon points="72,175 212,142 252,175 112,208" fill="url(#q14-deg90)" stroke="#166534" stroke-width="1.8"/>
      <text x="275" y="174" font-size="10.5" font-weight="700" fill="#166534">Ply 2 (90&deg;)</text>

      <!-- Ply 3 (+45 deg) -->
      <polygon points="72,235 212,202 252,235 112,268" fill="url(#q14-deg45)" stroke="#991b1b" stroke-width="1.8"/>
      <text x="275" y="234" font-size="10.5" font-weight="700" fill="#991b1b">Ply 3 (+45&deg;)</text>

      <!-- Ply 4 (-45 deg) -->
      <polygon points="72,295 212,262 252,295 112,328" fill="url(#q14-degm45)" stroke="#713f12" stroke-width="1.8"/>
      <text x="275" y="294" font-size="10.5" font-weight="700" fill="#713f12">Ply 4 (&minus;45&deg;)</text>

      <rect x="42" y="348" width="300" height="44" rx="5" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>
      <text x="192" y="366" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Quasi-Isotropic Multi-Directional Strength</text>
      <text x="192" y="382" text-anchor="middle" font-size="9.5" fill="#475569">Examples: Plywood, Bulletproof Glass, Alclad, CFRP</text>

      <!-- PANEL B: SANDWICH PANEL COMPOSITE -->
      <rect x="380" y="38" width="358" height="368" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="559" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">(B) Sandwich Panel Under Bending Load</text>

      <!-- Applied Bending Load Arrow -->
      <line x1="559" y1="74" x2="559" y2="128" stroke="#dc2626" stroke-width="3" marker-end="url(#q14-arrow)"/>
      <text x="559" y="70" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Applied Bending Load (F)</text>

      <!-- Top Face Sheet (Stiff Skin - Compression) -->
      <rect x="415" y="136" width="288" height="20" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
      <text x="559" y="150" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Top Face Sheet (Compression Load)</text>

      <!-- Adhesive Layer Top -->
      <rect x="415" y="156" width="288" height="7" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>

      <!-- Hexagonal Honeycomb Core -->
      <rect x="415" y="163" width="288" height="106" fill="#fefce8" stroke="#0f172a" stroke-width="1.4"/>
      <g stroke="#ca8a04" stroke-width="1.5" fill="none">
        <polygon points="435,172 455,172 465,190 455,208 435,208 425,190"/>
        <polygon points="475,172 495,172 505,190 495,208 475,208 465,190"/>
        <polygon points="515,172 535,172 545,190 535,208 515,208 505,190"/>
        <polygon points="555,172 575,172 585,190 575,208 555,208 545,190"/>
        <polygon points="595,172 615,172 625,190 615,208 595,208 585,190"/>
        <polygon points="635,172 655,172 665,190 655,208 635,208 625,190"/>
        <polygon points="675,172 695,172 701,190 695,208 675,208 665,190"/>

        <polygon points="455,208 475,208 485,226 475,244 455,244 445,226"/>
        <polygon points="495,208 515,208 525,226 515,244 495,244 485,226"/>
        <polygon points="535,208 555,208 565,226 555,244 535,244 525,226"/>
        <polygon points="575,208 595,208 605,226 595,244 575,244 565,226"/>
        <polygon points="615,208 635,208 645,226 635,244 615,244 605,226"/>
        <polygon points="655,208 675,208 685,226 675,244 655,244 645,226"/>
      </g>
      <rect x="470" y="204" width="178" height="24" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#ca8a04" stroke-width="1"/>
      <text x="559" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Honeycomb Core (Takes Shear)</text>

      <!-- Adhesive Layer Bottom -->
      <rect x="415" y="269" width="288" height="7" fill="#fde047" stroke="#ca8a04" stroke-width="1"/>

      <!-- Bottom Face Sheet (Tension) -->
      <rect x="415" y="276" width="288" height="20" fill="#334155" stroke="#0f172a" stroke-width="1.6"/>
      <text x="559" y="290" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Bottom Face Sheet (Tension Load)</text>

      <!-- Tension Arrows & Bending Stiffness Formula -->
      <line x1="485" y1="308" x2="425" y2="308" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q14-arrow)"/>
      <line x1="633" y1="308" x2="693" y2="308" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q14-arrow)"/>
      <text x="559" y="312" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Tension Stretch</text>

      <rect x="404" y="330" width="310" height="62" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="559" y="348" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">I &prop; t&sup3; Bending Stiffness Principle:</text>
      <text x="559" y="365" text-anchor="middle" font-size="9.8" fill="#0f172a">Thick lightweight core separates thin stiff skins,</text>
      <text x="559" y="381" text-anchor="middle" font-size="9.8" fill="#0f172a">boosting stiffness &gt;30&times; with negligible added weight!</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Structural Design Principle</h3>
      <p><strong>Structural Composites</strong> are engineered multi-layer composite assemblies whose exceptional performance depends not only on the properties of their individual constituent phases, but primarily on the <strong>geometrical arrangement, ply stacking sequence, and spatial orientation</strong> of multiple layers or structural elements. Because structural loads in aerospace wings, bridge decks, and armor act across multiple directions and bending axes simultaneously, simple single-ply materials fail prematurely; structural composites solve this via two major architectures: <strong>Laminar Composites</strong> and <strong>Sandwich Panel Composites</strong>.</p>

      <h3>2. Type 1: Laminar Composites</h3>
      <p><strong>Definition:</strong> Formed by stacking and permanently bonding two or more 2D sheets or fiber-reinforced plies (laminae) having preferred high-strength directions, arranged at alternating angles such as <strong>0&deg;, 90&deg;, +45&deg;, and &minus;45&deg;</strong> (Fig. 2.7A).</p>
      <ul>
        <li><strong>Why Multi-Angle Orientation Matters:</strong> A single unidirectional fiber sheet is super strong along 0&deg; but weak transversely at 90&deg;. Alternating ply orientations (<code>[0&deg;/90&deg;/+45&deg;/&minus;45&deg;]<sub>s</sub></code>) provides <strong>quasi-isotropic multi-directional strength</strong> and completely eliminates warping or thermal twisting.</li>
        <li><strong>Real-World Examples:</strong>
          <ul>
            <li><strong>Plywood:</strong> Odd number of wood veneers bonded with grains at 90&deg; to each other.</li>
            <li><strong>Multi-ply CFRP / GFRP:</strong> Aircraft wing skins, wind turbine blades, Formula-1 monocoques.</li>
            <li><strong>Bulletproof / Safety Laminated Glass:</strong> Alternating glass sheets + tough PVB/polycarbonate interlayers that catch glass splinters and absorb projectile energy.</li>
            <li><strong>Clad Metals (Alclad):</strong> High-strength Al-Cu alloy core sandwiched between corrosion-resistant pure Al skins.</li>
          </ul>
        </li>
      </ul>

      <h3>3. Type 2: Sandwich Panel Composites</h3>
      <p><strong>Definition:</strong> A lightweight structural panel designed like an I-beam, consisting of three bonded layers (Fig. 2.7B):</p>
      <ol>
        <li><strong>Two Thin, Stiff Face Sheets (Skins):</strong> Made of strong materials (Aluminium alloy, Titanium, or CFRP). Under bending, the top face sheet takes compressive stress while the bottom face sheet takes tensile stress.</li>
        <li><strong>One Thick, Lightweight Core:</strong> Made of low-density open or cellular materials such as <strong>Aluminium/Nomex Honeycomb</strong>, rigid Polyurethane (PU) foam, or Balsa wood. The core carries transverse <strong>shear loads</strong>, prevents skin buckling, and provides superb <strong>thermal and acoustic insulation</strong>.</li>
        <li><strong>Structural Epoxy Adhesive Layer:</strong> Permanently bonds face sheets to the core so both work together as one rigid beam.</li>
      </ol>
      <p><strong>The $t^3$ Bending Stiffness Principle:</strong> Acting just like an engineering I-beam, flexural rigidity scales with the cube of panel thickness (<code>D &prop; t<sup>3</sup></code>). Separating two thin skins with a thick, nearly weightless honeycomb core (made of <strong>Aluminium foil honeycomb</strong>, flame-retardant <strong>Nomex aramid paper</strong>, or closed-cell Polyurethane foam) boosts bending stiffness over <strong>30 times</strong> while increasing total weight by less than 10%. Skins resist in-plane tension/compression and face-wrinkling, while the core resists transverse shear and crushing.</p>

      <h3>4. Comparison: Laminar vs. Sandwich Composites</h3>
      <table>
        <tr><th>Parameter</th><th>Laminar Composites</th><th>Sandwich Panel Composites</th></tr>
        <tr><td><strong>Construction</strong></td><td>Stacked thin plies bonded at 0&deg;, 90&deg;, &plusmn;45&deg; (autoclave cured prepregs)</td><td>2 thin dense face sheets + 1 thick cellular honeycomb/foam core</td></tr>
        <tr><td><strong>Primary Function</strong></td><td>Multi-directional in-plane tensile, shear &amp; impact strength</td><td>Maximum flexural/bending stiffness at minimal weight (I-beam effect)</td></tr>
        <tr><td><strong>Density &amp; Insulation</strong></td><td>Dense, solid laminate; moderate thermal insulation</td><td>Ultra-low overall density; superb thermal &amp; acoustic insulation</td></tr>
        <tr><td><strong>Common Examples</strong></td><td>Plywood, Bulletproof glass, Alclad, Multi-ply CFRP</td><td>Aircraft floors/wings, satellite panels, refrigerated truck walls</td></tr>
      </table>

      <h3>5. Advantages, Limitations &amp; Applications</h3>
      <p><strong>Advantages:</strong> Extraordinary stiffness-to-weight and strength-to-weight ratios, complete corrosion immunity, directional strength tailoring, superior vibration damping, and acoustic/thermal insulation.<br>
      <strong>Limitations:</strong> High tooling and autoclave fabrication cost, susceptibility to <strong>delamination</strong> (ply separation from low-velocity hail/tool-drop impact or moisture ingress), galvanic corrosion if CFRP directly contacts bare aluminium without an insulating fiberglass barrier ply, and hidden internal core crushing that requires ultrasonic or X-ray non-destructive testing (NDT) to inspect.<br>
      <strong>Engineering Applications:</strong> Commercial aircraft wing skins, rudders, spoilers, cabin flooring, rocket payload fairings, satellite antenna reflectors, high-speed bullet-train roofs, racing boat hulls, wind-turbine spars, bulletproof bank security counters, and insulated architectural curtain walls.</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Structural = L + S"):</strong><br>
    <b>Laminar</b> = Plies stacked at <b>0&deg;, 90&deg;, &plusmn;45&deg;</b> (Plywood, Bulletproof glass, Alclad) &rarr; stops warping!<br>
    <b>Sandwich</b> = 2 Hard <b>Face Sheets</b> (tension/compression) + 1 Thick <b>Honeycomb Core</b> (shear + <b>t&sup3; stiffness</b>) &rarr; Aircraft wings/floors!`
  },
  {
    id: 15,
    unit: 'Unit 2',
    code: 'U2-Q15',
    title: 'Refractories: Classification, Key Properties (PCE, RUL, Spalling) & Causes of Failure',
    keywords: 'refractories acidic basic neutral silica fireclay magnesite dolomite graphite carborundum PCE seger cone RUL thermal spalling porosity',
    cap: 'Fig. 2.8: Pyrometric Cone Equivalent (PCE / Seger Cone) Test for Determining Refractoriness (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 410" width="760" height="410" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q15-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q15-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="410" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">SEGER CONE (PYROMETRIC CONE EQUIVALENT / PCE) TEST</text>

      <!-- LEFT CHAMBER: BEFORE HEATING -->
      <rect x="30" y="46" width="320" height="258" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="190" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">BEFORE HEATING (Room Temp)</text>

      <!-- Refractory Base Plaque -->
      <rect x="64" y="248" width="252" height="28" fill="url(#q15-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <text x="190" y="292" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Refractory Base Plaque</text>

      <!-- Three upright Pyramidal Cones -->
      <polygon points="98,248 118,125 138,248" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <text x="118" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Low Cone</text>

      <polygon points="170,248 190,120 210,248" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="190" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">TEST CONE</text>

      <polygon points="242,248 262,125 282,248" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <text x="262" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">High Cone</text>

      <!-- Heating Arrow between chambers -->
      <line x1="354" y1="175" x2="404" y2="175" stroke="#dc2626" stroke-width="2.5" marker-end="url(#q15-arrow)"/>
      <text x="379" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Heat</text>
      <text x="379" y="196" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">10 &deg;C/min</text>

      <!-- RIGHT CHAMBER: AFTER HEATING IN ELECTRIC FURNACE -->
      <rect x="410" y="46" width="320" height="258" rx="8" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
      <text x="570" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#991b1b">AFTER HEATING (At PCE Temp)</text>

      <!-- Thermocouple / Optical Pyrometer Probe -->
      <rect x="660" y="76" width="8" height="75" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
      <circle cx="664" cy="153" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="1.2"/>
      <text x="664" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Pyrometer</text>

      <!-- Refractory Base Plaque Right -->
      <rect x="444" y="248" width="252" height="28" fill="url(#q15-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <text x="570" y="292" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Refractory Base Plaque</text>

      <!-- Low Cone: Completely Melted / Collapsed -->
      <path d="M 465 248 Q 488 228 518 248 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.5"/>
      <text x="490" y="220" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Collapsed</text>

      <!-- Test Cone: Bent gracefully so tip JUST TOUCHES base plate -->
      <path d="M 548 248 Q 558 178 588 184 Q 608 190 612 248 L 598 248 Q 594 212 580 206 Q 570 206 566 248 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1.8"/>
      <circle cx="606" cy="246" r="5" fill="#dc2626"/>
      <text x="580" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1d4ed8">Test Cone Tip</text>
      <text x="580" y="180" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Touches Base = PCE!</text>

      <!-- High Cone: Still Upright -->
      <polygon points="642,248 662,190 682,248" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.6"/>
      <text x="662" y="218" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Upright</text>

      <!-- Bottom Key Property Strip -->
      <rect x="30" y="318" width="700" height="78" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="380" y="339" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">SUMMARY OF 5 ESSENTIAL REFRACTORY PROPERTIES</text>
      <text x="48" y="360" font-size="10.2" fill="#0f172a"><b>1. Refractoriness (PCE):</b> Softening temp (&gt;1500 &deg;C)</text>
      <text x="395" y="360" font-size="10.2" fill="#0f172a"><b>2. RUL:</b> Collapse temp under 1.75 or 3.5 kg/cm&sup2; load</text>
      <text x="48" y="381" font-size="10.2" fill="#0f172a"><b>3. Thermal Spalling:</b> Resistance to rapid heating/cooling cracks</text>
      <text x="395" y="381" font-size="10.2" fill="#0f172a"><b>4. Porosity &amp; 5. Dimensional Stability</b> under slag/heat</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Industrial Importance of Refractories</h3>
      <p><strong>Refractories</strong> are non-metallic, inorganic structural materials capable of withstanding extremely high temperatures (typically <strong>&gt; 1500 &deg;C</strong>) without softening, melting, spalling, deforming, or reacting chemically with corrosive molten metals, liquid slags, and hot furnace flue gases under heavy structural loads. They form the essential inner thermal linings of industrial furnaces, kilns, converters, incinerators, and rocket propulsion nozzles.</p>

      <h3>2. Chemical Classification of Refractories</h3>
      <table>
        <tr><th>Class</th><th>Chemical Nature &amp; Raw Materials</th><th>Key Examples</th><th>Slag Resistance Rule</th></tr>
        <tr><td><strong>Acidic Refractories</strong></td><td>Rich in silica (SiO<sub>2</sub>) or alumino-silicates</td><td>Quartz, Silica bricks, Fireclay, High Alumina</td><td>Resists <strong>acidic slags</strong>; attacked rapidly by basic slags (CaO, MgO)</td></tr>
        <tr><td><strong>Basic Refractories</strong></td><td>Rich in basic metallic oxides (MgO, CaO)</td><td>Magnesite (MgCO<sub>3</sub>), Dolomite (CaCO<sub>3</sub>&middot;MgCO<sub>3</sub>)</td><td>Resists <strong>basic slags</strong>; corroded by acidic silica slags</td></tr>
        <tr><td><strong>Neutral Refractories</strong></td><td>Chemically inert toward both acids &amp; bases</td><td>Graphite (C), Carborundum (SiC), Chromite (FeO&middot;Cr<sub>2</sub>O<sub>3</sub>)</td><td>Resists <strong>both acidic and basic slags</strong></td></tr>
      </table>

      <h3>3. Five Key Properties of Refractories</h3>
      <ol>
        <li><strong>Refractoriness &amp; Pyrometric Cone Equivalent (PCE / Seger Cone Test):</strong> Ability to resist softening under heat alone. Measured using standard numbered pyramidal <strong>Seger Cones</strong> mounted alongside a test cone of identical shape on a refractory plaque and heated at <strong>10 &deg;C/min</strong> (Fig. 2.8). The temperature at which the test cone softens and bends until its <strong>tip touches the base plaque</strong>—matched against the standard cone bending simultaneously—gives the PCE value.</li>
        <li><strong>Refractoriness Under Load (RUL):</strong> Because furnace bricks bear heavy structural loads while hot, RUL measures the temperature at which a standard cylindrical test brick (height 75 mm, diameter 50 mm) collapses or deforms by <strong>10% of its height</strong> under a constant vertical load of <strong>1.75 kg/cm<sup>2</sup></strong> (for fireclay) or <strong>3.5 kg/cm<sup>2</sup></strong> (for silica bricks) heated uniformly at 10 &deg;C/min. High-alumina bricks resist RUL collapse far better than ordinary fireclay.</li>
        <li><strong>Thermal Spalling:</strong> Tendency of refractory bricks to crack, fracture, or flake off due to uneven thermal expansion/contraction during sudden heating or cooling (thermal shock) or abrupt crystal volume changes (e.g., quartz &alpha;&harr;&beta; inversion at 573 &deg;C). High thermal conductivity, low expansion coefficient, and controlled porosity minimize spalling.</li>
        <li><strong>Porosity:</strong> Ratio of open pore volume to bulk volume. High porosity traps air, improving thermal insulation and shock resistance, but lowers mechanical crushing strength and lets corrosive molten slag penetrate deeply into brick interiors via capillary action.</li>
        <li><strong>Dimensional Stability:</strong> Resistance to permanent shrinkage or expansion (irreversible crystal phase transitions or secondary sintering) over prolonged high-temperature furnace campaigns.</li>
      </ol>

      <h3>4. Four Causes of Refractory Failure</h3>
      <ol>
        <li><strong>Chemical Slag Attack:</strong> Using an acidic silica/fireclay refractory inside a basic lime-rich furnace (or vice versa), causing rapid fluxing and low-melting slag erosion.</li>
        <li><strong>Load Collapse:</strong> Exceeding the safe RUL temperature under heavy furnace roof arch or molten metal weight.</li>
        <li><strong>Thermal Spalling:</strong> Rapid furnace shutdowns or cold drafts inducing severe thermal stress cracking and flaking.</li>
        <li><strong>Mechanical Abrasion &amp; CO Disintegration:</strong> Physical wear from descending solid coke/iron ore charges and carbon deposition inside brick pores (<code>2CO &rarr; C&darr; + CO<sub>2</sub></code>) bursting bricks from within.</li>
      </ol>

      <h3>5. Six Requisites of a Good Refractory &amp; Applications</h3>
      <p><strong>Requisites:</strong> (1) High refractoriness (&gt;1500 &deg;C) and high RUL; (2) Chemically inert toward molten slag, metals, and furnace gases; (3) High thermal spalling resistance &amp; dimensional stability; (4) Low permeability to molten slag; (5) Uniform shape &amp; size for tight mortar joints; (6) High hot abrasion resistance.</p>
      <p><strong>Industrial Applications:</strong> Blast furnace stack and hearth linings (fireclay and carbon bricks), basic oxygen steel converters (magnesite–dolomite), rotary cement kilns, glass melting tank crowns (silica bricks), coke ovens, electric arc furnace roofs, heat-treatment muffles, and aerospace rocket thruster nozzles (SiC/graphite high-temperature composites).</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Types = A-B-N | 5 Properties = R-R-T-P-D"):</strong><br>
    <b>A</b>cidic (Silica/Fireclay) | <b>B</b>asic (Magnesite/Dolomite) | <b>N</b>eutral (Graphite/Carborundum/Chromite).<br>
    <b>Properties:</b> <b>R</b>efractoriness (Seger Cone tip touches plaque at 10 &deg;C/min), <b>R</b>UL (1.75 / 3.5 kg/cm&sup2;), <b>T</b>hermal spalling, <b>P</b>orosity, <b>D</b>imensional stability.`
  }
);
