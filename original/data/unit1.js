window.QUESTIONS.push(
  {
    id: 1,
    unit: 'Unit 1',
    code: 'U1-Q1',
    title: 'Hardness of Water & Lime-Soda Process (Cold & Hot Process)',
    keywords: 'hardness units ppm mg/l clarke french temporary permanent lime soda cold hot coagulant alum sodium aluminate comparison',
    cap: 'Fig. 1.1: Hot Lime-Soda Water Softener with Conical Sedimentation Tank and Sand Filter (Click to Zoom & Practice)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q1-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q1-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.4"/>
        </pattern>
        <pattern id="q1-fine" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.8" fill="#475569"/><circle cx="5" cy="5" r="0.7" fill="#64748b"/>
        </pattern>
        <pattern id="q1-coarse" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.5" fill="#475569"/><circle cx="8" cy="7" r="1.4" fill="#334155"/>
        </pattern>
        <pattern id="q1-gravel" width="16" height="12" patternUnits="userSpaceOnUse">
          <ellipse cx="4" cy="4" rx="3" ry="2" fill="none" stroke="#334155" stroke-width="1.1"/>
          <ellipse cx="12" cy="9" rx="3.2" ry="2.2" fill="none" stroke="#475569" stroke-width="1.1"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">HOT LIME–SODA WATER SOFTENING PLANT (80–150 °C)</text>

      <!-- Main Reaction & Conical Sedimentation Tank Shell (double-walled hatched) -->
      <path d="M 118 85 L 118 220 L 210 345 L 210 385 L 230 385 L 230 345 L 322 220 L 322 85 L 314 85 L 314 218 L 222 342 L 218 342 L 126 218 L 126 85 Z" fill="url(#q1-hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <rect x="112" y="80" width="216" height="8" fill="url(#q1-hatch)" stroke="#0f172a" stroke-width="1.5"/>

      <!-- Water waves inside tank -->
      <path d="M 126 118 Q 145 113 164 118 T 202 118 T 240 118 T 278 118 T 314 118" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>

      <!-- Internal Mixing Funnel / Baffle -->
      <path d="M 178 96 L 262 96 L 245 198 L 195 198 Z" fill="#f8fafc" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="220" y1="68" x2="220" y2="115" stroke="#0f172a" stroke-width="2"/>
      <!-- Chemical Feed Funnel (Lime + Soda) -->
      <polygon points="200,45 240,45 225,68 215,68" fill="#dbeafe" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="220" y1="36" x2="220" y2="44" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q1-arrow)"/>

      <!-- Raw Water Inlet Pipe + Bowtie Valve -->
      <polyline points="28,74 202,74 202,102" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polygon points="75,68 91,80 91,68 75,80" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="83" y1="74" x2="83" y2="61" stroke="#0f172a" stroke-width="1.5"/><line x1="77" y1="61" x2="89" y2="61" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="34" y1="74" x2="58" y2="74" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q1-arrow)"/>

      <!-- Superheated Steam Inlet + Valve + Nozzle -->
      <line x1="28" y1="154" x2="188" y2="154" stroke="#0f172a" stroke-width="2"/>
      <polygon points="75,148 91,160 91,148 75,160" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="83" y1="154" x2="83" y2="141" stroke="#0f172a" stroke-width="1.5"/><line x1="77" y1="141" x2="89" y2="141" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 188 149 L 198 154 L 188 159 Z" fill="#1d4ed8"/>
      <line x1="34" y1="154" x2="58" y2="154" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q1-arrow)"/>

      <!-- Thermometer on Reaction Tank -->
      <rect x="290" y="55" width="7" height="48" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <circle cx="293.5" cy="106" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="293.5" y1="70" x2="293.5" y2="102" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="297" y1="64" x2="301" y2="64" stroke="#0f172a" stroke-width="1"/><line x1="297" y1="74" x2="301" y2="74" stroke="#0f172a" stroke-width="1"/><line x1="297" y1="84" x2="301" y2="84" stroke="#0f172a" stroke-width="1"/>

      <!-- Internal Flow Arrows (down center funnel, up outer annulus) -->
      <line x1="220" y1="130" x2="220" y2="188" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q1-arrow)"/>
      <path d="M 205 215 Q 175 245 152 190 L 152 138" fill="none" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q1-arrow)"/>
      <path d="M 235 215 Q 265 245 288 190 L 288 138" fill="none" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#q1-arrow)"/>

      <!-- Sludge settling at cone apex -->
      <polygon points="184,295 256,295 222,342 218,342" fill="url(#q1-coarse)" stroke="#475569" stroke-width="1"/>
      <!-- Sludge Outlet Valve -->
      <polygon points="214,362 226,374 226,362 214,374" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="220" y1="368" x2="234" y2="368" stroke="#0f172a" stroke-width="1.4"/><line x1="234" y1="362" x2="234" y2="374" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="220" y1="385" x2="220" y2="404" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q1-arrow)"/>

      <!-- Transfer Pipe with Flanges to Sand Filter -->
      <polyline points="322,126 420,126 420,98 545,98 545,124" fill="none" stroke="#0f172a" stroke-width="2"/>
      <!-- Flange joint -->
      <line x1="368" y1="119" x2="368" y2="133" stroke="#0f172a" stroke-width="2.2"/><line x1="373" y1="119" x2="373" y2="133" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="450" y1="98" x2="500" y2="98" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q1-arrow)"/>

      <!-- Vertical Sand Filter Cylinder -->
      <rect x="465" y="124" width="160" height="218" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <rect x="465" y="124" width="160" height="218" rx="14" fill="none" stroke="#0f172a" stroke-width="2"/>
      <!-- Spray Distributor in Filter -->
      <line x1="515" y1="142" x2="575" y2="142" stroke="#0f172a" stroke-width="2"/>
      <line x1="522" y1="142" x2="520" y2="152" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="545" y1="142" x2="545" y2="152" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="2,2"/>
      <line x1="568" y1="142" x2="570" y2="152" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="2,2"/>
      <path d="M 467 160 Q 486 156 505 160 T 545 160 T 585 160 T 623 160" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>

      <!-- 3 Filter Layers -->
      <rect x="467" y="176" width="156" height="44" fill="url(#q1-fine)" stroke="#334155" stroke-width="1.2"/>
      <rect x="467" y="220" width="156" height="46" fill="url(#q1-coarse)" stroke="#334155" stroke-width="1.2"/>
      <rect x="467" y="266" width="156" height="48" fill="url(#q1-gravel)" stroke="#334155" stroke-width="1.2"/>
      <!-- Perforated Support Plate -->
      <line x1="467" y1="314" x2="623" y2="314" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="8,4"/>

      <!-- Softened Water Outlet Pipe + Valve -->
      <line x1="625" y1="328" x2="732" y2="328" stroke="#0f172a" stroke-width="2"/>
      <polygon points="660,322 676,334 676,322 660,334" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="668" y1="328" x2="668" y2="315" stroke="#0f172a" stroke-width="1.5"/><line x1="662" y1="315" x2="674" y2="315" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="692" y1="328" x2="725" y2="328" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q1-arrow)"/>

      <!-- Leader Lines & Clean Labels -->
      <text x="20" y="54" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Raw Hard Water Inlet</text>
      <text x="195" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#1d4ed8">Chemicals (Lime + Soda)</text>
      <text x="16" y="136" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Superheated Steam</text>
      <text x="16" y="172" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#475569">(80–150 °C)</text>

      <line x1="301" y1="74" x2="345" y2="62" stroke="#475569" stroke-width="1"/>
      <text x="348" y="65" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#dc2626">Thermometer</text>

      <line x1="252" y1="150" x2="335" y2="165" stroke="#475569" stroke-width="1"/>
      <text x="338" y="169" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Reaction Chamber</text>

      <line x1="302" y1="245" x2="338" y2="255" stroke="#475569" stroke-width="1"/>
      <text x="341" y="254" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Conical Sedimentation</text>
      <text x="341" y="268" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Tank</text>

      <text x="220" y="418" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Sludge Outlet (CaCO₃ + Mg(OH)₂)</text>
      <text x="545" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">SAND FILTER</text>

      <line x1="623" y1="198" x2="652" y2="198" stroke="#475569" stroke-width="1"/>
      <text x="656" y="202" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Fine Sand</text>

      <line x1="623" y1="242" x2="652" y2="242" stroke="#475569" stroke-width="1"/>
      <text x="656" y="246" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Coarse Sand</text>

      <line x1="623" y1="288" x2="652" y2="288" stroke="#475569" stroke-width="1"/>
      <text x="656" y="292" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Gravel Bed</text>

      <text x="692" y="348" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Softened Water</text>
      <text x="692" y="362" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#475569">(15–30 ppm)</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Concept of Hardness of Water</h3>
      <p><strong>Hardness of water</strong> is defined as the characteristic property of water that prevents the easy formation of lather with soap and instead produces an insoluble curdy white precipitate (scum). It represents the <strong>soap-consuming capacity of water</strong> caused by dissolved polyvalent metallic cations—chiefly calcium (Ca<sup>2+</sup>) and magnesium (Mg<sup>2+</sup>), along with minor amounts of Fe<sup>2+</sup>, Al<sup>3+</sup>, and Mn<sup>2+</sup>.</p>
      <div class="eq">2C<sub>17</sub>H<sub>35</sub>COONa (Sodium stearate soap) + CaCl<sub>2</sub> &rarr; (C<sub>17</sub>H<sub>35</sub>COO)<sub>2</sub>Ca&darr; (Insoluble scum) + 2NaCl</div>

      <h3>2. Units of Hardness &amp; Interconversion</h3>
      <ul>
        <li><strong>Parts per million (ppm):</strong> Parts of CaCO<sub>3</sub> equivalent hardness present per 10<sup>6</sup> parts of water.</li>
        <li><strong>Milligrams per litre (mg/L):</strong> Number of milligrams of CaCO<sub>3</sub> equivalent hardness per litre of water (1 mg/L = 1 ppm).</li>
        <li><strong>Degree Clarke (&deg;Cl):</strong> Parts of CaCO<sub>3</sub> equivalent hardness per 70,000 parts of water.</li>
        <li><strong>Degree French (&deg;Fr):</strong> Parts of CaCO<sub>3</sub> equivalent hardness per 10<sup>5</sup> parts of water.</li>
      </ul>
      <div class="eq"><strong>Interconversion Relation:</strong> &nbsp; 1 ppm = 1 mg/L = 0.1 &deg;Fr = 0.07 &deg;Cl</div>

      <h3>3. Types of Hardness</h3>
      <ul>
        <li><strong>Temporary (Carbonate) Hardness:</strong> Caused by dissolved bicarbonates of Ca and Mg—<code>Ca(HCO<sub>3</sub>)<sub>2</sub></code> and <code>Mg(HCO<sub>3</sub>)<sub>2</sub></code>. It is easily removed by simple boiling because bicarbonates decompose into insoluble precipitates:
          <div class="eq">Ca(HCO<sub>3</sub>)<sub>2</sub> &xrightarrow{&Delta;} CaCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr; <br>Mg(HCO<sub>3</sub>)<sub>2</sub> &xrightarrow{&Delta;} Mg(OH)<sub>2</sub>&darr; + 2CO<sub>2</sub>&uarr;</div>
        </li>
        <li><strong>Permanent (Non-Carbonate) Hardness:</strong> Caused by dissolved chlorides, sulphates, and nitrates of Ca and Mg—<code>CaCl<sub>2</sub>, CaSO<sub>4</sub>, MgCl<sub>2</sub>, MgSO<sub>4</sub></code>. It cannot be removed by boiling and requires chemical softening methods such as the Lime-Soda process.</li>
      </ul>

      <h3>4. Principle &amp; Complete Chemical Reactions of Lime-Soda Process</h3>
      <p><strong>Principle:</strong> All soluble calcium and magnesium salts responsible for hardness are chemically converted into insoluble precipitates of calcium carbonate (<code>CaCO<sub>3</sub></code>) and magnesium hydroxide (<code>Mg(OH)<sub>2</sub></code>) by adding calculated quantities of <strong>Slaked Lime [Ca(OH)<sub>2</sub>]</strong> and <strong>Soda Ash [Na<sub>2</sub>CO<sub>3</sub>]</strong>, which are then removed by sedimentation and filtration.</p>

      <h4>A. Reactions of Slaked Lime [Ca(OH)<sub>2</sub>]</h4>
      <div class="eq">
        <strong>1. Temporary Ca:</strong> Ca(HCO<sub>3</sub>)<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O &nbsp; <em>(+1 Lime)</em><br>
        <strong>2. Temporary Mg:</strong> Mg(HCO<sub>3</sub>)<sub>2</sub> + 2Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O &nbsp; <em>(+2 Lime)</em><br>
        <strong>3. Permanent Mg:</strong> MgCl<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaCl<sub>2</sub> &nbsp; <em>(+1 Lime, generates CaCl<sub>2</sub> &rarr; +1 Soda)</em><br>
        &nbsp;&nbsp;&nbsp;&nbsp; MgSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub> &nbsp; <em>(+1 Lime, generates CaSO<sub>4</sub> &rarr; +1 Soda)</em><br>
        <strong>4. Free Acids:</strong> 2HCl + Ca(OH)<sub>2</sub> &rarr; CaCl<sub>2</sub> + 2H<sub>2</sub>O &nbsp; | &nbsp; H<sub>2</sub>SO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; CaSO<sub>4</sub> + 2H<sub>2</sub>O &nbsp; <em>(+1 Lime, +1 Soda)</em><br>
        <strong>5. Dissolved Gases:</strong> CO<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O &nbsp; | &nbsp; H<sub>2</sub>S + Ca(OH)<sub>2</sub> &rarr; CaS&darr; + 2H<sub>2</sub>O &nbsp; <em>(+1 Lime)</em><br>
        <strong>6. Iron &amp; Alum Coagulants:</strong><br>
        &nbsp;&nbsp;&nbsp;&nbsp; FeSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Fe(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub> &nbsp; <em>(+1 Lime, +1 Soda)</em><br>
        &nbsp;&nbsp;&nbsp;&nbsp; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3Ca(OH)<sub>2</sub> &rarr; 2Al(OH)<sub>3</sub>&darr; + 3CaSO<sub>4</sub> &nbsp; <em>(+1 Lime eq., +1 Soda eq.)</em>
      </div>

      <h4>B. Reactions of Soda Ash [Na<sub>2</sub>CO<sub>3</sub>]</h4>
      <div class="eq">
        CaCl<sub>2</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + 2NaCl &nbsp; <em>(+1 Soda)</em><br>
        CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>SO<sub>4</sub> &nbsp; <em>(+1 Soda)</em>
      </div>

      <h3>5. Cold Lime-Soda Process vs. Hot Lime-Soda Process</h3>
      <h4>A. Cold Lime-Soda Process (25–30 &deg;C)</h4>
      <p>Carried out at room temperature either as an intermittent <strong>batch process</strong> or a <strong>continuous vertical tank process</strong>. Because precipitates formed in cold water are finely divided and settle slowly, a <strong>coagulant</strong> such as Alum [<code>K<sub>2</sub>SO<sub>4</sub>&middot;Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>&middot;24H<sub>2</sub>O</code>] or Sodium Aluminate (<code>NaAlO<sub>2</sub></code>) is added. Coagulants hydrolyze to produce gelatinous <code>Al(OH)<sub>3</sub></code> floc that entraps fine <code>CaCO<sub>3</sub></code> and <code>Mg(OH)<sub>2</sub></code> particles, speeding up settling. Softened water emerges from the top wood-fibre filter with a residual hardness of <strong>50–60 ppm</strong>.</p>
      <div class="eq">NaAlO<sub>2</sub> + 2H<sub>2</sub>O &rarr; NaOH + Al(OH)<sub>3</sub>&darr; (Gelatinous floc; releases NaOH which reduces Lime need)</div>

      <h4>B. Hot Lime-Soda Process (80–150 &deg;C)</h4>
      <p>Performed near boiling temperature using superheated steam. As shown in Fig. 1.1, the plant consists of three units:</p>
      <ol>
        <li><strong>Reaction Tank:</strong> Raw water, calculated lime-soda mixture, and superheated steam (80–150 &deg;C) enter at the top and mix vigorously inside an internal funnel/baffle. Reactions complete within 15 minutes without any coagulant.</li>
        <li><strong>Conical Sedimentation Tank:</strong> Heated water descends through the central funnel and rises slowly through the outer conical annulus, allowing dense <code>CaCO<sub>3</sub></code> and <code>Mg(OH)<sub>2</sub></code> sludge to settle at the bottom apex for periodic blow-down.</li>
        <li><strong>Sand Filter:</strong> Clarified water from the top passes through three layers—fine sand, coarse sand, and gravel—to remove any suspended floc, yielding softened water of <strong>15–30 ppm</strong> residual hardness.</li>
      </ol>

      <h3>6. Comparison: Cold vs. Hot Lime-Soda Process</h3>
      <table>
        <tr><th>Parameter</th><th>Cold Lime-Soda Process</th><th>Hot Lime-Soda Process</th></tr>
        <tr><td><strong>Operating Temperature</strong></td><td>25–30 &deg;C (Room temperature)</td><td>80–150 &deg;C (Superheated steam)</td></tr>
        <tr><td><strong>Reaction Speed &amp; Capacity</strong></td><td>Slow; requires large tank volume</td><td>Very fast (15 min); high throughput in compact tank</td></tr>
        <tr><td><strong>Coagulant Requirement</strong></td><td>Essential (Alum or NaAlO<sub>2</sub>)</td><td>Not required (low viscosity promotes rapid settling)</td></tr>
        <tr><td><strong>Dissolved Gases (CO<sub>2</sub>, O<sub>2</sub>)</strong></td><td>Not expelled naturally</td><td>Expelled automatically due to high temperature</td></tr>
        <tr><td><strong>Residual Hardness</strong></td><td>50–60 ppm</td><td>15–30 ppm</td></tr>
        <tr><td><strong>Filtration Rate</strong></td><td>Slow (higher water viscosity)</td><td>Fast (lower water viscosity at high temperature)</td></tr>
      </table>

      <h3>7. Advantages &amp; Limitations</h3>
      <p><strong>Advantages:</strong> (1) Very economical process; (2) Hot process removes dissolved CO<sub>2</sub> and O<sub>2</sub>, preventing boiler corrosion; (3) Increases pH slightly, reducing pipe corrosion and killing bacteria; (4) Also removes iron and manganese salts.</p>
      <p><strong>Limitations:</strong> (1) Careful chemical dosing &amp; trained supervision required; (2) Generates huge sludge disposal problems; (3) Residual hardness (15–30 ppm) is still unsuitable for high-pressure boilers (&gt;20 bar); (4) Increases dissolved solids slightly (NaCl, Na<sub>2</sub>SO<sub>4</sub>).</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("L-M-A-G, S-C"):</strong><br>
    <b>Lime [Ca(OH)<sub>2</sub>]</b> removes: Temp Ca, <b>2&times;</b>Temp Mg, Perm Mg, Acids, Gases (CO<sub>2</sub>/H<sub>2</sub>S).<br>
    <b>Soda [Na<sub>2</sub>CO<sub>3</sub>]</b> removes: Perm Ca (original + generated from Perm Mg/Acids).<br>
    <em>Marathi Rule:</em> <b>Hot = Fast + No Coagulant + 15–30 ppm</b>; <b>Cold = Slow + Alum पाहिजे + 50–60 ppm</b>.`
  },
  {
    id: 2,
    unit: 'Unit 1',
    code: 'U1-Q2',
    title: 'Zeolite (Permutit) Water Softening Process: Principle, Working & Limitations',
    keywords: 'zeolite permutit natrolite synthetic brine regeneration Na2Ze CaZe MgZe turbid acidic hot caustic embrittlement',
    cap: 'Fig. 1.2: Zeolite (Permutit) Softener with Overhead 10% Brine Regeneration Tank (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q2-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.4"/>
        </pattern>
        <pattern id="q2-zeolite" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.8" fill="#1d4ed8" fill-opacity="0.35" stroke="#1e3a8a" stroke-width="0.9"/>
          <circle cx="9" cy="9" r="1.8" fill="#1d4ed8" fill-opacity="0.35" stroke="#1e3a8a" stroke-width="0.9"/>
          <circle cx="9" cy="3" r="1.2" fill="#475569"/>
        </pattern>
        <pattern id="q2-gravel" width="18" height="12" patternUnits="userSpaceOnUse">
          <ellipse cx="5" cy="5" rx="3.8" ry="2.2" fill="#e2e8f0" stroke="#334155" stroke-width="1.1"/>
          <ellipse cx="14" cy="9" rx="3.4" ry="2.1" fill="#cbd5e1" stroke="#334155" stroke-width="1.1"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">ZEOLITE (PERMUTIT) WATER SOFTENING &amp; BRINE REGENERATION PLANT</text>

      <!-- Side Brine Tank on Steel Legs -->
      <rect x="42" y="128" width="132" height="106" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <path d="M 43 156 Q 65 151 87 156 T 131 156 T 173 156 L 173 233 L 43 233 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <line x1="58" y1="234" x2="58" y2="352" stroke="#0f172a" stroke-width="3"/>
      <line x1="158" y1="234" x2="158" y2="352" stroke="#0f172a" stroke-width="3"/>
      <line x1="38" y1="352" x2="180" y2="352" stroke="#475569" stroke-width="2"/>
      <text x="108" y="185" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">10% Brine</text>
      <text x="108" y="201" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#1e3a8a">(NaCl) Tank</text>

      <!-- Brine Feed Pipe + Control Valve to Main Softener -->
      <polyline points="174,188 228,188 228,96 270,96" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polygon points="196,182 212,194 212,182 196,194" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="204" y1="188" x2="204" y2="175" stroke="#0f172a" stroke-width="1.4"/><line x1="198" y1="175" x2="210" y2="175" stroke="#0f172a" stroke-width="1.7"/>
      <line x1="228" y1="155" x2="228" y2="122" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q2-arrow)"/>

      <!-- Main Softener Vertical Pressure Cylinder (Double Walled) -->
      <rect x="270" y="74" width="260" height="284" rx="22" fill="url(#q2-hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="278" y="82" width="244" height="268" rx="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>

      <!-- Hard Water Top Inlet + Valve + Multi-Nozzle Spray Distributor -->
      <polyline points="172,50 400,50 400,104" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="222,44 238,56 238,44 222,56" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="230" y1="50" x2="230" y2="37" stroke="#0f172a" stroke-width="1.5"/><line x1="224" y1="37" x2="236" y2="37" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="178" y1="50" x2="206" y2="50" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q2-arrow)"/>

      <!-- Spray Header -->
      <line x1="330" y1="104" x2="470" y2="104" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="342,104 337,113 347,113" fill="#1e3a8a"/>
      <polygon points="378,104 373,113 383,113" fill="#1e3a8a"/>
      <polygon points="422,104 417,113 427,113" fill="#1e3a8a"/>
      <polygon points="458,104 453,113 463,113" fill="#1e3a8a"/>
      <path d="M 278 134 Q 305 129 332 134 T 386 134 T 440 134 T 494 134 T 522 134" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>

      <!-- Zeolite Bed & Gravel Layer -->
      <rect x="279" y="146" width="242" height="114" fill="url(#q2-zeolite)" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="332" y="191" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#1e3a8a" stroke-width="1"/>
      <text x="400" y="207" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">Zeolite Bed (Na₂Ze)</text>

      <rect x="279" y="260" width="242" height="50" fill="url(#q2-gravel)" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Perforated Support Plate -->
      <line x1="279" y1="310" x2="521" y2="310" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="10,4"/>

      <!-- Downward flow arrows in bed -->
      <line x1="305" y1="120" x2="305" y2="142" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#q2-arrow)"/>
      <line x1="495" y1="120" x2="495" y2="142" stroke="#1d4ed8" stroke-width="1.3" marker-end="url(#q2-arrow)"/>

      <!-- Softened Water Outlet + Valve -->
      <line x1="530" y1="328" x2="700" y2="328" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="582,322 598,334 598,322 582,334" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <line x1="590" y1="328" x2="590" y2="315" stroke="#0f172a" stroke-width="1.5"/><line x1="584" y1="315" x2="596" y2="315" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="635" y1="328" x2="682" y2="328" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q2-arrow)"/>

      <!-- Bottom Waste/Drain Valve -->
      <line x1="400" y1="358" x2="400" y2="395" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="394,370 406,382 406,370 394,382" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="400" y1="376" x2="414" y2="376" stroke="#0f172a" stroke-width="1.4"/><line x1="414" y1="370" x2="414" y2="382" stroke="#0f172a" stroke-width="1.7"/>

      <!-- Labels & Leader Lines -->
      <text x="168" y="45" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">Hard Water Inlet</text>
      <text x="204" y="168" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#475569">Brine Valve</text>

      <line x1="470" y1="104" x2="555" y2="96" stroke="#475569" stroke-width="1"/>
      <text x="560" y="99" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Multi-Nozzle Spray Distributor</text>

      <line x1="521" y1="185" x2="555" y2="178" stroke="#475569" stroke-width="1"/>
      <text x="560" y="177" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Sodium Zeolite Bed</text>
      <text x="560" y="191" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#475569">(Na₂O·Al₂O₃·xSiO₂·yH₂O)</text>

      <line x1="521" y1="282" x2="555" y2="275" stroke="#475569" stroke-width="1"/>
      <text x="560" y="279" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Fine &amp; Coarse Gravel Layer</text>

      <line x1="521" y1="310" x2="555" y2="306" stroke="#475569" stroke-width="1"/>
      <text x="560" y="309" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Perforated Support Plate</text>

      <text x="646" y="346" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1d4ed8">Softened Water Outlet</text>
      <text x="646" y="360" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#475569">(Residual Hardness ~10 ppm)</text>

      <text x="400" y="410" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#dc2626">Waste / Drain Valve (Spent CaCl₂ + MgCl₂ Wash)</text>
    </svg>`,
    body: `
      <h3>1. Definition, Origin &amp; Chemical Composition</h3>
      <p><strong>Zeolites</strong> (from Greek <em>Zein</em> = to boil, <em>Lithos</em> = stone) are naturally occurring or synthetically manufactured hydrated <strong>sodium aluminosilicates</strong> capable of reversibly exchanging their mobile sodium ions (Na<sup>+</sup>) with hardness-causing calcium (Ca<sup>2+</sup>) and magnesium (Mg<sup>2+</sup>) ions in water.</p>
      <div class="eq"><strong>General Formula:</strong> &nbsp; Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;xSiO<sub>2</sub>&middot;yH<sub>2</sub>O &nbsp; (abbreviated as <strong>Na<sub>2</sub>Ze</strong>, where x = 2–10 and y = 2–6)</div>
      <ul>
        <li><strong>Natural Zeolites:</strong> Non-porous, rigid, and green-colored minerals such as <strong>Natrolite</strong> (<code>Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;4SiO<sub>2</sub>&middot;2H<sub>2</sub>O</code>). They have lower exchange capacity and durability.</li>
        <li><strong>Synthetic Zeolites (Permutit):</strong> Porous, gelatinous granules prepared by fusing sodium carbonate (Na<sub>2</sub>CO<sub>3</sub>), alumina (Al<sub>2</sub>O<sub>3</sub>), and silica (SiO<sub>2</sub>). They possess much higher porosity, larger surface area, and higher exchange capacity per unit mass.</li>
      </ul>

      <h3>2. Principle of Zeolite Softening</h3>
      <p>When hard water is percolated downward through a bed of active sodium zeolite (<code>Na<sub>2</sub>Ze</code>), the loosely held Na<sup>+</sup> ions are stoichiometrically displaced by Ca<sup>2+</sup> and Mg<sup>2+</sup> ions present in hard water, forming insoluble calcium and magnesium zeolites (<code>CaZe</code> and <code>MgZe</code>) while releasing harmless Na<sup>+</sup> ions into the effluent water.</p>

      <h3>3. Construction &amp; Step-by-Step Working</h3>
      <p>As shown in Fig. 1.2, the softener consists of a vertical cylindrical steel tank packed from bottom to top with a perforated support plate, a graded gravel layer (for uniform drainage), and a thick porous bed of sodium zeolite (<code>Na<sub>2</sub>Ze</code>). A side-mounted overhead tank stores 10% brine (NaCl) solution.</p>
      <ol>
        <li><strong>Softening Cycle:</strong> Hard water enters from the top through a multi-nozzle spray distributor and percolates uniformly downward through the zeolite bed. All six temporary and permanent hardness salts undergo complete ion exchange:
          <div class="eq">
            Ca(HCO<sub>3</sub>)<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaHCO<sub>3</sub><br>
            Mg(HCO<sub>3</sub>)<sub>2</sub> + Na<sub>2</sub>Ze &rarr; MgZe + 2NaHCO<sub>3</sub><br>
            CaCl<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaCl<br>
            MgCl<sub>2</sub> + Na<sub>2</sub>Ze &rarr; MgZe + 2NaCl<br>
            CaSO<sub>4</sub> + Na<sub>2</sub>Ze &rarr; CaZe + Na<sub>2</sub>SO<sub>4</sub><br>
            MgSO<sub>4</sub> + Na<sub>2</sub>Ze &rarr; MgZe + Na<sub>2</sub>SO<sub>4</sub>
          </div>
          Softened water (hardness &lt;10 ppm) leaves from the bottom outlet valve.
        </li>
        <li><strong>Exhaustion:</strong> After prolonged operation, all replaceable Na<sup>+</sup> ions in the bed are replaced by Ca<sup>2+</sup> and Mg<sup>2+</sup> (<code>CaZe/MgZe</code>), and hard water begins passing through untreated. The bed is now said to be <strong>exhausted</strong>.</li>
        <li><strong>Regeneration:</strong> The raw water inlet is closed, and a concentrated <strong>10% aqueous brine (NaCl)</strong> solution is passed slowly through the exhausted bed. High Na<sup>+</sup> concentration reverses the exchange equilibrium, reconverting <code>CaZe/MgZe</code> back into active <code>Na<sub>2</sub>Ze</code>:
          <div class="eq">
            CaZe + 2NaCl (10% Brine) &rarr; Na<sub>2</sub>Ze (Regenerated) + CaCl<sub>2</sub> (washed to drain)<br>
            MgZe + 2NaCl (10% Brine) &rarr; Na<sub>2</sub>Ze (Regenerated) + MgCl<sub>2</sub> (washed to drain)
          </div>
          After flushing out soluble CaCl<sub>2</sub> and MgCl<sub>2</sub> through the bottom drain valve with clean water, the bed is ready for the next softening cycle.
        </li>
      </ol>

      <h3>4. Advantages</h3>
      <ul>
        <li>Reduces water hardness down to <strong>~10 ppm</strong> cleanly.</li>
        <li>Zero sludge formation—eliminates messy precipitate handling.</li>
        <li>Compact equipment occupying minimal floor space and easy to operate without skilled chemists.</li>
        <li>Automatically adjusts to fluctuations in incoming raw water hardness.</li>
      </ul>

      <h3>5. Five Key Limitations (Disadvantages)</h3>
      <ol>
        <li><strong>Turbid Water:</strong> Suspended clay or mud clogs the fine pores of the zeolite granules, blocking water flow and exchange sites (requires prior coagulation/filtration).</li>
        <li><strong>Acidic or Strongly Alkaline Water:</strong> Zeolite dissolves chemically in mineral acids or strong alkalis; raw water must be neutralized to <strong>pH ~7</strong>.</li>
        <li><strong>Hot Water:</strong> Elevated water temperatures gradually dissolve the aluminosilicate gel structure.</li>
        <li><strong>High Dissolved Solids &amp; Caustic Embrittlement:</strong> Temporary hardness converts into <code>NaHCO<sub>3</sub></code>, which remains in softened water and hydrolyzes inside high-pressure boilers to corrosive NaOH (causing <strong>caustic embrittlement</strong>).</li>
        <li><strong>Anions Not Removed:</strong> Only Ca<sup>2+</sup>/Mg<sup>2+</sup> cations are exchanged; anions (<code>Cl<sup>&minus;</sup>, SO<sub>4</sub><sup>2&minus;</sup>, HCO<sub>3</sub><sup>&minus;</sup></code>) and Fe<sup>2+</sup>/Mn<sup>2+</sup> (which form irreversible precipitates in the bed) are problematic.</li>
      </ol>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Na-Ca Exchange + Brine Recharge | Avoid T-A-H"):</strong><br>
    <b>Na<sub>2</sub>Ze</b> grabs Ca/Mg &rarr; Exhausted &rarr; Recharged by <b>10% NaCl Brine</b>.<br>
    <em>Marathi Rule for Limitations:</em> <b>T-A-H पाणी चालत नाही</b> — <b>T</b>urbid (pores clog), <b>A</b>cidic/Alkaline (needs pH 7), <b>H</b>ot water (bed dissolves) + produces NaHCO<sub>3</sub>.`
  },
  {
    id: 3,
    unit: 'Unit 1',
    code: 'U1-Q3',
    title: 'Ion-Exchange (Demineralization) Process & Master Softening Comparison',
    keywords: 'ion exchange demineralization deionization cation anion resin RH ROH degasser HCl NaOH comparison',
    cap: 'Fig. 1.3: Three-Column Ion-Exchange (Demineralization) Plant with Central Degasser Tower (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q3-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q3-cation" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#dc2626" fill-opacity="0.28" stroke="#991b1b" stroke-width="0.8"/>
          <circle cx="8" cy="8" r="1.7" fill="#dc2626" fill-opacity="0.28" stroke="#991b1b" stroke-width="0.8"/>
        </pattern>
        <pattern id="q3-anion" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.7" fill="#1d4ed8" fill-opacity="0.28" stroke="#1e3a8a" stroke-width="0.8"/>
          <circle cx="8" cy="8" r="1.7" fill="#1d4ed8" fill-opacity="0.28" stroke="#1e3a8a" stroke-width="0.8"/>
        </pattern>
        <pattern id="q3-gravel" width="14" height="10" patternUnits="userSpaceOnUse">
          <ellipse cx="4" cy="4" rx="3" ry="1.8" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
          <ellipse cx="11" cy="8" rx="3" ry="1.8" fill="#e2e8f0" stroke="#334155" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">ION-EXCHANGE (DEMINERALIZATION) WATER TREATMENT PLANT</text>

      <!-- COLUMN 1: CATION EXCHANGER -->
      <!-- Overhead Acid Regeneration Tank -->
      <rect x="75" y="34" width="98" height="42" fill="#fef2f2" stroke="#991b1b" stroke-width="1.6"/>
      <text x="124" y="53" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#991b1b">Acid Tank</text>
      <text x="124" y="67" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" fill="#991b1b">(dil. HCl / H₂SO₄)</text>
      <line x1="124" y1="76" x2="124" y2="126" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="118,90 130,102 130,90 118,102" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>

      <!-- Raw Water Inlet -->
      <polyline points="12,110 105,110 105,126" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polygon points="36,104 50,116 50,104 36,116" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="14" y1="110" x2="32" y2="110" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q3-arrow)"/>
      <text x="14" y="96" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">Hard Water</text>

      <!-- Cation Column Body -->
      <rect x="64" y="126" width="120" height="222" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <line x1="92" y1="144" x2="156" y2="144" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 66 162 Q 86 158 106 162 T 146 162 T 182 162" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
      <rect x="66" y="172" width="116" height="122" fill="url(#q3-cation)" stroke="#991b1b" stroke-width="1.2"/>
      <rect x="74" y="218" width="100" height="32" rx="4" fill="#ffffff" fill-opacity="0.9" stroke="#991b1b" stroke-width="1"/>
      <text x="124" y="232" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#991b1b">Cation Resin</text>
      <text x="124" y="245" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#991b1b">(RH⁺)</text>
      <rect x="66" y="294" width="116" height="34" fill="url(#q3-gravel)" stroke="#475569" stroke-width="1.1"/>
      <line x1="66" y1="328" x2="182" y2="328" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,3"/>

      <!-- Spent Acid Drain -->
      <line x1="124" y1="348" x2="124" y2="394" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="118,362 130,374 130,362 118,374" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <text x="124" y="408" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#991b1b">Spent Acid Drain</text>

      <!-- Pipe from Cation to Degasser Top -->
      <polyline points="184,338 258,338 258,92 380,92 380,108" fill="none" stroke="#0f172a" stroke-width="2"/>
      <line x1="258" y1="220" x2="258" y2="160" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q3-arrow)"/>
      <text x="248" y="232" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#475569">H⁺ + Cl⁻</text>
      <text x="248" y="245" text-anchor="end" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#475569">+ H₂CO₃</text>

      <!-- COLUMN 2: CENTRAL DEGASSER TOWER -->
      <rect x="320" y="108" width="120" height="228" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
      <!-- CO2 Vent Top -->
      <line x1="406" y1="108" x2="406" y2="54" stroke="#0f172a" stroke-width="2"/>
      <line x1="406" y1="78" x2="406" y2="56" stroke="#dc2626" stroke-width="1.6" marker-end="url(#q3-arrow)"/>
      <text x="406" y="46" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#dc2626">CO₂ + Air Vent</text>
      <!-- Spray Header + Staggered Baffles -->
      <line x1="350" y1="126" x2="410" y2="126" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="322" y1="154" x2="400" y2="170" stroke="#334155" stroke-width="2"/>
      <line x1="438" y1="186" x2="360" y2="202" stroke="#334155" stroke-width="2"/>
      <line x1="322" y1="218" x2="400" y2="234" stroke="#334155" stroke-width="2"/>
      <line x1="438" y1="250" x2="360" y2="266" stroke="#334155" stroke-width="2"/>
      <path d="M 322 302 Q 346 297 370 302 T 438 302" fill="none" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="380" y="324" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">DEGASSER TOWER</text>

      <!-- Air Blower Inlet Bottom Right of Degasser -->
      <line x1="440" y1="286" x2="500" y2="286" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="485" y1="286" x2="452" y2="286" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q3-arrow)"/>
      <text x="476" y="276" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#0f172a">Air Blower</text>

      <!-- Pump & Transfer Pipe to Anion Exchanger -->
      <polyline points="380,336 380,368 505,368 505,110 582,110 582,126" fill="none" stroke="#0f172a" stroke-width="2"/>
      <circle cx="445" cy="368" r="14" fill="#dbeafe" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="440,361 454,368 440,375" fill="#1e3a8a"/>
      <text x="445" y="396" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">Transfer Pump</text>
      <line x1="505" y1="220" x2="505" y2="160" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q3-arrow)"/>

      <!-- COLUMN 3: ANION EXCHANGER -->
      <!-- Overhead Alkali Regeneration Tank -->
      <rect x="554" y="34" width="98" height="42" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.6"/>
      <text x="603" y="53" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1e3a8a">Alkali Tank</text>
      <text x="603" y="67" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" fill="#1e3a8a">(dil. NaOH)</text>
      <line x1="603" y1="76" x2="603" y2="126" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="597,90 609,102 609,90 597,102" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>

      <!-- Anion Column Body -->
      <rect x="543" y="126" width="120" height="222" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <line x1="571" y1="144" x2="635" y2="144" stroke="#0f172a" stroke-width="1.8"/>
      <path d="M 545 162 Q 565 158 585 162 T 625 162 T 661 162" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
      <rect x="545" y="172" width="116" height="122" fill="url(#q3-anion)" stroke="#1e3a8a" stroke-width="1.2"/>
      <rect x="553" y="218" width="100" height="32" rx="4" fill="#ffffff" fill-opacity="0.9" stroke="#1e3a8a" stroke-width="1"/>
      <text x="603" y="232" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1e3a8a">Anion Resin</text>
      <text x="603" y="245" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="600" fill="#1e3a8a">(ROH⁻)</text>
      <rect x="545" y="294" width="116" height="34" fill="url(#q3-gravel)" stroke="#475569" stroke-width="1.1"/>
      <line x1="545" y1="328" x2="661" y2="328" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,3"/>

      <!-- Spent Alkali Drain -->
      <line x1="603" y1="348" x2="603" y2="394" stroke="#0f172a" stroke-width="1.8"/>
      <polygon points="597,362 609,374 609,362 597,374" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <text x="603" y="408" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#1e3a8a">Spent Alkali Drain</text>

      <!-- Demineralized Water Outlet -->
      <line x1="663" y1="338" x2="748" y2="338" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="684,332 698,344 698,332 684,344" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="712" y1="338" x2="744" y2="338" stroke="#16a34a" stroke-width="1.8" marker-end="url(#q3-arrow)"/>
      <text x="712" y="316" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#166534">Deionized</text>
      <text x="712" y="329" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="700" fill="#166534">Water</text>
      <text x="712" y="357" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#475569">(0–2 ppm)</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Nature of Ion-Exchange Resins</h3>
      <p><strong>Ion-Exchange (Demineralization or Deionization)</strong> is an advanced water purification process that removes <em>all</em> dissolved mineral cations and anions completely—producing ultra-pure water equivalent to distilled water without boiling.</p>
      <p><strong>Ion-exchange resins</strong> are insoluble, cross-linked, long-chain microporous organic polymers (typically styrene–divinylbenzene copolymers) bearing ionizable functional groups:</p>
      <ul>
        <li><strong>Cation Exchange Resins (<code>RH<sup>+</sup></code>):</strong> Contain acidic functional groups such as sulphonic (<code>&minus;SO<sub>3</sub>H</code>), carboxylic (<code>&minus;COOH</code>), or phenolic (<code>&minus;OH</code>) groups that exchange mobile <code>H<sup>+</sup></code> ions for metallic cations (<code>Ca<sup>2+</sup>, Mg<sup>2+</sup>, Na<sup>+</sup></code>).</li>
        <li><strong>Anion Exchange Resins (<code>ROH<sup>&minus;</sup></code>):</strong> Contain basic amine or quaternary ammonium groups (<code>&minus;NH<sub>2</sub>, &minus;NHCH<sub>3</sub>, &minus;N<sup>+</sup>(CH<sub>3</sub>)<sub>3</sub>OH<sup>&minus;</sup></code>) that exchange mobile <code>OH<sup>&minus;</sup></code> ions for dissolved anions (<code>Cl<sup>&minus;</sup>, SO<sub>4</sub><sup>2&minus;</sup>, CO<sub>3</sub><sup>2&minus;</sup></code>).</li>
      </ul>

      <h3>2. Construction &amp; Step-by-Step Working</h3>
      <p>As shown in Fig. 1.3, the plant comprises three main units connected in series:</p>
      <ol>
        <li><strong>Step 1 — Cation Exchange Column (<code>RH<sup>+</sup></code>):</strong> Raw water passes downward through the cation resin bed. Every cation (<code>Ca<sup>2+</sup>, Mg<sup>2+</sup>, Na<sup>+</sup></code>) is captured by the resin, releasing equivalent <code>H<sup>+</sup></code> ions:
          <div class="eq">
            2RH<sup>+</sup> + Ca<sup>2+</sup> &rarr; R<sub>2</sub>Ca + 2H<sup>+</sup><br>
            2RH<sup>+</sup> + Mg<sup>2+</sup> &rarr; R<sub>2</sub>Mg + 2H<sup>+</sup>
          </div>
          The effluent water becomes acidic (containing HCl, H<sub>2</sub>SO<sub>4</sub>, and H<sub>2</sub>CO<sub>3</sub>).
        </li>
        <li><strong>Step 2 — Degasser Tower:</strong> Acidic water from the cation column enters the top of a packed baffle tower against an upward air blower stream. Dissolved carbonic acid decomposes and strips out gaseous CO<sub>2</sub>, reducing the chemical load on the downstream anion column:
          <div class="eq">H<sub>2</sub>CO<sub>3</sub> &rarr; H<sub>2</sub>O + CO<sub>2</sub>&uarr;</div>
        </li>
        <li><strong>Step 3 — Anion Exchange Column (<code>ROH<sup>&minus;</sup></code>):</strong> Degassed acidic water is pumped into the anion exchanger, where all mineral anions are captured and replaced by <code>OH<sup>&minus;</sup></code> ions:
          <div class="eq">
            ROH<sup>&minus;</sup> + Cl<sup>&minus;</sup> &rarr; RCl + OH<sup>&minus;</sup><br>
            2ROH<sup>&minus;</sup> + SO<sub>4</sub><sup>2&minus;</sup> &rarr; R<sub>2</sub>SO<sub>4</sub> + 2OH<sup>&minus;</sup><br>
            2ROH<sup>&minus;</sup> + CO<sub>3</sub><sup>2&minus;</sup> &rarr; R<sub>2</sub>CO<sub>3</sub> + 2OH<sup>&minus;</sup>
          </div>
        </li>
        <li><strong>Step 4 — Neutralization to Pure Water:</strong> Hydrogen ions from Column 1 and hydroxyl ions from Column 3 combine instantaneously to yield pure demineralized water (hardness <strong>0–2 ppm</strong>):
          <div class="eq">H<sup>+</sup> + OH<sup>&minus;</sup> &rarr; H<sub>2</sub>O</div>
        </li>
      </ol>

      <h3>3. Exhaustion &amp; Regeneration</h3>
      <p>When both beds lose their exchangeable H<sup>+</sup> and OH<sup>&minus;</sup> ions, they become exhausted (monitored via conductivity meter) and are regenerated separately:</p>
      <div class="eq">
        <strong>Cation Regeneration (with dil. HCl or H<sub>2</sub>SO<sub>4</sub>):</strong><br>
        R<sub>2</sub>Ca + 2HCl &rarr; 2RH<sup>+</sup> (Regenerated) + CaCl<sub>2</sub> (Drain)<br><br>
        <strong>Anion Regeneration (with dil. NaOH):</strong><br>
        RCl + NaOH &rarr; ROH<sup>&minus;</sup> (Regenerated) + NaCl (Drain)<br>
        R<sub>2</sub>SO<sub>4</sub> + 2NaOH &rarr; 2ROH<sup>&minus;</sup> (Regenerated) + Na<sub>2</sub>SO<sub>4</sub> (Drain)
      </div>

      <h3>4. Advantages &amp; Disadvantages</h3>
      <p><strong>Advantages:</strong> (1) Produces ultra-soft water of <strong>0–2 ppm</strong> hardness; (2) Effectively treats acidic or alkaline raw water; (3) Ideal feed water for high-pressure power plant boilers and pharmaceutical labs; (4) No sludge generated.</p>
      <p><strong>Disadvantages:</strong> (1) Equipment and synthetic resins are expensive; (2) Turbidity must be strictly <strong>&lt;10 ppm</strong> (otherwise resin pores foul rapidly); (3) Regenerant chemicals (HCl, NaOH) require corrosion-resistant acid/alkali handling.</p>

      <h3>5. Master Comparison: Hot Lime-Soda vs. Zeolite vs. Ion-Exchange</h3>
      <table>
        <tr><th>Parameter</th><th>Hot Lime-Soda</th><th>Zeolite (Permutit)</th><th>Ion-Exchange (Demineralization)</th></tr>
        <tr><td><strong>Residual Hardness</strong></td><td>15–30 ppm</td><td>~10 ppm</td><td>0–2 ppm (Ultra-pure)</td></tr>
        <tr><td><strong>Anions Removed?</strong></td><td>Only HCO<sub>3</sub><sup>&minus;</sup> (partially)</td><td>No (leaves NaCl, Na<sub>2</sub>SO<sub>4</sub>, NaHCO<sub>3</sub>)</td><td>Yes (removes all cations &amp; anions)</td></tr>
        <tr><td><strong>Dissolved Solids</strong></td><td>Slightly reduced</td><td>Slightly increased (Na<sup>+</sup> salts)</td><td>Zero dissolved mineral solids</td></tr>
        <tr><td><strong>Acidic Water Handling</strong></td><td>Requires excess lime</td><td>Destroys zeolite bed</td><td>Treats acidic/alkaline water easily</td></tr>
        <tr><td><strong>Regeneration Agent</strong></td><td>Not regenerative (consumes Lime/Soda)</td><td>10% NaCl Brine</td><td>dil. HCl/H<sub>2</sub>SO<sub>4</sub> &amp; dil. NaOH</td></tr>
        <tr><td><strong>Boiler Suitability</strong></td><td>Low/medium-pressure boilers</td><td>Medium-pressure (risk of NaOH)</td><td>Best for high-pressure boilers (&gt;20 bar)</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("C-A-W = Cation &rarr; Anion &rarr; Water"):</strong><br>
    Column 1 = <b>Cation (RH<sup>+</sup>)</b> &rarr; gives H<sup>+</sup> (Acid HCl recharge).<br>
    Middle = <b>Degasser</b> removes CO<sub>2</sub>.<br>
    Column 2 = <b>Anion (ROH<sup>&minus;</sup>)</b> &rarr; gives OH<sup>&minus;</sup> (Alkali NaOH recharge).<br>
    <b>Result:</b> H<sup>+</sup> + OH<sup>&minus;</sup> = H<sub>2</sub>O (0–2 ppm)!`
  },
  {
    id: 4,
    unit: 'Unit 1',
    code: 'U1-Q4',
    title: 'Lime-Soda Process Numericals: Master Formulas & 3 Solved University Problems',
    keywords: 'lime soda numericals calculation CaCO3 equivalent 74/100 106/100 purity Winter 2023 2024 2025 NaHCO3 alum Al2(SO4)3',
    cap: 'Fig. 1.4: Four-Step Decision Flowchart for Solving Lime-Soda Numericals Without Errors (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 400" width="760" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q4-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
      </defs>
      <rect width="760" height="400" fill="#ffffff"/>
      <text x="380" y="24" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">LIME–SODA NUMERICAL MASTER CALCULATION FLOWCHART</text>

      <!-- Step 1 -->
      <rect x="30" y="48" width="215" height="84" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="137" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">STEP 1: Screen Impurities</text>
      <text x="137" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#0f172a">List all salts in mg/L (ppm)</text>
      <text x="137" y="106" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">IGNORE: NaCl, KCl, SiO₂,</text>
      <text x="137" y="121" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">Na₂SO₄, Fe₂O₃, Organic matter</text>

      <line x1="245" y1="90" x2="275" y2="90" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q4-arrow)"/>

      <!-- Step 2 -->
      <rect x="278" y="48" width="224" height="84" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
      <text x="390" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">STEP 2: CaCO₃ Equivalent</text>
      <text x="390" y="89" text-anchor="middle" font-family="Cambria Math, serif" font-size="11.5" font-weight="700" fill="#1d4ed8">Eq = Wt × (100 / Mol. Wt.)</text>
      <text x="390" y="107" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#334155">Ca(HCO₃)₂: ×100/162 | Mg(HCO₃)₂: ×100/146</text>
      <text x="390" y="121" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#334155">NaHCO₃: ×100/168 | Al₂(SO₄)₃: ×100/114</text>

      <line x1="502" y1="90" x2="532" y2="90" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q4-arrow)"/>

      <!-- Step 3 -->
      <rect x="535" y="48" width="195" height="84" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="632" y="69" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#713f12">STEP 3: Classify (+L / +S)</text>
      <text x="632" y="88" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#0f172a">• Temp Ca, CO₂, H₂S: <b>+1 L</b></text>
      <text x="632" y="103" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#dc2626">• Temp Mg [Mg(HCO₃)₂]: <b>+2 L</b></text>
      <text x="632" y="118" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#1d4ed8">• Perm Mg, Acids, Alum: <b>+L, +S</b></text>

      <!-- Arrow down from Step 3 to Split Buckets -->
      <polyline points="632,132 632,158 380,158 380,178" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q4-arrow)"/>

      <!-- Split Buckets -->
      <rect x="42" y="182" width="320" height="106" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="202" y="203" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#166534">LIME REQUIREMENT BUCKET (Ca(OH)₂ = 74)</text>
      <text x="202" y="223" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#0f172a">Sum = Temp Ca + 2×Temp Mg + Perm Mg</text>
      <text x="202" y="240" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#0f172a">+ CO₂ + HCl/H₂SO₄ + FeSO₄ + Al₂(SO₄)₃</text>
      <text x="202" y="257" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#166534">+ NaHCO₃ (+L) &minus; NaAlO₂ (&minus;L)</text>
      <text x="202" y="276" text-anchor="middle" font-family="Cambria Math, serif" font-size="11.5" font-weight="700" fill="#1e3a8a">Lime = (74/100) × [Sum] × V × (100 / %Purity)</text>

      <rect x="398" y="182" width="320" height="106" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="558" y="203" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#1e3a8a">SODA REQUIREMENT BUCKET (Na₂CO₃ = 106)</text>
      <text x="558" y="223" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#0f172a">Sum = Perm Ca (CaCl₂, CaSO₄) + Perm Mg</text>
      <text x="558" y="240" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" fill="#0f172a">+ HCl/H₂SO₄ + FeSO₄ + Al₂(SO₄)₃</text>
      <text x="558" y="257" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">&minus; NaHCO₃ (&minus;S because NaHCO₃ gives CO₃²⁻)</text>
      <text x="558" y="276" text-anchor="middle" font-family="Cambria Math, serif" font-size="11.5" font-weight="700" fill="#1e3a8a">Soda = (106/100) × [Sum] × V × (100 / %Purity)</text>

      <!-- Converge to Step 4 -->
      <polyline points="202,288 202,310 380,310 380,322" fill="none" stroke="#1e3a8a" stroke-width="2"/>
      <polyline points="558,288 558,310 380,310 380,322" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q4-arrow)"/>

      <rect x="130" y="326" width="500" height="58" rx="8" fill="#0f172a"/>
      <text x="380" y="349" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#ffffff">STEP 4: Unit Conversion Check</text>
      <text x="380" y="370" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" fill="#93c5fd">Answer in mg &rarr; Divide by 1,000 for Grams (g) &rarr; Divide by 1,000,000 for Kilograms (kg)</text>
    </svg>`,
    body: `
      <h3>1. Master Rules &amp; CaCO<sub>3</sub> Equivalent Table</h3>
      <p>To calculate the exact amount of <strong>Lime [Ca(OH)<sub>2</sub>, Mol. Wt. = 74]</strong> and <strong>Soda [Na<sub>2</sub>CO<sub>3</sub>, Mol. Wt. = 106]</strong>, every impurity is first converted into its <strong>CaCO<sub>3</sub> equivalent</strong>:</p>
      <div class="eq">CaCO<sub>3</sub> Equivalent (mg/L) = Weight of Impurity (mg/L) &times; [ 100 / (2 &times; Equivalent Weight of Impurity) ]</div>
      <p><strong>Golden Rule:</strong> Completely <strong>ignore</strong> non-hardness salts such as <code>NaCl, KCl, SiO<sub>2</sub>, Na<sub>2</sub>SO<sub>4</sub>, Fe<sub>2</sub>O<sub>3</sub></code> as they neither impart hardness nor react with lime or soda.</p>

      <table>
        <tr><th>Impurity</th><th>Mol. Wt.</th><th>Multiplication Factor</th><th>Lime / Soda Need</th></tr>
        <tr><td><strong>Ca(HCO<sub>3</sub>)<sub>2</sub></strong></td><td>162</td><td>100 / 162</td><td>+1 Lime</td></tr>
        <tr><td><strong>Mg(HCO<sub>3</sub>)<sub>2</sub></strong></td><td>146</td><td>100 / 146</td><td><strong>+2 Lime</strong></td></tr>
        <tr><td><strong>CaSO<sub>4</sub></strong></td><td>136</td><td>100 / 136</td><td>+1 Soda</td></tr>
        <tr><td><strong>MgSO<sub>4</sub></strong></td><td>120</td><td>100 / 120</td><td>+1 Lime, +1 Soda</td></tr>
        <tr><td><strong>CaCl<sub>2</sub></strong></td><td>111</td><td>100 / 111</td><td>+1 Soda</td></tr>
        <tr><td><strong>MgCl<sub>2</sub></strong></td><td>95</td><td>100 / 95</td><td>+1 Lime, +1 Soda</td></tr>
        <tr><td><strong>HCl</strong></td><td>36.5</td><td>100 / 73</td><td>+1 Lime, +1 Soda</td></tr>
        <tr><td><strong>H<sub>2</sub>SO<sub>4</sub></strong></td><td>98</td><td>100 / 98</td><td>+1 Lime, +1 Soda</td></tr>
        <tr><td><strong>CO<sub>2</sub></strong></td><td>44</td><td>100 / 44</td><td>+1 Lime</td></tr>
        <tr><td><strong>NaHCO<sub>3</sub></strong></td><td>84</td><td>100 / 168</td><td><strong>+1 Lime, &minus;1 Soda</strong></td></tr>
        <tr><td><strong>Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></strong> (Alum)</td><td>342</td><td>100 / 114</td><td>+1 Lime, +1 Soda</td></tr>
        <tr><td><strong>FeSO<sub>4</sub>&middot;7H<sub>2</sub>O</strong></td><td>278</td><td>100 / 278</td><td>+1 Lime, +1 Soda</td></tr>
      </table>

      <h3>2. Master Formulas</h3>
      <div class="eq">
        <strong>Lime Required</strong> = (74 / 100) &times; [ Temp Ca + 2(Temp Mg) + Perm Mg + CO<sub>2</sub> + HCl + H<sub>2</sub>SO<sub>4</sub> + FeSO<sub>4</sub> + Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + NaHCO<sub>3</sub> &minus; NaAlO<sub>2</sub> ] &times; V &times; (100 / % Purity)<br><br>
        <strong>Soda Required</strong> = (106 / 100) &times; [ Perm Ca + Perm Mg + HCl + H<sub>2</sub>SO<sub>4</sub> + FeSO<sub>4</sub> + Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> &minus; NaHCO<sub>3</sub> ] &times; V &times; (100 / % Purity)
      </div>

      <h3>3. Solved Problem 1 (GCOEA Winter 2023)</h3>
      <p><strong>Question:</strong> Calculate the amount of lime and soda required for softening <strong>10,000 litres</strong> of hard water containing: Ca(HCO<sub>3</sub>)<sub>2</sub> = 16.2 ppm, Mg(HCO<sub>3</sub>)<sub>2</sub> = 14.6 ppm, CaCl<sub>2</sub> = 22.2 ppm, MgCl<sub>2</sub> = 9.5 ppm, CaSO<sub>4</sub> = 13.6 ppm, MgSO<sub>4</sub> = 12.0 ppm.</p>
      <table>
        <tr><th>Salt</th><th>Conc. (ppm)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (mg/L)</th><th>Requirement</th></tr>
        <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>16.2</td><td>100/162</td><td>10.0</td><td>+L</td></tr>
        <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>14.6</td><td>100/146</td><td>10.0</td><td>+2L</td></tr>
        <tr><td>CaCl<sub>2</sub></td><td>22.2</td><td>100/111</td><td>20.0</td><td>+S</td></tr>
        <tr><td>MgCl<sub>2</sub></td><td>9.5</td><td>100/95</td><td>10.0</td><td>+L, +S</td></tr>
        <tr><td>CaSO<sub>4</sub></td><td>13.6</td><td>100/136</td><td>10.0</td><td>+S</td></tr>
        <tr><td>MgSO<sub>4</sub></td><td>12.0</td><td>100/120</td><td>10.0</td><td>+L, +S</td></tr>
      </table>
      <div class="eq">
        <strong>Lime</strong> = (74/100) &times; [10 + 2(10) + 10 + 10] &times; 10,000 = 0.74 &times; 50 &times; 10,000 = 370,000 mg = <strong>370 g (0.37 kg)</strong><br>
        <strong>Soda</strong> = (106/100) &times; [20 + 10 + 10 + 10] &times; 10,000 = 1.06 &times; 50 &times; 10,000 = 530,000 mg = <strong>530 g (0.53 kg)</strong>
      </div>

      <h3>4. Solved Problem 2 (GCOEA Winter 2024)</h3>
      <p><strong>Question:</strong> Water sample analysis: Ca(HCO<sub>3</sub>)<sub>2</sub> = 40.5 ppm, Mg(HCO<sub>3</sub>)<sub>2</sub> = 36.5 ppm, MgSO<sub>4</sub> = 30.0 ppm, CaSO<sub>4</sub> = 34.0 ppm, CaCl<sub>2</sub> = 27.75 ppm, NaCl = 10.0 ppm. Calculate temporary &amp; permanent hardness, and lime (84% pure) &amp; soda (92% pure) needed for <strong>20,000 litres</strong>.</p>
      <table>
        <tr><th>Salt</th><th>Conc. (ppm)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (ppm)</th><th>Requirement</th></tr>
        <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>40.5</td><td>100/162</td><td>25.0</td><td>+L (Temp)</td></tr>
        <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>36.5</td><td>100/146</td><td>25.0</td><td>+2L (Temp)</td></tr>
        <tr><td>MgSO<sub>4</sub></td><td>30.0</td><td>100/120</td><td>25.0</td><td>+L, +S (Perm)</td></tr>
        <tr><td>CaSO<sub>4</sub></td><td>34.0</td><td>100/136</td><td>25.0</td><td>+S (Perm)</td></tr>
        <tr><td>CaCl<sub>2</sub></td><td>27.75</td><td>100/111</td><td>25.0</td><td>+S (Perm)</td></tr>
        <tr><td>NaCl</td><td>10.0</td><td>&mdash;</td><td>Ignored</td><td>None</td></tr>
      </table>
      <div class="eq">
        <strong>Temporary Hardness</strong> = 25 + 25 = <strong>50 ppm</strong> &nbsp; | &nbsp; <strong>Permanent Hardness</strong> = 25 + 25 + 25 = <strong>75 ppm</strong><br>
        <strong>Lime (84% pure)</strong> = (74/100) &times; [25 + 2(25) + 25] &times; 20,000 &times; (100/84) = 1.48 kg &times; (100/84) = <strong>1.762 kg</strong><br>
        <strong>Soda (92% pure)</strong> = (106/100) &times; [25 + 25 + 25] &times; 20,000 &times; (100/92) = 1.59 kg &times; (100/92) = <strong>1.728 kg</strong>
      </div>

      <h3>5. Solved Problem 3 (GCOEA Winter 2025 / Assignment Q6)</h3>
      <p><strong>Question:</strong> Calculate 90% pure lime and 98% pure soda required for <strong>1,000,000 litres (10<sup>6</sup> L)</strong> of water containing: Ca(HCO<sub>3</sub>)<sub>2</sub> = 81 mg/L, CaCl<sub>2</sub> = 33.3 mg/L, NaHCO<sub>3</sub> = 91.5 mg/L, MgCl<sub>2</sub> = 37.5 mg/L, Mg(HCO<sub>3</sub>)<sub>2</sub> = 146 mg/L, plus coagulant Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> = 17.1 mg/L.</p>
      <div class="eq">
        <strong>Special Reactions:</strong><br>
        2NaHCO<sub>3</sub> + Ca(OH)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>CO<sub>3</sub> + 2H<sub>2</sub>O &nbsp; <em>(Consumes +1 L eq., Generates &minus;1 S eq.)</em><br>
        Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3Ca(OH)<sub>2</sub> &rarr; 2Al(OH)<sub>3</sub>&darr; + 3CaSO<sub>4</sub> &nbsp; <em>(Consumes +1 L eq., Generates +1 S eq.)</em>
      </div>
      <table>
        <tr><th>Salt</th><th>Conc. (mg/L)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (mg/L)</th><th>Requirement</th></tr>
        <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>81.0</td><td>100/162</td><td>50.00</td><td>+L</td></tr>
        <tr><td>CaCl<sub>2</sub></td><td>33.3</td><td>100/111</td><td>30.00</td><td>+S</td></tr>
        <tr><td>NaHCO<sub>3</sub></td><td>91.5</td><td>100/168</td><td>54.46</td><td><strong>+L, &minus;S</strong></td></tr>
        <tr><td>MgCl<sub>2</sub></td><td>37.5</td><td>100/95</td><td>39.47</td><td>+L, +S</td></tr>
        <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>146.0</td><td>100/146</td><td>100.00</td><td>+2L</td></tr>
        <tr><td>Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></td><td>17.1</td><td>100/114</td><td>15.00</td><td>+L, +S</td></tr>
      </table>
      <div class="eq">
        <strong>Lime (90% pure)</strong> = (74/100) &times; [50 + 2(100) + 39.47 + 54.46 + 15] &times; 10<sup>6</sup> &times; (100/90)<br>
        &nbsp;&nbsp;= 0.74 &times; 358.93 &times; 10<sup>6</sup> mg &times; (100/90) = 265.61 kg &times; (100/90) = <strong>295.12 kg</strong><br><br>
        <strong>Soda (98% pure)</strong> = (106/100) &times; [30 + 39.47 + 15 &minus; 54.46] &times; 10<sup>6</sup> &times; (100/98)<br>
        &nbsp;&nbsp;= 1.06 &times; 30.01 &times; 10<sup>6</sup> mg &times; (100/98) = 31.81 kg &times; (100/98) = <strong>32.46 kg</strong>
      </div>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("74 Lime, 106 Soda — Double Temp Mg!"):</strong><br>
    <b>1.</b> Never multiply Ca(HCO<sub>3</sub>)<sub>2</sub> by 2; ONLY double <b>Mg(HCO<sub>3</sub>)<sub>2</sub></b>!<br>
    <b>2.</b> <b>NaHCO<sub>3</sub></b> = <b>+L, &minus;S</b> (factor <code>100/168</code>).<br>
    <b>3.</b> <b>Alum Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></b> = <b>+L, +S</b> (factor <code>100/114</code>).`
  },
  {
    id: 5,
    unit: 'Unit 1',
    code: 'U1-Q5',
    title: 'Boiler Feed Water & Boiler Troubles (Scale, Sludge, Corrosion, Caustic Embrittlement, Priming & Foaming)',
    keywords: 'boiler feed water troubles scale sludge boiler corrosion hydrazine sodium sulphite MgCl2 hydrolysis caustic embrittlement sodium ferrate priming foaming',
    cap: 'Fig. 1.5: (A) Boiler Drum showing Scale & Sludge Formation; (B) Riveted Boiler Joint showing Caustic Embrittlement (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q5-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q5-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.4"/>
        </pattern>
        <pattern id="q5-sludge" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#475569"/><circle cx="6" cy="5" r="1.3" fill="#334155"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <line x1="382" y1="16" x2="382" y2="414" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

      <!-- PANEL A: BOILER DRUM CROSS-SECTION -->
      <text x="190" y="24" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">(A) BOILER DRUM: SCALE &amp; SLUDGE</text>

      <!-- Steam Outlet + Valve -->
      <line x1="190" y1="44" x2="190" y2="86" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="184,56 196,68 196,56 184,68" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="190" y1="62" x2="205" y2="62" stroke="#0f172a" stroke-width="1.4"/><line x1="205" y1="56" x2="205" y2="68" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="190" y1="52" x2="190" y2="34" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#q5-arrow)"/>
      <text x="216" y="45" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#1e3a8a">Steam Outlet</text>

      <!-- Hatched Drum Shell -->
      <rect x="64" y="86" width="252" height="238" rx="46" fill="url(#q5-hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="74" y="96" width="232" height="218" rx="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>

      <!-- Water Body & Steam Space -->
      <path d="M 74 168 Q 98 163 122 168 T 170 168 T 218 168 T 266 168 T 306 168 L 306 276 Q 306 314 268 314 L 112 314 Q 74 314 74 276 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="190" y="136" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#475569">Steam Space</text>

      <!-- Hard Rough Scale Crust on Heated Lower Side Walls -->
      <path d="M 74 195 L 82 205 L 78 220 L 86 235 L 81 255 L 90 278 L 112 308 L 138 314 L 112 314 Q 74 314 74 276 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
      <path d="M 306 195 L 298 205 L 302 220 L 294 235 L 299 255 L 290 278 L 268 308 L 242 314 L 268 314 Q 306 314 306 276 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>

      <!-- Loose Stippled Sludge at Bottom -->
      <path d="M 135 314 Q 160 282 190 284 Q 220 282 245 314 Z" fill="url(#q5-sludge)" stroke="#334155" stroke-width="1.2"/>

      <!-- Blow-Down Valve at Bottom -->
      <line x1="190" y1="324" x2="190" y2="380" stroke="#0f172a" stroke-width="2.2"/>
      <polygon points="184,344 196,356 196,344 184,356" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <line x1="190" y1="350" x2="204" y2="350" stroke="#0f172a" stroke-width="1.4"/><line x1="204" y1="344" x2="204" y2="356" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="190" y1="380" x2="190" y2="394" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q5-arrow)"/>
      <text x="190" y="410" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">Blow-Down Valve</text>

      <!-- Furnace Flame Heat under Boiler -->
      <path d="M 102 365 Q 110 338 118 365 Q 126 336 134 365 Q 142 340 150 365" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <path d="M 230 365 Q 238 338 246 365 Q 254 336 262 365 Q 270 340 278 365" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <text x="126" y="382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">Furnace Heat</text>
      <text x="254" y="382" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">Overheating Risk</text>

      <!-- Leader Lines Panel A -->
      <line x1="84" y1="248" x2="54" y2="238" stroke="#475569" stroke-width="1"/>
      <text x="10" y="232" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Hard Scale</text>
      <text x="10" y="245" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" fill="#475569">(CaSO₄, SiO₂)</text>

      <line x1="205" y1="296" x2="296" y2="296" stroke="#475569" stroke-width="1"/>
      <text x="300" y="295" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Loose Sludge</text>
      <text x="300" y="308" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" fill="#475569">(MgCO₃, CaCl₂)</text>

      <!-- PANEL B: RIVETED JOINT (CAUSTIC EMBRITTLEMENT) -->
      <text x="572" y="24" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">(B) CAUSTIC EMBRITTLEMENT AT RIVET</text>

      <!-- Two Overlapping Steel Plates -->
      <rect x="415" y="198" width="208" height="44" fill="url(#q5-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="462" y="242" width="265" height="44" fill="url(#q5-hatch)" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Heavy Rivet -->
      <path d="M 498 198 C 498 178, 540 178, 540 198 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="506" y="198" width="26" height="88" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M 498 286 C 498 306, 540 306, 540 286 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Stress Contour Lines -->
      <path d="M 488 210 Q 478 220 488 232" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>
      <path d="M 550 250 Q 560 262 550 274" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="3,2"/>

      <!-- Capillary Hairline Crack with Conc. NaOH (Anode) -->
      <polyline points="552,242 560,254 554,268 564,282" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <text x="536" y="316" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">Hairline Crack (ANODE)</text>
      <text x="536" y="330" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" fill="#475569">Stressed Fe in Conc. NaOH</text>

      <!-- Unstressed Plate Cathode -->
      <text x="665" y="268" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#1e3a8a">Unstressed Plate</text>
      <text x="665" y="281" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10" font-weight="700" fill="#1e3a8a">(CATHODE)</text>

      <!-- Magnified Grain Boundary Inset -->
      <line x1="560" y1="252" x2="606" y2="174" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,3"/>
      <circle cx="655" cy="128" r="64" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <!-- Polygonal Grains + Intergranular Crack -->
      <polygon points="615,105 645,88 662,115 636,132" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
      <polygon points="645,88 686,95 696,125 662,115" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
      <polygon points="612,140 636,132 652,164 624,168" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
      <polygon points="662,115 696,125 688,162 652,164" fill="#f1f5f9" stroke="#64748b" stroke-width="1.2"/>
      <polyline points="645,88 662,115 652,164" fill="none" stroke="#dc2626" stroke-width="2.5"/>
      <text x="655" y="54" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#dc2626">Magnified Grain Cracking</text>

      <!-- Reaction box at bottom right -->
      <rect x="408" y="346" width="334" height="62" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
      <text x="575" y="365" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#991b1b">Na₂CO₃ + H₂O &rarr; 2NaOH + CO₂</text>
      <text x="575" y="383" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Fe + 2OH⁻ &rarr; FeO₂²⁻ (Na₂FeO₂) + 2H⁺</text>
      <text x="575" y="399" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="9.5" fill="#475569">Intergranular brittle fracture of riveted boiler steel</text>
    </svg>`,
    body: `
      <h3>1. Boiler Feed Water Requirements</h3>
      <p>Water fed into steam-generating boilers must meet strict chemical limits to prevent corrosion, scaling, and explosion:</p>
      <ul>
        <li><strong>Hardness:</strong> &lt; 0.2 ppm (for high-pressure boilers)</li>
        <li><strong>Caustic Alkalinity (due to OH<sup>&minus;</sup>):</strong> 0.15 – 0.45 ppm</li>
        <li><strong>Soda Alkalinity (due to Na<sub>2</sub>CO<sub>3</sub>):</strong> 0.45 – 1.0 ppm</li>
        <li>Free from dissolved O<sub>2</sub>, CO<sub>2</sub>, suspended solids, and oil/grease.</li>
      </ul>

      <h3>2. Boiler Trouble 1: Scale &amp; Sludge Formation</h3>
      <p>When boiler water evaporates continuously, dissolved salts exceed their solubility product and precipitate either as soft loose suspensions (<strong>Sludge</strong>) or hard adherent crusts (<strong>Scale</strong>).</p>
      <table>
        <tr><th>Property</th><th>Sludge</th><th>Scale</th></tr>
        <tr><td><strong>Nature</strong></td><td>Soft, loose, slimy, non-adherent suspension</td><td>Hard, dense, tenacious crust firmly stuck to inner walls</td></tr>
        <tr><td><strong>Forming Salts</strong></td><td>Salts more soluble in hot water: <code>MgCO<sub>3</sub>, MgCl<sub>2</sub>, CaCl<sub>2</sub>, MgSO<sub>4</sub></code></td><td><code>Ca(HCO<sub>3</sub>)<sub>2</sub>, CaSO<sub>4</sub>, Mg(OH)<sub>2</sub>, CaSiO<sub>3</sub></code></td></tr>
        <tr><td><strong>Heat Conductivity</strong></td><td>Poor conductor (moderate impact)</td><td>Extremely poor thermal insulator (severe overheating)</td></tr>
        <tr><td><strong>Removal</strong></td><td>Easily flushed out via bottom <strong>blow-down valve</strong></td><td>Hard to remove; needs chiseling, thermal shock, or acid wash</td></tr>
      </table>
      <h4>Four Causes of Scale Formation:</h4>
      <ol>
        <li><strong>Decomposition of Calcium Bicarbonate:</strong> <code>Ca(HCO<sub>3</sub>)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr;</code> (forms soft scale in low-P, hard scale in high-P boilers).</li>
        <li><strong>Inverse Solubility of CaSO<sub>4</sub>:</strong> Solubility of CaSO<sub>4</sub> drops sharply above 140 &deg;C (3200 ppm at 15 &deg;C to 27 ppm at 320 &deg;C), precipitating a glassy, stubborn scale.</li>
        <li><strong>Hydrolysis of Magnesium Salts:</strong> <code>MgCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Mg(OH)<sub>2</sub>&darr; + 2HCl</code> forms soft scale plus corrosive acid.</li>
        <li><strong>Presence of Silica (SiO<sub>2</sub>):</strong> Even trace silica forms rock-hard calcium/magnesium silicate scales (<code>CaSiO<sub>3</sub>, MgSiO<sub>3</sub></code>).</li>
      </ol>
      <p><strong>Disadvantages of Scale:</strong> (1) <strong>Wastage of fuel</strong> (up to 10–15% extra fuel for 2 mm scale); (2) <strong>Overheating &amp; lower safety</strong> (boiler steel softens above 500 &deg;C); (3) <strong>Loss of efficiency</strong>; (4) <strong>Danger of explosion</strong> when cracked scale suddenly exposes red-hot steel to water, causing instant steam pressure surge.</p>

      <h3>3. Boiler Trouble 2: Boiler Corrosion</h3>
      <p>Decay of boiler iron plates via chemical/electrochemical attack caused by three agents:</p>
      <ul>
        <li><strong>Dissolved Oxygen (O<sub>2</sub>):</strong> Oxidizes iron into rust (<code>4Fe + 2H<sub>2</sub>O + 3O<sub>2</sub> &rarr; 4Fe(OH)<sub>3</sub></code>). <em>Removal:</em> Mechanical deaeration or chemical scavengers like <strong>Hydrazine</strong> (ideal, zero solids) or Sodium Sulphite:
          <div class="eq">
            N<sub>2</sub>H<sub>4</sub> + O<sub>2</sub> &rarr; N<sub>2</sub>&uarr; + 2H<sub>2</sub>O <br>
            2Na<sub>2</sub>SO<sub>3</sub> + O<sub>2</sub> &rarr; 2Na<sub>2</sub>SO<sub>4</sub>
          </div>
        </li>
        <li><strong>Dissolved Carbon Dioxide (CO<sub>2</sub>):</strong> Forms weak corrosive carbonic acid (<code>CO<sub>2</sub> + H<sub>2</sub>O &rarr; H<sub>2</sub>CO<sub>3</sub></code>). <em>Removal:</em> Mechanical deaeration or neutralizing with calculated ammonium hydroxide:
          <div class="eq">2NH<sub>4</sub>OH + CO<sub>2</sub> &rarr; (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O</div>
        </li>
        <li><strong>Acids from MgCl<sub>2</sub> Hydrolysis:</strong> Liberates HCl in an autocatalytic cyclic chain reaction where a small amount of MgCl<sub>2</sub> corrodes huge amounts of iron:
          <div class="eq">
            MgCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Mg(OH)<sub>2</sub>&darr; + 2HCl <br>
            Fe + 2HCl &rarr; FeCl<sub>2</sub> + H<sub>2</sub>&uarr; <br>
            FeCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Fe(OH)<sub>2</sub>&darr; + 2HCl (regenerated!)
          </div>
        </li>
      </ul>

      <h3>4. Boiler Trouble 3: Caustic Embrittlement</h3>
      <p><strong>Caustic embrittlement</strong> is intergranular brittle cracking of stressed boiler plates (at rivets, bends, and joints) caused by highly concentrated caustic soda (NaOH). In high-pressure boilers, residual <code>Na<sub>2</sub>CO<sub>3</sub></code> from Lime-Soda softening hydrolyzes:</p>
      <div class="eq">Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O &rarr; 2NaOH + CO<sub>2</sub>&uarr;</div>
      <p>NaOH seeps into microscopic hairline cracks by capillary action and concentrates to 10–20% as water evaporates, setting up a concentration cell: <strong>Stressed Iron in conc. NaOH = Anode</strong> vs. <strong>Unstressed Plate in dil. NaOH = Cathode</strong>. Iron dissolves as soluble <strong>Sodium Ferrate (Na<sub>2</sub>FeO<sub>2</sub>)</strong> along grain boundaries:</p>
      <div class="eq">Fe + 2NaOH &rarr; Na<sub>2</sub>FeO<sub>2</sub> + H<sub>2</sub>&uarr; &nbsp;&nbsp; (Fe + 2OH<sup>&minus;</sup> &rarr; FeO<sub>2</sub><sup>2&minus;</sup> + 2H<sup>+</sup>)</div>
      <p><strong>Prevention (3 Methods):</strong> (1) Use <strong>Sodium Phosphate (Na<sub>3</sub>PO<sub>4</sub>)</strong> instead of Na<sub>2</sub>CO<sub>3</sub> for softening; (2) Add <strong>Tannin or Lignin</strong> (blocks hairline cracks); (3) Maintain <code>Na<sub>2</sub>SO<sub>4</sub> / NaOH</code> ratio &gt; 1:1 to 3:1 (or add <strong>NaNO<sub>3</sub></strong>) to seal fissures with protective sulphate film.</p>

      <h3>5. Boiler Trouble 4: Priming &amp; Foaming</h3>
      <ul>
        <li><strong>Priming (Wet Steam Carryover):</strong> Formation of wet steam containing liquid water droplets due to high water level, sudden steam demand, excessive boiling velocity, or improper boiler design. <em>Disadvantage:</em> Corrodes turbine blades and deposits salts inside superheaters. <em>Prevention:</em> Maintain proper water level, fit mechanical steam purifiers, avoid sudden load surges.</li>
        <li><strong>Foaming:</strong> Formation of persistent foam bubbles on the water surface due to oil, grease, soaps, or finely divided sludge stabilizing the liquid film. <em>Disadvantage:</em> Leads to priming and false water-gauge readings. <em>Prevention:</em> Add anti-foaming agents like <strong>castor oil</strong> or synthetic polyamides, and remove oil via coagulation with ferrous sulphate/sodium aluminate.</li>
      </ul>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("4 Boiler Troubles = S-C-C-P"):</strong><br>
    <b>S</b> = Scale &amp; Sludge (Soft = Sludge; Hard = Scale)<br>
    <b>C</b> = Corrosion (O<sub>2</sub> &rarr; Hydrazine N<sub>2</sub>H<sub>4</sub>; CO<sub>2</sub> &rarr; NH<sub>4</sub>OH; MgCl<sub>2</sub> &rarr; Cyclic HCl)<br>
    <b>C</b> = Caustic Embrittlement (NaOH in rivets &rarr; Na<sub>2</sub>FeO<sub>2</sub>; Stop with Na<sub>3</sub>PO<sub>4</sub>/Tannin/Na<sub>2</sub>SO<sub>4</sub>)<br>
    <b>P</b> = Priming (wet steam) &amp; Foaming (oil bubbles &rarr; Castor oil!).`
  },
  {
    id: 6,
    unit: 'Unit 1',
    code: 'U1-Q6',
    title: 'Internal Treatment Methods for Boiler Feed Water (Phosphate, Carbonate, Calgon & Colloidal)',
    keywords: 'internal treatment conditioning phosphate Na3PO4 Na2HPO4 NaH2PO4 carbonate Na2CO3 calgon sodium hexametaphosphate colloidal tannin agar',
    cap: 'Fig. 1.6: Comparison of the Four Internal Conditioning Mechanisms Inside a Boiler Drum (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q6-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">INTERNAL BOILER WATER TREATMENT MECHANISMS</text>

      <!-- Quadrant 1: Phosphate Conditioning -->
      <rect x="24" y="38" width="346" height="174" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="197" y="58" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a">1. PHOSPHATE CONDITIONING (High Pressure)</text>
      <circle cx="82" cy="94" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/><text x="82" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Ca²⁺</text>
      <text x="112" y="98" font-size="12" font-weight="700">+</text>
      <rect x="128" y="80" width="66" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/><text x="161" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Na₃PO₄</text>
      <line x1="200" y1="94" x2="232" y2="94" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q6-arrow)"/>
      <ellipse cx="292" cy="98" rx="52" ry="18" fill="#ffffff" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="292" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Ca₃(PO₄)₂</text>
      <text x="292" y="109" text-anchor="middle" font-size="9.5" fill="#475569">Soft Sludge</text>
      <line x1="292" y1="118" x2="292" y2="145" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q6-arrow)"/>
      <text x="292" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Blow-Down</text>
      <rect x="36" y="168" width="322" height="34" rx="4" fill="#ffffff" stroke="#93c5fd" stroke-width="1"/>
      <text x="197" y="182" text-anchor="middle" font-size="9.8" font-weight="600" fill="#0f172a">pH Control: Acidic &rarr; Na₃PO₄ | Neutral &rarr; Na₂HPO₄ | Alkaline &rarr; NaH₂PO₄</text>
      <text x="197" y="196" text-anchor="middle" font-size="9.5" fill="#475569">Prevents scale AND avoids NaOH caustic embrittlement</text>

      <!-- Quadrant 2: Carbonate Conditioning -->
      <rect x="390" y="38" width="346" height="174" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/>
      <text x="563" y="58" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a">2. CARBONATE CONDITIONING (Low Pressure)</text>
      <rect x="412" y="80" width="66" height="28" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.3"/><text x="445" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">CaSO₄</text>
      <text x="490" y="98" font-size="12" font-weight="700">+</text>
      <rect x="504" y="80" width="66" height="28" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.3"/><text x="537" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Na₂CO₃</text>
      <line x1="576" y1="94" x2="606" y2="94" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q6-arrow)"/>
      <ellipse cx="666" cy="98" rx="50" ry="18" fill="#ffffff" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,2"/>
      <text x="666" y="96" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">CaCO₃&darr;</text>
      <text x="666" y="109" text-anchor="middle" font-size="9.5" fill="#475569">Loose Sludge</text>
      <line x1="666" y1="118" x2="666" y2="145" stroke="#1e3a8a" stroke-width="1.5" marker-end="url(#q6-arrow)"/>
      <text x="666" y="159" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Blow-Down</text>
      <rect x="402" y="168" width="322" height="34" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
      <text x="563" y="182" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">WARNING: Avoid in High-Pressure Boilers!</text>
      <text x="563" y="196" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Na₂CO₃ + H₂O &rarr; 2NaOH + CO₂ (Causes Caustic Embrittlement)</text>

      <!-- Quadrant 3: Calgon Conditioning -->
      <rect x="24" y="226" width="346" height="178" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
      <text x="197" y="246" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#166534">3. CALGON CONDITIONING (Soluble Complex)</text>
      <text x="197" y="264" text-anchor="middle" font-size="10.2" font-weight="600" fill="#0f172a">Sodium Hexametaphosphate: Na₂[Na₄(PO₃)₆]</text>
      <!-- Hexagonal ring encapsulating Ca2+ -->
      <polygon points="197,276 235,292 235,326 197,342 159,326 159,292" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <circle cx="197" cy="309" r="15" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.6"/>
      <text x="197" y="313" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Ca²⁺</text>
      <text x="90" y="305" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">[Ca₂(PO₃)₆]²⁻</text>
      <text x="90" y="319" text-anchor="middle" font-size="9.2" fill="#475569">Chelate Ring</text>
      <text x="302" y="305" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">ZERO Sludge!</text>
      <text x="302" y="319" text-anchor="middle" font-size="9.2" fill="#475569">Fully Soluble</text>
      <rect x="36" y="354" width="322" height="38" rx="4" fill="#ffffff" stroke="#86efac" stroke-width="1"/>
      <text x="197" y="370" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">2CaSO₄ + Na₂[Na₄(PO₃)₆] &rarr; Na₂[Ca₂(PO₃)₆] + 2Na₂SO₄</text>
      <text x="197" y="384" text-anchor="middle" font-size="9.5" fill="#166534">Dissolves even existing CaSO₄ scale smoothly</text>

      <!-- Quadrant 4: Colloidal Conditioning -->
      <rect x="390" y="226" width="346" height="178" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="563" y="246" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="700" fill="#713f12">4. COLLOIDAL CONDITIONING (Low Pressure)</text>
      <text x="563" y="264" text-anchor="middle" font-size="10.2" font-weight="600" fill="#0f172a">Additives: Tannin, Agar-Agar, Kerosene, Glue</text>
      <!-- Coated crystals -->
      <circle cx="485" cy="310" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="5,2"/>
      <polygon points="485,296 497,310 485,324 473,310" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <circle cx="563" cy="310" r="24" fill="#fef08a" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="5,2"/>
      <polygon points="563,296 575,310 563,324 551,310" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="600" y1="310" x2="635" y2="310" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q6-arrow)"/>
      <text x="684" y="306" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Non-Sticky</text>
      <text x="684" y="320" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Blow-Down</text>
      <rect x="402" y="354" width="322" height="38" rx="4" fill="#ffffff" stroke="#fde047" stroke-width="1"/>
      <text x="563" y="370" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">Protective organic sheath coats CaCO₃ / CaSO₄ nuclei</text>
      <text x="563" y="384" text-anchor="middle" font-size="9.5" fill="#713f12">Prevents crystal interlocking onto heated boiler tubes</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Two Fundamental Principles</h3>
      <p><strong>Internal Treatment (Boiler Water Conditioning)</strong> is the addition of specific chemicals directly inside the boiler water either after external softening or to treat residual hardness directly in the boiler drum.</p>
      <p>It operates on two complementary principles: (a) <strong>Precipitating scale-forming ions</strong> as soft, loose, non-adherent sludge removable by blow-down, or (b) <strong>Converting hardness cations into stable soluble complexes</strong> so they never precipitate.</p>

      <h3>2. Phosphate Conditioning (For High-Pressure Boilers)</h3>
      <p>Used in high-pressure boilers because phosphate ions convert hard scale-forming Ca<sup>2+</sup> salts into soft, non-adherent sludge of tricalcium phosphate [<code>Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub></code>], without producing corrosive free NaOH:</p>
      <div class="eq">3CaCl<sub>2</sub> + 2Na<sub>3</sub>PO<sub>4</sub> &rarr; Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>&darr; (Soft sludge) + 6NaCl</div>
      <p>Three sodium phosphates are chosen strictly according to the incoming boiler water pH (target optimum boiler pH = 9.5–10.5):</p>
      <ul>
        <li><strong>Trisodium Phosphate (<code>Na<sub>3</sub>PO<sub>4</sub></code>):</strong> Strongly alkaline; used when boiler water is <strong>too acidic</strong>.</li>
        <li><strong>Disodium Hydrogen Phosphate (<code>Na<sub>2</sub>HPO<sub>4</sub></code>):</strong> Slightly alkaline; used when boiler water is <strong>weakly acidic or neutral</strong>.</li>
        <li><strong>Monosodium Dihydrogen Phosphate (<code>NaH<sub>2</sub>PO<sub>4</sub></code>):</strong> Slightly acidic; used when boiler water is <strong>too alkaline</strong> (neutralizes excess NaOH).</li>
      </ul>

      <h3>3. Carbonate Conditioning (For Low-Pressure Boilers)</h3>
      <p>In low-pressure boilers, addition of sodium carbonate (<code>Na<sub>2</sub>CO<sub>3</sub></code>) increases carbonate ion concentration so that the ionic product exceeds the solubility product of CaCO<sub>3</sub> rather than CaSO<sub>4</sub>, precipitating loose CaCO<sub>3</sub> sludge instead of tenacious CaSO<sub>4</sub> scale:</p>
      <div class="eq">CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; (Loose sludge) + Na<sub>2</sub>SO<sub>4</sub></div>
      <p><strong>Why Avoided in High-Pressure Boilers:</strong> Above ~15 bar, excess <code>Na<sub>2</sub>CO<sub>3</sub></code> hydrolyzes to corrosive NaOH (<code>Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O &rarr; 2NaOH + CO<sub>2</sub></code>), inducing severe <strong>caustic embrittlement</strong> and CO<sub>2</sub> corrosion.</p>

      <h3>4. Calgon Conditioning</h3>
      <p><strong>Calgon</strong> is the trade name for <strong>Sodium Hexametaphosphate [<code>Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>]</code>]</strong>. Unlike phosphate or carbonate conditioning, Calgon forms <em>zero sludge</em>; instead, it reacts with CaSO<sub>4</sub> to sequester Ca<sup>2+</sup> ions inside a highly stable, water-soluble coordination complex:</p>
      <div class="eq">
        Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>] &harr; 2Na<sup>+</sup> + [Na<sub>4</sub>P<sub>6</sub>O<sub>18</sub>]<sup>2&minus;</sup><br>
        2CaSO<sub>4</sub> + Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>] &rarr; Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>] (Soluble complex) + 2Na<sub>2</sub>SO<sub>4</sub>
      </div>
      <p>Because it keeps calcium completely dissolved, it prevents scale formation and can even gently dissolve pre-existing CaSO<sub>4</sub> scale.</p>

      <h3>5. Colloidal Conditioning (For Low-Pressure Boilers)</h3>
      <p>Organic protective colloids—such as <strong>tannin, agar-agar, kerosene, starch, or glue</strong>—are added to low-pressure boilers. As scale-forming crystals (<code>CaCO<sub>3</sub>, CaSO<sub>4</sub></code>) begin nucleating, the colloidal macromolecules adsorb around each micro-crystal, forming a slippery protective coating that stops crystals from interlocking onto hot metal walls. The coated non-sticky particles remain suspended and are easily blown down.</p>

      <h3>6. Practical Boiler Troubleshooting &amp; Summary Comparison</h3>
      <p>In industrial boiler plants, internal treatment is always paired with scheduled bottom <strong>blow-down</strong> (discharging concentrated sludge water) and continuous <strong>TDS/pH monitoring</strong>. Maintaining excess phosphate (20–50 ppm PO<sub>4</sub><sup>3&minus;</sup>) guards against sudden condenser cooling-water leaks, while keeping boiler water pH strictly between 9.5 and 10.5 prevents both acidic corrosion and caustic embrittlement. Carbonate conditioning is restricted strictly to low-pressure shell boilers (&lt;15 bar), whereas Calgon and Phosphate dominate modern water-tube power boilers.</p>
      <table>
        <tr><th>Method</th><th>Reagent Used</th><th>Operating Pressure</th><th>Mechanism &amp; Product</th></tr>
        <tr><td><strong>Phosphate</strong></td><td>Na<sub>3</sub>PO<sub>4</sub> / Na<sub>2</sub>HPO<sub>4</sub> / NaH<sub>2</sub>PO<sub>4</sub></td><td>High-pressure boilers</td><td>Converts Ca<sup>2+</sup> &rarr; soft Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> sludge</td></tr>
        <tr><td><strong>Carbonate</strong></td><td>Sodium carbonate (Na<sub>2</sub>CO<sub>3</sub>)</td><td>Low-pressure boilers only</td><td>Converts CaSO<sub>4</sub> &rarr; loose CaCO<sub>3</sub> sludge</td></tr>
        <tr><td><strong>Calgon</strong></td><td>Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>]</td><td>Medium &amp; high pressure</td><td>Chelates Ca<sup>2+</sup> into soluble Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>]</td></tr>
        <tr><td><strong>Colloidal</strong></td><td>Tannin, Agar-agar, Glue, Kerosene</td><td>Low-pressure boilers</td><td>Protective coating prevents crystal adhesion</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("P-C-C-C"):</strong><br>
    <b>P</b>hosphate = <b>P</b>owerful High-P boilers (soft Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> sludge + pH match).<br>
    <b>C</b>arbonate = Low-P boilers (CaCO<sub>3</sub> sludge; never High-P!).<br>
    <b>C</b>algon = <b>C</b>omplex soluble ring (Zero sludge!).<br>
    <b>C</b>olloidal = <b>C</b>oating (Tannin/Agar-agar shields crystals).`
  },
  {
    id: 7,
    unit: 'Unit 1',
    code: 'U1-Q7',
    title: 'Break-Point Chlorination: Chemistry, Four Zones, Curve & Advantages',
    keywords: 'break-point chlorination disinfection HOCl chloramines NH2Cl NHCl2 NCl3 chlorine demand residual curve',
    cap: 'Fig. 1.7: Break-Point Chlorination Curve showing All Four Zones and Chlorine Demand (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q7-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
        </marker>
        <marker id="q7-redarrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="22" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">BREAK-POINT CHLORINATION CURVE (FOUR REACTION ZONES)</text>

      <!-- Axes -->
      <line x1="95" y1="330" x2="700" y2="330" stroke="#0f172a" stroke-width="2" marker-end="url(#q7-arrow)"/>
      <line x1="95" y1="330" x2="95" y2="45" stroke="#0f172a" stroke-width="2" marker-end="url(#q7-arrow)"/>
      <text x="398" y="405" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">Applied Chlorine Dosage (mg/L) &rarr;</text>
      <text x="36" y="190" text-anchor="middle" transform="rotate(-90 36 190)" font-family="Segoe UI, Arial, sans-serif" font-size="12" font-weight="700" fill="#0f172a">Residual Chlorine (mg/L) &rarr;</text>

      <!-- Vertical Zone Dividers -->
      <line x1="195" y1="55" x2="195" y2="330" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,4"/>
      <line x1="335" y1="55" x2="335" y2="330" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,4"/>
      <line x1="475" y1="55" x2="475" y2="330" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="5,4"/>

      <!-- 45-degree Zero Chlorine Demand Line -->
      <line x1="95" y1="330" x2="375" y2="50" stroke="#64748b" stroke-width="1.5" stroke-dasharray="6,4"/>
      <text x="275" y="108" transform="rotate(-45 275 108)" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#475569">Zero Chlorine Demand Line (Theoretical 45°)</text>

      <!-- Main Chlorination Curve A -> B -> C -> D -> E -->
      <path d="M 95 330 L 195 330 Q 265 250 335 170 Q 405 225 475 276 L 665 86" fill="none" stroke="#1d4ed8" stroke-width="3"/>

      <!-- Key Points A, B, C, D, E -->
      <circle cx="95" cy="330" r="4" fill="#0f172a"/><text x="82" y="344" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
      <circle cx="195" cy="330" r="4" fill="#0f172a"/><text x="195" y="345" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">B</text>
      <circle cx="335" cy="170" r="4.5" fill="#1d4ed8"/><text x="335" y="158" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">C (Peak: Chloramines)</text>
      <circle cx="475" cy="276" r="9" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="475" cy="276" r="3.5" fill="#dc2626"/>
      <text x="492" y="294" font-size="11.5" font-weight="700" fill="#dc2626">D (Break-Point)</text>
      <circle cx="665" cy="86" r="4" fill="#16a34a"/><text x="676" y="88" font-size="11.5" font-weight="700" fill="#166534">E</text>

      <!-- Double-headed Chlorine Demand Arrow -->
      <line x1="475" y1="70" x2="475" y2="263" stroke="#dc2626" stroke-width="1.5" marker-start="url(#q7-redarrow)" marker-end="url(#q7-redarrow)"/>
      <line x1="375" y1="50" x2="485" y2="50" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
      <rect x="482" y="142" width="118" height="32" rx="4" fill="#fef2f2" stroke="#fca5a5" stroke-width="1"/>
      <text x="541" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Chlorine Demand</text>
      <text x="541" y="169" text-anchor="middle" font-size="9.5" fill="#7f1d1d">(Applied &minus; Residual)</text>

      <!-- Free Residual Annotation along D->E -->
      <text x="598" y="132" transform="rotate(-45 598 132)" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="700" fill="#166534">Free HOCl + OCl⁻ (Slope = 45°)</text>

      <!-- Bottom Bracket Annotations for Zones 1 to 4 -->
      <path d="M 98 352 L 98 360 L 192 360 L 192 352" fill="none" stroke="#0f172a" stroke-width="1.3"/>
      <text x="145" y="374" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Zone 1 (A&rarr;B)</text>
      <text x="145" y="387" text-anchor="middle" font-size="9.2" fill="#475569">Fe²⁺, H₂S Oxidized</text>

      <path d="M 198 352 L 198 360 L 332 360 L 332 352" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="265" y="374" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Zone 2 (B&rarr;C)</text>
      <text x="265" y="387" text-anchor="middle" font-size="9.2" fill="#475569">NH₂Cl Formed</text>

      <path d="M 338 352 L 338 360 L 472 360 L 472 352" fill="none" stroke="#dc2626" stroke-width="1.3"/>
      <text x="405" y="374" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Zone 3 (C&rarr;D)</text>
      <text x="405" y="387" text-anchor="middle" font-size="9.2" fill="#475569">Chloramines Destroyed</text>

      <path d="M 478 352 L 478 360 L 665 360 L 665 352" fill="none" stroke="#16a34a" stroke-width="1.3"/>
      <text x="571" y="374" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Zone 4 (D&rarr;E)</text>
      <text x="571" y="387" text-anchor="middle" font-size="9.2" fill="#475569">Free Residual Disinfection</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Disinfection Chemistry</h3>
      <p><strong>Break-Point Chlorination</strong> is the controlled addition of sufficient chlorine to municipal or industrial water so that all reducing impurities, ammonia, organic matter, and pathogenic microorganisms are completely oxidized, leaving a slight excess of <strong>free available residual chlorine (0.2–0.5 mg/L)</strong> to protect water during distribution.</p>
      <p>When chlorine dissolves in water, it hydrolyzes into hypochlorous acid (<code>HOCl</code>) and hydrochloric acid. <code>HOCl</code> is ~80 times more potent than hypochlorite ion (<code>OCl<sup>&minus;</sup></code>) because its neutral molecule rapidly penetrates bacterial cell walls and inactivates vital metabolic enzymes:</p>
      <div class="eq">
        Cl<sub>2</sub> + H<sub>2</sub>O &rarr; HOCl + HCl <br>
        HOCl &harr; H<sup>+</sup> + OCl<sup>&minus;</sup> &nbsp;&nbsp; (Optimum disinfection pH = 5.5–7.5)
      </div>

      <h3>2. Detailed Explanation of All Four Zones of the Break-Point Curve</h3>
      <p>When residual chlorine is plotted against applied chlorine dosage (Fig. 1.7), four distinct reaction stages appear:</p>
      <ol>
        <li><strong>Zone 1 (A &rarr; B): Oxidation of Reducing Impurities (Zero Residual)</strong><br>
          Initially added chlorine is immediately consumed by inorganic reducing agents (<code>Fe<sup>2+</sup>, Mn<sup>2+</sup>, H<sub>2</sub>S, NO<sub>2</sub><sup>&minus;</sup></code>), so residual chlorine remains zero:
          <div class="eq">
            2Fe<sup>2+</sup> + Cl<sub>2</sub> &rarr; 2Fe<sup>3+</sup> + 2Cl<sup>&minus;</sup><br>
            H<sub>2</sub>S + Cl<sub>2</sub> &rarr; 2HCl + S&darr;
          </div>
        </li>
        <li><strong>Zone 2 (B &rarr; C): Formation of Combined Residual Chlorine (Chloramines &amp; Chloro-organics)</strong><br>
          Once reducing salts are consumed, chlorine reacts with dissolved ammonia and organic nitrogen compounds to form monochloramine, dichloramine, and trichloramine. Residual reading rises to Peak C:
          <div class="eq">
            NH<sub>3</sub> + HOCl &rarr; NH<sub>2</sub>Cl (Monochloramine) + H<sub>2</sub>O<br>
            NH<sub>2</sub>Cl + HOCl &rarr; NHCl<sub>2</sub> (Dichloramine) + H<sub>2</sub>O<br>
            NHCl<sub>2</sub> + HOCl &rarr; NCl<sub>3</sub> (Trichloramine) + H<sub>2</sub>O
          </div>
        </li>
        <li><strong>Zone 3 (C &rarr; D): Destruction of Chloramines &amp; Organic Matter (Dip to Break-Point)</strong><br>
          Adding chlorine beyond Peak C oxidizes and breaks down chloramines and foul-tasting chloro-organics into harmless nitrogen gas, causing residual chlorine to fall sharply down to minimum <strong>Point D (Break-Point)</strong>:
          <div class="eq">2NH<sub>2</sub>Cl + HOCl &rarr; N<sub>2</sub>&uarr; + 3HCl + H<sub>2</sub>O</div>
        </li>
        <li><strong>Zone 4 (D &rarr; E): Appearance of Free Residual Chlorine (45&deg; Linear Rise)</strong><br>
          Beyond the Break-Point D, all demand is satisfied. Every further drop of chlorine stays in water as free available residual chlorine (<code>HOCl + OCl<sup>&minus;</sup></code>), producing a 45&deg; straight line parallel to the theoretical zero-demand line.</li>
      </ol>

      <h3>3. Significance of Break-Point (D), Effect of pH &amp; Chlorine Demand</h3>
      <ul>
        <li><strong>Why pH Controls Disinfection Speed:</strong> At pH 5–6, nearly 95% of dissolved chlorine stays as neutral <code>HOCl</code> molecules, which cross bacterial cell membranes effortlessly and oxidize vital <code>&minus;SH</code> (sulphydryl) enzyme groups (e.g., triosephosphate dehydrogenase), halting cellular metabolism. Above pH 8.5, <code>HOCl</code> dissociates mostly into negatively charged <code>OCl<sup>&minus;</sup></code> ions, which are repelled by negatively charged bacterial walls—cutting germicidal efficiency by 80 times.</li>
        <li><strong>Break-Point (D):</strong> The exact minimum chlorine dosage after which free residual chlorine begins appearing linearly. Complete destruction of odor/taste phenols, ammonia, and pathogens occurs right at Point D.</li>
        <li><strong>Chlorine Demand &amp; Dechlorination:</strong> Chlorine demand equals applied chlorine dosage minus residual chlorine remaining after a 20–30 minute contact time. Safe municipal drinking water maintains <strong>0.2–0.5 mg/L</strong> free residual chlorine; if accidental over-chlorination imparts a pungent taste, excess chlorine is stripped using <strong>dechlorinating agents</strong> such as SO<sub>2</sub> gas, sodium sulphite (<code>Na<sub>2</sub>SO<sub>3</sub></code>), or granular activated carbon beds.</li>
      </ul>

      <h3>4. Five Major Advantages of Break-Point Chlorination</h3>
      <ol>
        <li>Completely oxidizes foul-smelling organic compounds, phenols, and ammonia (removes bad taste and odor).</li>
        <li>Destroys 100% of pathogenic bacteria, viruses, and algae spores.</li>
        <li>Decolorizes colored organic impurities present in surface river water.</li>
        <li>Prevents biological slime/algae growth inside condenser pipes and municipal water mains.</li>
        <li>Leaves a controlled free residual (0.2–0.5 mg/L) ensuring continued germicidal safety up to the consumer tap.</li>
      </ol>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("A-B-C-D-E = Zero &rarr; Rise &rarr; Dip &rarr; Straight Up"):</strong><br>
    <b>A&rarr;B:</b> Zero (Fe<sup>2+</sup>, H<sub>2</sub>S eat Cl<sub>2</sub>) | <b>B&rarr;C:</b> Rise (Chloramines NH<sub>2</sub>Cl formed)<br>
    <b>C&rarr;D:</b> Dip to <b>Break-Point D</b> (Chloramines oxidized to N<sub>2</sub>&uarr;) | <b>D&rarr;E:</b> Free HOCl (0.2–0.5 mg/L safe!).`
  }
);
