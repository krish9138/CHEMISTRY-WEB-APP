window.QUESTIONS.push(
  {
    id: 16,
    unit: 'Unit 3',
    code: 'U3-Q16',
    title: 'Fuel, Calorific Value (GCV & NCV), Bomb Calorimeter & Dulong’s Numerical',
    keywords: 'fuel classification calorific value GCV HCV NCV LCV bomb calorimeter beckmann thermometer dulong formula Winter 2023 9275.8 8641.84',
    cap: 'Fig. 3.1: Bomb Calorimeter Cross-Section for Determining HCV of Solid & Non-Volatile Liquid Fuels (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q16-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q16-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">BOMB CALORIMETER APPARATUS (HCV DETERMINATION)</text>

      <!-- 6V Battery & Switch at Top -->
      <line x1="340" y1="44" x2="364" y2="44" stroke="#0f172a" stroke-width="2"/>
      <line x1="364" y1="34" x2="364" y2="54" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="370" y1="39" x2="370" y2="49" stroke="#0f172a" stroke-width="3.2"/>
      <line x1="376" y1="34" x2="376" y2="54" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="382" y1="39" x2="382" y2="49" stroke="#0f172a" stroke-width="3.2"/>
      <line x1="382" y1="44" x2="418" y2="44" stroke="#0f172a" stroke-width="2"/>
      <text x="373" y="30" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">6V Battery</text>

      <!-- Outer Air & Water Insulating Jacket -->
      <path d="M 178 102 L 178 394 L 582 394 L 582 102 L 566 102 L 566 378 L 194 378 L 194 102 Z" fill="url(#q16-hatch)" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Insulating Air Gap & Ebonite Stand -->
      <rect x="194" y="102" width="372" height="276" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <rect x="275" y="366" width="16" height="12" fill="#334155"/>
      <rect x="469" y="366" width="16" height="12" fill="#334155"/>

      <!-- Inner Copper Calorimeter Filled with Water -->
      <rect x="220" y="132" width="320" height="234" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <path d="M 222 162 Q 252 156 282 162 T 342 162 T 402 162 T 462 162 T 538 162 L 538 364 L 222 364 Z" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>

      <!-- Stainless Steel Bomb inside Water -->
      <rect x="305" y="196" width="150" height="148" rx="18" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
      <!-- Bolted Flanged Lid -->
      <rect x="299" y="186" width="162" height="14" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <rect x="308" y="179" width="12" height="7" fill="#475569"/>
      <rect x="440" y="179" width="12" height="7" fill="#475569"/>

      <!-- O2 Supply Valve & Release Valve on Bomb Lid -->
      <line x1="336" y1="186" x2="336" y2="148" stroke="#0f172a" stroke-width="2"/>
      <polygon points="330,158 342,168 342,158 330,168" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <line x1="424" y1="186" x2="424" y2="148" stroke="#0f172a" stroke-width="2"/>
      <polygon points="418,158 430,168 430,158 418,168" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

      <!-- Electrodes & Wiring from 6V Battery -->
      <polyline points="340,44 358,44 358,274" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <polyline points="418,44 402,44 402,274" fill="none" stroke="#0f172a" stroke-width="1.8"/>

      <!-- Silica Crucible & Mg Fuse Wire -->
      <polygon points="362,284 398,284 392,312 368,312" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M 358 274 Q 380 296 402 274" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="3,2"/>
      <ellipse cx="380" cy="302" rx="10" ry="5" fill="#334155"/>
      <rect x="355" y="312" width="50" height="5" fill="#64748b"/>
      <text x="380" y="334" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Steel Bomb (25–30 atm O₂)</text>

      <!-- Beckmann Thermometer on Left -->
      <rect x="256" y="72" width="9" height="236" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
      <circle cx="260.5" cy="312" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.3"/>
      <line x1="260.5" y1="115" x2="260.5" y2="306" stroke="#dc2626" stroke-width="2.5"/>
      <line x1="265" y1="90" x2="270" y2="90" stroke="#0f172a" stroke-width="1"/><line x1="265" y1="110" x2="270" y2="110" stroke="#0f172a" stroke-width="1"/>
      <line x1="265" y1="130" x2="270" y2="130" stroke="#0f172a" stroke-width="1"/><line x1="265" y1="150" x2="270" y2="150" stroke="#0f172a" stroke-width="1"/>

      <!-- Electrically Operated Stirrer on Right -->
      <rect x="486" y="64" width="28" height="20" rx="3" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.5"/>
      <text x="500" y="78" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">Motor</text>
      <line x1="500" y1="84" x2="500" y2="328" stroke="#0f172a" stroke-width="2"/>
      <ellipse cx="486" cy="328" rx="14" ry="4" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
      <ellipse cx="514" cy="328" rx="14" ry="4" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>

      <!-- Clean Left & Right Leader-Line Labels -->
      <line x1="256" y1="100" x2="150" y2="90" stroke="#475569" stroke-width="1"/>
      <text x="145" y="88" text-anchor="end" font-size="11" font-weight="700" fill="#dc2626">Beckmann Thermometer</text>
      <text x="145" y="102" text-anchor="end" font-size="9.5" fill="#475569">(0.01 &deg;C accuracy)</text>

      <line x1="178" y1="176" x2="145" y2="176" stroke="#475569" stroke-width="1"/>
      <text x="140" y="172" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">Air &amp; Water Jacket</text>
      <text x="140" y="185" text-anchor="end" font-size="9.5" fill="#475569">(Thermal Insulation)</text>

      <line x1="220" y1="242" x2="145" y2="242" stroke="#475569" stroke-width="1"/>
      <text x="140" y="238" text-anchor="end" font-size="10.5" font-weight="700" fill="#1e3a8a">Copper Calorimeter</text>
      <text x="140" y="251" text-anchor="end" font-size="9.5" fill="#475569">(Weighed Water m_w)</text>

      <line x1="362" y1="298" x2="145" y2="310" stroke="#475569" stroke-width="1"/>
      <text x="140" y="308" text-anchor="end" font-size="10.5" font-weight="700" fill="#0f172a">Silica Crucible + Fuel</text>
      <text x="140" y="321" text-anchor="end" font-size="9.5" fill="#475569">&amp; Mg Fuse Wire</text>

      <line x1="336" y1="148" x2="292" y2="122" stroke="#475569" stroke-width="1"/>
      <text x="290" y="116" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">O₂ Valve</text>

      <line x1="424" y1="148" x2="454" y2="122" stroke="#475569" stroke-width="1"/>
      <text x="458" y="116" font-size="10" font-weight="700" fill="#0f172a">Release Valve</text>

      <line x1="504" y1="225" x2="604" y2="215" stroke="#475569" stroke-width="1"/>
      <text x="608" y="213" font-size="10.5" font-weight="700" fill="#1e3a8a">Electrically Operated</text>
      <text x="608" y="227" font-size="10.5" font-weight="700" fill="#1e3a8a">Stirrer</text>

      <line x1="566" y1="310" x2="604" y2="310" stroke="#475569" stroke-width="1"/>
      <text x="608" y="307" font-size="10.5" font-weight="700" fill="#0f172a">Ebonite Insulating</text>
      <text x="608" y="320" font-size="10.5" font-weight="700" fill="#0f172a">Support Stand</text>

      <text x="380" y="415" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">HCV = [ (m_w + m_e)(t₂ &minus; t₁) &minus; (m_wf &times; CV_wf) ] / m_f</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Classification of Fuels</h3>
      <p>A <strong>Fuel</strong> is any combustible substance containing carbon and hydrogen as primary constituents that, upon proper burning in air or oxygen, liberates a large quantity of useful thermal energy economically without producing excessive toxic residues.</p>
      <table>
        <tr><th>Physical State</th><th>Primary (Natural) Fuels</th><th>Secondary (Derived) Fuels</th></tr>
        <tr><td><strong>Solid</strong></td><td>Wood, Peat, Lignite, Bituminous coal, Anthracite</td><td>Coke, Charcoal, Pulverized coal, Briquettes</td></tr>
        <tr><td><strong>Liquid</strong></td><td>Crude Petroleum Oil</td><td>Petrol (Gasoline), Diesel, Kerosene, Biodiesel, Alcohol</td></tr>
        <tr><td><strong>Gaseous</strong></td><td>Natural Gas (CH<sub>4</sub>)</td><td>LPG, CNG, Coal gas, Water gas, Producer gas, Biogas</td></tr>
      </table>

      <h3>2. Calorific Value: GCV (HCV) vs. NCV (LCV)</h3>
      <p><strong>Calorific Value</strong> is the total quantity of heat liberated when unit mass (or unit volume) of a fuel is burnt completely in air/oxygen.</p>
      <ul>
        <li><strong>Gross / Higher Calorific Value (GCV or HCV):</strong> Total heat produced when unit quantity of fuel is burnt completely and the combustion products are <strong>cooled down to room temperature (15 &deg;C)</strong>—so it <em>includes</em> the latent heat of condensation of steam (587 kcal/kg).</li>
        <li><strong>Net / Lower Calorific Value (NCV or LCV):</strong> Actual net heat available when unit quantity of fuel is burnt completely and gaseous combustion products (including water vapour) are <strong>allowed to escape freely</strong> into the exhaust without condensing:</li>
      </ul>
      <div class="eq">LCV = HCV &minus; (0.09 &times; %H &times; 587) kcal/kg &nbsp;&nbsp; <em>(Since 1 g of H<sub>2</sub> produces 9 g of H<sub>2</sub>O, and latent heat of steam = 587 kcal/kg)</em></div>

      <h3>3. Bomb Calorimeter (Determination of HCV of Solid &amp; Liquid Fuels)</h3>
      <p><strong>Principle:</strong> A known mass of fuel (<code>m<sub>f</sub></code>) is burnt completely in excess pure oxygen inside a sealed steel bomb immersed in a known mass of water; the heat released equals the heat absorbed by water and calorimeter assembly.</p>
      <h4>Construction (4 Major Parts — Fig. 3.1):</h4>
      <ol>
        <li><strong>Stainless Steel Bomb:</strong> Thick-walled cylindrical corrosion-resistant vessel with screw-on flanged lid fitted with an oxygen supply valve (25–30 atm), a gas release valve, and two insulated electrodes connected via a coiled magnesium/platinum fuse wire inside a suspended silica crucible.</li>
        <li><strong>Copper Calorimeter:</strong> Cylindrical copper vessel containing a weighed quantity of water (<code>m<sub>w</sub></code> g) in which the steel bomb sits on ebonite supports.</li>
        <li><strong>Air &amp; Water Jackets:</strong> Concentric outer double-walled insulating jackets preventing heat exchange with the surroundings.</li>
        <li><strong>Beckmann Thermometer &amp; Stirrer:</strong> Precision thermometer reading up to <strong>0.01 &deg;C</strong> and an electrically driven stirrer to keep water temperature uniform.</li>
      </ol>
      <h4>Step-by-Step Working &amp; Heat Balance Calculation:</h4>
      <p>Place <code>m<sub>f</sub></code> g of dried fuel pellet in the silica crucible, tie the fuse wire across electrodes, seal the bomb, fill with O<sub>2</sub> at <strong>25–30 atm</strong>, and submerge it in the calorimeter containing <code>m<sub>w</sub></code> g of water. Run the stirrer for 5 minutes and record steady initial temperature <code>t<sub>1</sub></code>. Close the 6V battery switch to ignite the fuel instantaneously. Stir continuously and record maximum temperature <code>t<sub>2</sub></code>.</p>
      <div class="eq">
        Heat Liberated = m<sub>f</sub> &times; HCV + m<sub>wf</sub> &times; CV<sub>wf</sub> <br>
        Heat Absorbed = (m<sub>w</sub> + m<sub>e</sub>) &times; (t<sub>2</sub> &minus; t<sub>1</sub>) &times; 1 cal/g&middot;&deg;C &nbsp; <em>(where m<sub>e</sub> = water equivalent of calorimeter)</em><br><br>
        <strong>HCV = [ (m<sub>w</sub> + m<sub>e</sub>)(t<sub>2</sub> &minus; t<sub>1</sub> + t<sub>c</sub>) &minus; (m<sub>wf</sub> &times; CV<sub>wf</sub> + C<sub>acid</sub>) ] / m<sub>f</sub></strong>
      </div>
      <p><em>Standard Corrections:</em> Cooling correction (<code>+t<sub>c</sub></code>), Fuse wire correction (<code>&minus;m<sub>wf</sub>&times;CV<sub>wf</sub></code>), Acid correction (<code>&minus;C<sub>acid</sub></code> for H<sub>2</sub>SO<sub>4</sub>/HNO<sub>3</sub> formed from S and N).</p>

      <h3>4. Solved Numerical (GCOEA Winter 2023 — Dulong’s Formula)</h3>
      <p><strong>Problem:</strong> A coal sample contains: <strong>C = 67%, H = 12%, O = 8%, N = 6%, S = 3%</strong> (remaining ash). Calculate HCV and LCV using Dulong’s formula.</p>
      <div class="eq">
        <strong>Dulong's Formula:</strong><br>
        HCV = (1 / 100) &times; [ 8080 C + 34500 (H &minus; O/8) + 2240 S ] kcal/kg<br><br>
        Substituting given values (Note: Nitrogen is incombustible &amp; ignored):<br>
        HCV = (1 / 100) &times; [ (8080 &times; 67) + 34500 &times; (12 &minus; 8/8) + (2240 &times; 3) ]<br>
        HCV = (1 / 100) &times; [ 541,360 + (34500 &times; 11) + 6,720 ]<br>
        HCV = (1 / 100) &times; [ 541,360 + 379,500 + 6,720 ] = 927,580 / 100 = <strong>9275.8 kcal/kg</strong><br><br>
        <strong>NCV / LCV Calculation:</strong><br>
        LCV = HCV &minus; (0.09 &times; %H &times; 587)<br>
        LCV = 9275.8 &minus; (0.09 &times; 12 &times; 587) = 9275.8 &minus; 633.96 = <strong>8641.84 kcal/kg</strong>
      </div>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("GCV = Cooled, NCV = Escaped | Dulong: 8080, 34500, 2240"):</strong><br>
    <b>G</b>CV = Products cooled to 15 &deg;C (keeps latent heat) | <b>N</b>CV = Steam escapes (&minus; 0.09 &times; %H &times; 587).<br>
    <b>Dulong Constants:</b> <code>8080 C + 34500(H &minus; O/8) + 2240 S</code> (Remember: N is ignored!).`
  },
  {
    id: 17,
    unit: 'Unit 3',
    code: 'U3-Q17',
    title: 'Proximate and Ultimate Analysis of Coal (Procedure, Formulas & Significance)',
    keywords: 'proximate analysis moisture volatile matter ash fixed carbon ultimate analysis carbon hydrogen nitrogen kjeldahl sulphur BaSO4 oxygen',
    cap: 'Fig. 3.2: Combustion Tube Apparatus for C & H Estimation and 4-Stage Proximate Analysis Ladder (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 410" width="760" height="410" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q17-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q17-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="760" height="410" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">ULTIMATE ANALYSIS (C &amp; H COMBUSTION TRAIN) &amp; PROXIMATE LADDER</text>

      <!-- TOP SECTION: C & H COMBUSTION APPARATUS -->
      <rect x="20" y="36" width="720" height="232" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="380" y="55" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">(A) Combustion Tube Apparatus for Carbon &amp; Hydrogen Estimation</text>

      <!-- Pure O2 Inlet -->
      <line x1="34" y1="142" x2="80" y2="142" stroke="#0f172a" stroke-width="2" marker-end="url(#q17-arrow)"/>
      <text x="54" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Pure O₂</text>
      <text x="54" y="160" text-anchor="middle" font-size="9.5" fill="#475569">(Dry/CO₂-free)</text>

      <!-- Guard Drying Tube -->
      <rect x="84" y="114" width="66" height="56" rx="6" fill="#eff6ff" stroke="#0f172a" stroke-width="1.6"/>
      <text x="117" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Guard Tube</text>
      <text x="117" y="152" text-anchor="middle" font-size="8.8" fill="#475569">CaCl₂ + KOH</text>

      <line x1="150" y1="142" x2="188" y2="142" stroke="#0f172a" stroke-width="2"/>

      <!-- Combustion Furnace & Platinum Boat -->
      <rect x="188" y="88" width="212" height="114" rx="6" fill="url(#q17-hatch)" stroke="#dc2626" stroke-width="1.8"/>
      <rect x="196" y="122" width="196" height="40" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Boat with Coal -->
      <polygon points="222,154 278,154 270,144 230,144" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.3"/>
      <ellipse cx="250" cy="144" rx="14" ry="4" fill="#0f172a"/>
      <!-- CuO catalyst bed -->
      <rect x="302" y="130" width="76" height="26" fill="#e2e8f0" stroke="#475569" stroke-width="1.2" stroke-dasharray="3,2"/>
      <text x="340" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">CuO Gauze</text>
      <text x="294" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Combustion Furnace (Coal Boat: W g)</text>

      <line x1="400" y1="142" x2="438" y2="142" stroke="#0f172a" stroke-width="2" marker-end="url(#q17-arrow)"/>

      <!-- Anhydrous CaCl2 U-Tube (absorbs H2O) -->
      <path d="M 442 126 L 442 184 Q 442 204 468 204 Q 494 204 494 184 L 494 126" fill="none" stroke="#0f172a" stroke-width="14"/>
      <path d="M 442 126 L 442 184 Q 442 204 468 204 Q 494 204 494 184 L 494 126" fill="none" stroke="#dbeafe" stroke-width="10"/>
      <text x="468" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">CaCl₂ U-Tube</text>
      <text x="468" y="224" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Absorbs H₂O</text>
      <text x="468" y="237" text-anchor="middle" font-size="9" fill="#475569">(%H = y&times;200 / 18W)</text>

      <line x1="502" y1="142" x2="544" y2="142" stroke="#0f172a" stroke-width="2" marker-end="url(#q17-arrow)"/>

      <!-- KOH Potash Bulbs (absorbs CO2) -->
      <circle cx="568" cy="176" r="16" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <circle cx="602" cy="184" r="16" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <circle cx="636" cy="176" r="16" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <polyline points="546,142 560,162" fill="none" stroke="#0f172a" stroke-width="2"/>
      <polyline points="644,162 664,142 710,142" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q17-arrow)"/>
      <text x="602" y="114" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">KOH Bulbs</text>
      <text x="602" y="224" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">Absorbs CO₂</text>
      <text x="602" y="237" text-anchor="middle" font-size="9" fill="#475569">(%C = z&times;1200 / 44W)</text>
      <text x="696" y="128" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Unused O₂</text>

      <!-- BOTTOM SECTION: PROXIMATE ANALYSIS TEMPERATURE LADDER -->
      <text x="380" y="290" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">(B) Proximate Analysis Four-Stage Heating Ladder</text>

      <rect x="24" y="304" width="166" height="86" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="107" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Moisture (%M)</text>
      <text x="107" y="342" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">105–110 &deg;C (1 hr)</text>
      <text x="107" y="359" text-anchor="middle" font-size="9.5" fill="#0f172a">Electric Air Oven</text>
      <text x="107" y="376" text-anchor="middle" font-size="9.2" fill="#475569">Lowers CV; raises freight cost</text>

      <line x1="190" y1="347" x2="206" y2="347" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q17-arrow)"/>

      <rect x="208" y="304" width="166" height="86" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="291" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#854d0e">2. Volatile Matter (%VM)</text>
      <text x="291" y="342" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">925 &plusmn; 20 &deg;C (7 min)</text>
      <text x="291" y="359" text-anchor="middle" font-size="9.5" fill="#0f172a">Covered Crucible (Muffle)</text>
      <text x="291" y="376" text-anchor="middle" font-size="9.2" fill="#475569">High flame, smoke, low CV</text>

      <line x1="374" y1="347" x2="390" y2="347" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q17-arrow)"/>

      <rect x="392" y="304" width="166" height="86" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="475" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">3. Ash (%Ash)</text>
      <text x="475" y="342" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">700–750 &deg;C (30+ min)</text>
      <text x="475" y="359" text-anchor="middle" font-size="9.5" fill="#0f172a">Open Crucible (Muffle)</text>
      <text x="475" y="376" text-anchor="middle" font-size="9.2" fill="#475569">Useless clinker; blocks air</text>

      <line x1="558" y1="347" x2="574" y2="347" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q17-arrow)"/>

      <rect x="576" y="304" width="162" height="86" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
      <text x="657" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">4. Fixed Carbon (%FC)</text>
      <text x="657" y="342" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">100 &minus; (M + VM + Ash)</text>
      <text x="657" y="359" text-anchor="middle" font-size="9.5" fill="#0f172a">Primary Heat Source</text>
      <text x="657" y="376" text-anchor="middle" font-size="9.2" fill="#166534">High FC = Best Coal Quality!</text>
    </svg>`,
    body: `
      <h3>1. Need for Coal Analysis</h3>
      <p>Coal varies widely in composition and heating quality depending on geological age. Two complementary analyses determine its industrial grade, furnace design, and economic value: <strong>Proximate Analysis</strong> (quick empirical assessment of M, VM, Ash, FC) and <strong>Ultimate Analysis</strong> (exact elemental percentage of C, H, N, S, O).</p>

      <h3>2. Part A — Proximate Analysis of Coal</h3>
      <ol>
        <li><strong>Moisture (%M):</strong> About 1 g of finely powdered air-dried coal is weighed in a silica crucible and heated in an electric hot-air oven at <strong>105–110 &deg;C for 1 hour</strong>, cooled in a desiccator, and reweighed.
          <div class="eq">% Moisture = (Loss in weight / Weight of coal taken) &times; 100</div>
          <em>Significance:</em> Excess moisture wastes heat as latent steam, quenches fire, and increases transport cost. Good coal has low moisture.
        </li>
        <li><strong>Volatile Matter (%VM):</strong> Moisture-free coal in a crucible <strong>covered with a vented lid</strong> is heated in a muffle furnace at <strong>925 &deg;C &plusmn; 20 &deg;C for exactly 7 minutes</strong>.
          <div class="eq">% Volatile Matter = (Loss in weight due to removal of volatile gases / Wt. of coal) &times; 100</div>
          <em>Significance:</em> High VM burns with a long smoky yellow flame, lowers calorific value, and needs larger furnace combustion space. Essential only for coal-gas manufacture.
        </li>
        <li><strong>Ash (%Ash):</strong> Residual coal in an <strong>open uncovered crucible</strong> is heated at <strong>700–750 &deg;C</strong> in a muffle furnace until constant weight is reached (all carbon burns off).
          <div class="eq">% Ash = (Weight of residual ash formed / Weight of coal taken) &times; 100</div>
          <em>Significance:</em> Incombustible mineral matter (SiO<sub>2</sub>, Al<sub>2</sub>O<sub>3</sub>, Fe<sub>2</sub>O<sub>3</sub>) that reduces CV, forms sticky clinkers blocking grates, and increases disposal cost.
        </li>
        <li><strong>Fixed Carbon (%FC):</strong> Determined by subtracting the sum of the first three percentages from 100:
          <div class="eq">% Fixed Carbon = 100 &minus; (% Moisture + % Volatile Matter + % Ash)</div>
          <em>Significance:</em> Directly represents the solid combustible carbon that generates the bulk of heat; <strong>higher %FC indicates superior coal quality</strong>.
        </li>
      </ol>

      <h3>3. Part B — Ultimate (Elemental) Analysis of Coal</h3>
      <ol>
        <li><strong>Carbon &amp; Hydrogen (Combustion Method — Fig. 3.2):</strong> A known mass of coal (<code>W</code> g) is burnt in a current of pure, dry O<sub>2</sub> inside a combustion tube containing heated CuO. Carbon oxidizes to CO<sub>2</sub> (absorbed in weighed <strong>KOH bulbs</strong>, gain = <code>z</code> g) and Hydrogen oxidizes to H<sub>2</sub>O (absorbed in weighed <strong>anhydrous CaCl<sub>2</sub> U-tube</strong>, gain = <code>y</code> g):
          <div class="eq">
            C + O<sub>2</sub> &rarr; CO<sub>2</sub> &nbsp; (2KOH + CO<sub>2</sub> &rarr; K<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O) &nbsp; | &nbsp; H<sub>2</sub> + &frac12;O<sub>2</sub> &rarr; H<sub>2</sub>O<br>
            <strong>%C = (z &times; 12 &times; 100) / (W &times; 44)</strong> &nbsp;&nbsp; | &nbsp;&nbsp; <strong>%H = (y &times; 2 &times; 100) / (W &times; 18)</strong>
          </div>
          <em>Significance:</em> Higher %C and %H (available hydrogen) directly boost calorific value.
        </li>
        <li><strong>Nitrogen — Kjeldahl’s Method:</strong> Coal (<code>W</code> g) is digested with conc. H<sub>2</sub>SO<sub>4</sub> + K<sub>2</sub>SO<sub>4</sub> + CuSO<sub>4</sub> (catalyst) converting N into <code>(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub></code>. Heating with excess KOH liberates NH<sub>3</sub> gas, which is absorbed in a known excess of standard acid (H<sub>2</sub>SO<sub>4</sub>) and back-titrated with standard NaOH:
          <div class="eq">
            (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> + 2KOH &rarr; K<sub>2</sub>SO<sub>4</sub> + 2NH<sub>3</sub>&uarr; + 2H<sub>2</sub>O<br>
            <strong>%N = (Volume of acid used V &times; Normality N &times; 1.4) / W</strong>
          </div>
          <em>Significance:</em> Nitrogen has zero calorific value; good coal should have minimal N.
        </li>
        <li><strong>Sulphur (Eschka / Bomb Washing Method):</strong> Coal washings from the Bomb calorimeter or fuming HNO<sub>3</sub> digestion oxidize S into H<sub>2</sub>SO<sub>4</sub>, which is precipitated as insoluble white barium sulphate (<code>BaSO<sub>4</sub></code>) using BaCl<sub>2</sub>:
          <div class="eq">
            S &rarr; H<sub>2</sub>SO<sub>4</sub> + BaCl<sub>2</sub> &rarr; BaSO<sub>4</sub>&darr; + 2HCl<br>
            <strong>%S = (Weight of BaSO<sub>4</sub> &times; 32 &times; 100) / (W &times; 233)</strong>
          </div>
          <em>Significance:</em> Though S yields minor heat (2240 kcal/kg), SO<sub>2</sub>/SO<sub>3</sub> gases cause severe acid rain and boiler corrosion and ruin steel quality in metallurgy.
        </li>
        <li><strong>Oxygen (%O):</strong> Obtained by difference:
          <div class="eq">%O = 100 &minus; (%C + %H + %N + %S + %Ash)</div>
          <em>Significance:</em> Oxygen is already combined with hydrogen as moisture inside coal, lowering available hydrogen (<code>H &minus; O/8</code>) and reducing CV! Every 1% rise in O cuts CV by ~1.7%.
        </li>
      </ol>

      <h3>4. Significance Summary Table</h3>
      <table>
        <tr><th>Constituent</th><th>Desirable Level in Good Fuel</th><th>Industrial Impact</th></tr>
        <tr><td><strong>Fixed Carbon, %C, %H</strong></td><td>High</td><td>Increases calorific value directly</td></tr>
        <tr><td><strong>Moisture, Ash, %N, %O</strong></td><td>Very Low</td><td>Inert / dilutes fuel heat &amp; increases handling cost</td></tr>
        <tr><td><strong>Volatile Matter (%VM)</strong></td><td>Low (for steam coal)</td><td>Causes smoky flame; needs larger combustion chamber</td></tr>
        <tr><td><strong>Sulphur (%S)</strong></td><td>Negligible (&lt;1%)</td><td>Forms corrosive H<sub>2</sub>SO<sub>4</sub> flue gas &amp; brittle steel</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Proximate = M-V-A-F (Only F high!) | Ultimate = C-H-N-S-O"):</strong><br>
    <b>Proximate Temps:</b> <b>105 &deg;C</b> (Moisture) &rarr; <b>925 &deg;C</b> closed (VM) &rarr; <b>750 &deg;C</b> open (Ash) &rarr; Remainder = <b>FC</b>!<br>
    <b>Ultimate Traps:</b> <b>KOH = C</b> (12/44), <b>CaCl<sub>2</sub> = H</b> (2/18), <b>Kjeldahl = N</b> (V&times;N&times;1.4/W), <b>BaSO<sub>4</sub> = S</b> (32/233).`
  },
  {
    id: 18,
    unit: 'Unit 3',
    code: 'U3-Q18',
    title: 'Cracking: Thermal Cracking & Fluidized (Moving) Bed Catalytic Cracking',
    keywords: 'cracking thermal liquid vapour phase catalytic fluidized moving bed FCC reactor regenerator cyclone stabilizer heavy oil recycle',
    cap: 'Fig. 3.3: Continuous Industrial Fluidized Bed Catalytic Cracking (FCC) Plant Flowsheet (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q18-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <marker id="q18-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q18-cat" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.4" fill="#1d4ed8"/><circle cx="8" cy="8" r="1.3" fill="#475569"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">FLUIDIZED (MOVING) BED CATALYTIC CRACKING PLANT</text>

      <!-- Pre-Heated Heavy Oil Inlet -->
      <polyline points="20,305 110,305 155,305 155,274" fill="none" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q18-arrow)"/>
      <text x="68" y="294" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Heavy Oil Feed</text>
      <text x="68" y="320" text-anchor="middle" font-size="9.2" fill="#475569">(Pre-heated)</text>

      <!-- 1. REACTOR (500 C) -->
      <rect x="108" y="96" width="106" height="178" rx="18" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
      <!-- Fluidized Catalyst Bed -->
      <rect x="110" y="164" width="102" height="92" fill="url(#q18-cat)" stroke="#1d4ed8" stroke-width="1"/>
      <rect x="120" y="200" width="82" height="32" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#1e3a8a" stroke-width="1"/>
      <text x="161" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">REACTOR</text>
      <text x="161" y="227" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">(500 &deg;C)</text>
      <!-- Cyclone Separator inside Reactor top -->
      <polygon points="145,108 177,108 167,145 155,145" fill="#dbeafe" stroke="#0f172a" stroke-width="1.5"/>
      <text x="161" y="90" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">Cyclone Separator</text>

      <!-- Spent Catalyst Pipe Reactor -> Regenerator -->
      <polyline points="184,274 184,335 280,335 280,295" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#q18-red)"/>
      <text x="234" y="349" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Spent Catalyst</text>

      <!-- 2. REGENERATOR (600 C) -->
      <rect x="255" y="138" width="106" height="156" rx="18" fill="#fef2f2" stroke="#991b1b" stroke-width="2.2"/>
      <rect x="257" y="184" width="102" height="86" fill="url(#q18-cat)" stroke="#dc2626" stroke-width="1"/>
      <rect x="262" y="208" width="92" height="34" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#991b1b" stroke-width="1"/>
      <text x="308" y="222" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">REGENERATOR</text>
      <text x="308" y="236" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">(600 &deg;C)</text>

      <!-- Regenerator Flue Gas Outlet & Air Blast Inlet -->
      <line x1="308" y1="138" x2="308" y2="90" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q18-arrow)"/>
      <text x="308" y="80" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Flue Gases (CO₂)</text>
      <line x1="308" y1="340" x2="308" y2="296" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#q18-arrow)"/>
      <text x="322" y="362" font-size="9.8" font-weight="700" fill="#1e3a8a">Air Blast Inlet</text>

      <!-- Regenerated Catalyst Return Loop -->
      <polyline points="255,256 226,256 226,294 166,294 166,274" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#q18-arrow)"/>
      <text x="234" y="280" text-anchor="middle" font-size="9" font-weight="700" fill="#166534">Clean Cat.</text>

      <!-- Cracked Vapours Pipe to Fractionating Column -->
      <polyline points="161,108 161,58 468,58 468,108" fill="none" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q18-arrow)"/>
      <text x="315" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Cracked Vapours (Gasoline + Gases + Heavy Oil)</text>

      <!-- 3. FRACTIONATING COLUMN -->
      <rect x="424" y="108" width="90" height="218" rx="12" fill="#eff6ff" stroke="#0f172a" stroke-width="2"/>
      <!-- Bubble-Cap Trays -->
      <line x1="426" y1="145" x2="494" y2="145" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="444" y1="180" x2="512" y2="180" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="426" y1="215" x2="494" y2="215" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="444" y1="250" x2="512" y2="250" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="426" y1="285" x2="494" y2="285" stroke="#0f172a" stroke-width="1.6"/>
      <text x="469" y="132" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Fractionating</text>
      <text x="469" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Column</text>

      <!-- Heavy Oil Recycle Loop back to Reactor Feed -->
      <polyline points="469,326 469,392 104,392 104,308" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,3" marker-end="url(#q18-arrow)"/>
      <text x="295" y="408" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Uncracked Heavy Oil Recycle Loop</text>

      <!-- Top Pipe from Fractionator to Serpentine Cooler -->
      <polyline points="514,122 574,122 574,136" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q18-arrow)"/>

      <!-- 4. SERPENTINE COOLER / CONDENSER -->
      <rect x="546" y="138" width="56" height="88" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6"/>
      <polyline points="554,148 594,158 554,170 594,182 554,194 594,206 574,218" fill="none" stroke="#1d4ed8" stroke-width="2"/>
      <text x="574" y="242" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Cooler</text>

      <!-- Cooler to Stabilizer -->
      <polyline points="574,226 574,264 648,264" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q18-arrow)"/>

      <!-- 5. STABILIZER COLUMN -->
      <rect x="650" y="168" width="66" height="148" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="683" y="246" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Stabilizer</text>
      <!-- Top Dissolved Gases -->
      <line x1="683" y1="168" x2="683" y2="112" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q18-red)"/>
      <text x="683" y="96" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">Dissolved</text>
      <text x="683" y="108" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">Gases</text>
      <!-- Bottom Pure Cracked Petrol -->
      <line x1="683" y1="316" x2="683" y2="365" stroke="#16a34a" stroke-width="2.2" marker-end="url(#q18-arrow)"/>
      <text x="683" y="382" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Pure Gasoline</text>
      <text x="683" y="395" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">(Petrol)</text>
    </svg>`,
    body: `
      <h3>1. Need &amp; Definition of Cracking</h3>
      <p>Fractional distillation of crude petroleum yields only <strong>~20% straight-run petrol (gasoline)</strong>, which is far below global demand and has a low octane number (severe knocking). <strong>Cracking</strong> is defined as the thermal or catalytic decomposition of high-boiling, high-molecular-weight heavy oil fractions (kerosene/diesel/fuel oil) into low-boiling, smaller-chain hydrocarbons suitable for high-octane petrol.</p>
      <div class="eq">C<sub>10</sub>H<sub>22</sub> (Decane, b.p. 174 &deg;C) &xrightarrow{Cracking} C<sub>5</sub>H<sub>12</sub> (n-Pentane, b.p. 36 &deg;C) + C<sub>5</sub>H<sub>10</sub> (Pentene)</div>

      <h3>2. Thermal Cracking (High Temperature &amp; Pressure, No Catalyst)</h3>
      <ul>
        <li><strong>Liquid-Phase Thermal Cracking:</strong> Heavy oil is cracked in liquid state at <strong>475–530 &deg;C</strong> under high pressure (<strong>100 kg/cm<sup>2</sup></strong>). Rapidly cooled and fractionated to obtain petrol of octane number <strong>65–70</strong> (50–60% yield).</li>
        <li><strong>Vapour-Phase Thermal Cracking:</strong> Pre-vaporized kerosene/gas oil is cracked at higher temperature (<strong>600–650 &deg;C</strong>) under low pressure (<strong>10–20 kg/cm<sup>2</sup></strong>). Produces petrol with higher octane rating and better stability, though lower yield.</li>
      </ul>

      <h3>3. Catalytic Cracking</h3>
      <p>Uses finely powdered solid acid catalysts such as <strong>activated alumina (Al<sub>2</sub>O<sub>3</sub>)</strong> or <strong>synthetic aluminium silicate [Al<sub>2</sub>(SiO<sub>3</sub>)<sub>3</sub> / Zeolite]</strong> to crack heavy oil at much lower temperature and pressure via carbocation intermediates.</p>
      <ul>
        <li><strong>Fixed-Bed Catalytic Cracking:</strong> Heavy oil vapours pass over a stationary catalyst bed at <strong>420–450 &deg;C</strong> and 1–5 atm (~40% petrol yield). <em>Major Drawback:</em> After 8–10 hours, <strong>2–4% carbon (coke)</strong> coats the catalyst, requiring periodic plant shutdown to burn off carbon in air.</li>
      </ul>

      <h3>4. Fluidized (Moving) Bed Catalytic Cracking (FCC) — Continuous Process</h3>
      <p>Overcomes fixed-bed shutdowns by keeping finely powdered catalyst continuously circulating like a fluid between a reactor and a regenerator (Fig. 3.3):</p>
      <ol>
        <li><strong>Step 1 — Cracking in Reactor (500 &deg;C):</strong> Pre-heated heavy oil vapours mix with hot regenerated catalyst coming from the regenerator and surge upward into the Reactor at <strong>500 &deg;C</strong>. The catalyst remains suspended in turbulent fluidized motion, instantly cracking heavy molecules into gasoline vapours within seconds.</li>
        <li><strong>Step 2 — Cyclone Separation:</strong> Cracked vapours pass through a centrifugal <strong>Cyclone Separator</strong> at the top of the reactor, which strips out entrained catalyst dust while sending clean vapours onward.</li>
        <li><strong>Step 3 — Continuous Catalyst Regeneration (600 &deg;C):</strong> Carbon-coated spent catalyst continuously drains from the reactor bottom into the <strong>Regenerator</strong>, where a compressed air blast at <strong>600 &deg;C</strong> burns off deposited carbon as CO<sub>2</sub>/CO flue gases. Hot, clean regenerated catalyst loops right back into the reactor feed!</li>
        <li><strong>Step 4 — Fractionating Column:</strong> Cracked vapours enter a multi-tray fractionating column; high-boiling uncracked heavy oil condenses at the bottom and <strong>recycles back</strong> to the reactor inlet, while petrol + light gases leave from the top.</li>
        <li><strong>Step 5 — Cooler &amp; Stabilizer:</strong> Vapours condense inside a serpentine water cooler and pass into a <strong>Stabilizer column</strong>, where dissolved light gases (C<sub>1</sub>–C<sub>4</sub>) escape overhead and pure, stabilized <strong>high-octane cracked petrol</strong> is collected from the bottom.</li>
      </ol>

      <h3>5. Catalytic Carbocation Mechanism &amp; Advantages over Thermal Cracking</h3>
      <p>Unlike thermal cracking (which proceeds via random <em>free-radical</em> cleavage yielding poor-octane straight chains), catalytic cracking operates via <strong>carbocation (carbonium ion) intermediates</strong> generated at acidic Br&oslash;nsted/Lewis sites on the <code>Al<sub>2</sub>O<sub>3</sub>&ndash;SiO<sub>2</sub></code> zeolite catalyst. Carbocations rapidly rearrange (isomerize) into stable tertiary structures and cyclize into aromatics—naturally yielding high-octane branched iso-alkanes and aromatics without toxic anti-knock additives. Furthermore, the fluidized bed offers superior temperature uniformity and zero manual decoking downtime compared to fixed-bed reactors.</p>
      <table>
        <tr><th>Parameter</th><th>Thermal Cracking</th><th>Fluidized Catalytic Cracking</th></tr>
        <tr><td><strong>Temp &amp; Pressure</strong></td><td>High (475–650 &deg;C, up to 100 kg/cm<sup>2</sup>)</td><td>Moderate (500 &deg;C, ~1–2 atm — safer &amp; cheaper)</td></tr>
        <tr><td><strong>Octane Number &amp; Yield</strong></td><td>Moderate yield; Octane 65–70</td><td>High yield (~50–60%); Superior Octane (<strong>80–85+</strong>)</td></tr>
        <tr><td><strong>Hydrocarbon Quality</strong></td><td>Straight-chain alkenes/alkanes</td><td>Rich in branched iso-alkanes &amp; aromatics (anti-knock!)</td></tr>
        <tr><td><strong>Gum &amp; Sulphur Content</strong></td><td>High gum-forming diolefins &amp; sulphur</td><td>Very low gum &amp; sulphur (catalyst strips H<sub>2</sub>S)</td></tr>
        <tr><td><strong>Process Control</strong></td><td>Needs external fuel; hard control</td><td>Continuous self-heating (exothermic coke burn runs reactor)</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("R-C-F-C-S + 500/600 Loop"):</strong><br>
    <b>5 Stages:</b> <b>R</b>eactor (500 &deg;C) &rarr; <b>C</b>yclone &rarr; <b>F</b>ractionator (heavy oil recycles!) &rarr; <b>C</b>ooler &rarr; <b>S</b>tabilizer = Pure Petrol!<br>
    <b>Continuous Secret:</b> Spent catalyst burns off carbon in <b>Regenerator at 600 &deg;C</b> &amp; cycles nonstop!`
  },
  {
    id: 19,
    unit: 'Unit 3',
    code: 'U3-Q19',
    title: '4-Stroke IC Engine, Knocking, Anti-Knocking Agents, Octane & Cetane Number',
    keywords: '4 stroke IC engine suction compression power exhaust knocking TEL tetraethyl lead ethylene dibromide octane number iso-octane n-heptane cetane diesel',
    cap: 'Fig. 3.4: Four-Stroke Spark Ignition (SI) Petrol Engine Cycle & Anti-Knock Rating Scale (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q19-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="q19-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q19-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#475569" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">WORKING OF 4-STROKE SPARK IGNITION (SI) PETROL ENGINE</text>

      <!-- STROKE 1: SUCTION -->
      <text x="102" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">1. SUCTION</text>
      <path d="M 52 72 L 52 248 L 152 248 L 152 72" fill="none" stroke="#0f172a" stroke-width="3"/>
      <rect x="46" y="64" width="112" height="10" fill="url(#q19-hatch)" stroke="#0f172a" stroke-width="1.4"/>
      <!-- Spark Plug -->
      <rect x="98" y="48" width="8" height="24" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Inlet Valve OPEN (down), Exhaust CLOSED -->
      <line x1="74" y1="60" x2="74" y2="86" stroke="#16a34a" stroke-width="2"/><ellipse cx="74" cy="86" rx="9" ry="3" fill="#16a34a"/>
      <line x1="130" y1="54" x2="130" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="130" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <!-- Air+Fuel Mist Arrow -->
      <path d="M 38 62 L 64 82" fill="none" stroke="#16a34a" stroke-width="1.8" marker-end="url(#q19-blue)"/>
      <!-- Piston DOWN -->
      <rect x="55" y="156" width="94" height="34" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="55" y1="164" x2="149" y2="164" stroke="#475569" stroke-width="1"/><line x1="55" y1="170" x2="149" y2="170" stroke="#475569" stroke-width="1"/>
      <line x1="102" y1="110" x2="102" y2="148" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q19-blue)"/>
      <!-- Connecting Rod & Crank -->
      <line x1="102" y1="190" x2="122" y2="275" stroke="#334155" stroke-width="3.5"/>
      <circle cx="102" cy="278" r="20" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="122" cy="275" r="5" fill="#1d4ed8"/><circle cx="102" cy="278" r="4" fill="#0f172a"/>
      <text x="102" y="314" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Inlet Open | Piston &darr;</text>

      <!-- STROKE 2: COMPRESSION -->
      <text x="287" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">2. COMPRESSION</text>
      <path d="M 237 72 L 237 248 L 337 248 L 337 72" fill="none" stroke="#0f172a" stroke-width="3"/>
      <rect x="231" y="64" width="112" height="10" fill="url(#q19-hatch)" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="283" y="48" width="8" height="24" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Both Valves CLOSED -->
      <line x1="259" y1="54" x2="259" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="259" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <line x1="315" y1="54" x2="315" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="315" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <!-- Compressed charge -->
      <rect x="240" y="75" width="94" height="28" fill="#fef08a" fill-opacity="0.7"/>
      <!-- Piston UP -->
      <rect x="240" y="104" width="94" height="34" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="287" y1="185" x2="287" y2="146" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q19-blue)"/>
      <line x1="287" y1="138" x2="270" y2="268" stroke="#334155" stroke-width="3.5"/>
      <circle cx="287" cy="278" r="20" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="270" cy="268" r="5" fill="#1d4ed8"/><circle cx="287" cy="278" r="4" fill="#0f172a"/>
      <text x="287" y="314" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Both Closed | Piston &uarr;</text>

      <!-- STROKE 3: POWER (EXPANSION) -->
      <text x="472" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">3. POWER (IGNITION)</text>
      <path d="M 422 72 L 422 248 L 522 248 L 522 72" fill="none" stroke="#0f172a" stroke-width="3"/>
      <rect x="416" y="64" width="112" height="10" fill="url(#q19-hatch)" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="468" y="48" width="8" height="24" fill="#dc2626" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Both Closed + Spark & Combustion Flame -->
      <line x1="444" y1="54" x2="444" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="444" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <line x1="500" y1="54" x2="500" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="500" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <polygon points="472,74 452,96 466,94 456,114 488,94 476,94 492,74" fill="#f97316" stroke="#dc2626" stroke-width="1.2"/>
      <!-- Piston Pushed DOWN strongly -->
      <rect x="425" y="160" width="94" height="34" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="472" y1="118" x2="472" y2="152" stroke="#dc2626" stroke-width="2.8" marker-end="url(#q19-red)"/>
      <line x1="472" y1="194" x2="492" y2="275" stroke="#334155" stroke-width="3.5"/>
      <circle cx="472" cy="278" r="20" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="492" cy="275" r="5" fill="#dc2626"/><circle cx="472" cy="278" r="4" fill="#0f172a"/>
      <text x="472" y="314" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Spark Fires! | Piston &darr;</text>

      <!-- STROKE 4: EXHAUST -->
      <text x="657" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">4. EXHAUST</text>
      <path d="M 607 72 L 607 248 L 707 248 L 707 72" fill="none" stroke="#0f172a" stroke-width="3"/>
      <rect x="601" y="64" width="112" height="10" fill="url(#q19-hatch)" stroke="#0f172a" stroke-width="1.4"/>
      <rect x="653" y="48" width="8" height="24" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <!-- Inlet CLOSED, Exhaust OPEN -->
      <line x1="629" y1="54" x2="629" y2="74" stroke="#0f172a" stroke-width="2"/><ellipse cx="629" cy="74" rx="9" ry="3" fill="#dc2626"/>
      <line x1="685" y1="60" x2="685" y2="86" stroke="#475569" stroke-width="2"/><ellipse cx="685" cy="86" rx="9" ry="3" fill="#64748b"/>
      <path d="M 685 80 L 722 56" fill="none" stroke="#475569" stroke-width="1.8" marker-end="url(#q19-red)"/>
      <!-- Piston UP -->
      <rect x="610" y="108" width="94" height="34" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="657" y1="185" x2="657" y2="148" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q19-blue)"/>
      <line x1="657" y1="142" x2="640" y2="268" stroke="#334155" stroke-width="3.5"/>
      <circle cx="657" cy="278" r="20" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="640" cy="268" r="5" fill="#1d4ed8"/><circle cx="657" cy="278" r="4" fill="#0f172a"/>
      <text x="657" y="314" text-anchor="middle" font-size="9.5" font-weight="600" fill="#0f172a">Exhaust Open | Piston &uarr;</text>

      <!-- Bottom Comparison Bar: Octane vs Cetane -->
      <rect x="24" y="334" width="346" height="72" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="197" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">OCTANE NUMBER (Petrol SI Engine)</text>
      <text x="197" y="372" text-anchor="middle" font-size="10" fill="#0f172a"><b>Iso-octane = 100</b> (Branched) | <b>n-Heptane = 0</b></text>
      <text x="197" y="390" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Anti-Knock: TEL + C₂H₄Br₂ (Scavenger)</text>

      <rect x="390" y="334" width="346" height="72" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="563" y="354" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">CETANE NUMBER (Diesel CI Engine)</text>
      <text x="563" y="372" text-anchor="middle" font-size="10" fill="#0f172a"><b>n-Hexadecane (Cetane) = 100</b> | <b>&alpha;-Methyl naphthalene = 0</b></text>
      <text x="563" y="390" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">Short Ignition Delay (&gt;45 Cetane required)</text>
    </svg>`,
    body: `
      <h3>1. Working of a 4-Stroke Spark Ignition (SI) Petrol Engine</h3>
      <p>Completed in four piston strokes across two full crankshaft revolutions (720&deg;) — Fig. 3.4:</p>
      <ol>
        <li><strong>Suction Stroke:</strong> Inlet valve opens, exhaust valve stays closed; piston moves <strong>downward</strong> creating partial vacuum and drawing in atomized petrol–air vapour charge from the carburetor.</li>
        <li><strong>Compression Stroke:</strong> Both valves close tightly; piston moves <strong>upward</strong> compressing the petrol–air mixture to a compression ratio of 7:1–10:1 (temperature rises to ~300–400 &deg;C).</li>
        <li><strong>Power (Expansion) Stroke:</strong> Just before Top Dead Centre, the <strong>spark plug fires</strong>, smoothly propagating a flame front that expands hot gases at ~2000 &deg;C and drives the piston <strong>downward</strong> to deliver mechanical torque.</li>
        <li><strong>Exhaust Stroke:</strong> Exhaust valve opens, inlet stays closed; piston moves <strong>upward</strong> sweeping burnt exhaust gases (CO<sub>2</sub>, H<sub>2</sub>O, N<sub>2</sub>) out to the silencer.</li>
      </ol>

      <h3>2. Knocking in Petrol Engines</h3>
      <p><strong>Definition:</strong> Under excessive compression, the unburnt end-portion of the fuel–air mixture explodes spontaneously and prematurely ahead of the normal spark flame front, producing shockwaves and a sharp metallic ringing sound called <strong>Knocking</strong>.</p>
      <ul>
        <li><strong>Three Main Causes:</strong> (1) Excessively high engine compression ratio; (2) Straight-chain n-alkanes (like n-heptane) that form unstable hydroperoxides easily; (3) Overheated cylinder hotspots or carbon deposits.</li>
        <li><strong>Four Harmful Effects:</strong> (1) Sharp drop in engine power &amp; fuel efficiency; (2) Violent mechanical vibration &amp; overheating; (3) Pitting, cracking, or melting of piston crown and cylinder head; (4) Heavy carbon soot fouling spark plugs.</li>
      </ul>

      <h3>3. Anti-Knocking Agents &amp; Unleaded Alternatives</h3>
      <ul>
        <li><strong>Tetraethyl Lead [TEL, <code>(C<sub>2</sub>H<sub>5</sub>)<sub>4</sub>Pb</code>]:</strong> Historically added (~0.5 mL/L) to petrol. Upon heating, TEL decomposes into microscopic <strong>lead/lead-oxide (PbO) clouds</strong> that scavenge free-radical peroxide intermediates, halting premature explosive chain reactions.</li>
        <li><strong>Role of Ethylene Dibromide (<code>C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub></code>):</strong> Solid PbO deposits would foul spark plugs and corrode valves; therefore, ethylene dibromide is co-added to convert solid PbO into volatile <strong>lead(II) bromide (PbBr<sub>2</sub>)</strong> which escapes cleanly with exhaust gases:
          <div class="eq">PbO + C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub> &rarr; PbBr<sub>2</sub>&uarr; (Volatile) + Gases</div>
        </li>
        <li><strong>Modern Unleaded Alternatives:</strong> Because toxic lead exhaust poisons catalytic converters and damages human health, modern petrol uses <strong>Ethanol (E10/E20), MTBE (Methyl tert-butyl ether), branched iso-alkanes, and aromatics (BTX)</strong>.</li>
      </ul>

      <h3>4. Octane Number (For Petrol)</h3>
      <p><strong>Definition:</strong> The percentage by volume of <strong>iso-octane</strong> (2,2,4-trimethylpentane, assigned arbitrary rating <strong>100</strong> = zero knocking) in a blend with <strong>n-heptane</strong> (assigned <strong>0</strong> = heavy knocking) that matches the knocking behavior of the test petrol in a standard engine. <em>Example:</em> Petrol matching a 60:40 iso-octane/n-heptane blend has <strong>Octane Number = 60</strong>.</p>
      <p><strong>Anti-Knock Structural Order:</strong> <code>Aromatics &gt; Naphthenes (Cycloalkanes) &gt; Olefins &gt; Branched Alkanes &gt; Straight-Chain Alkanes</code>.</p>

      <h3>5. Cetane Number (For Diesel CI Engines)</h3>
      <p>In a Diesel Compression Ignition (CI) engine, pure air is compressed strongly (14:1–22:1) reaching <strong>290–360 &deg;C</strong> (up to 600 &deg;C), and diesel spray self-ignites after a short <strong>ignition delay (0.5–10 ms)</strong>. High-speed diesel requires <strong>Cetane Number &gt; 45</strong>.</p>
      <p><strong>Definition:</strong> The percentage by volume of <strong>Cetane (n-hexadecane, C<sub>16</sub>H<sub>34</sub>, rated 100</strong> — ultra-short ignition delay) in a mixture with <strong>&alpha;-methyl naphthalene (rated 0</strong> — long ignition delay) having the same ignition lag as the test diesel.</p>

      <h3>6. Complete Comparison: Petrol vs. Diesel (SI vs. CI)</h3>
      <table>
        <tr><th>Parameter</th><th>Petrol (Gasoline)</th><th>Diesel</th></tr>
        <tr><td><strong>Hydrocarbon Fraction</strong></td><td>Light fraction (C<sub>5</sub>–C<sub>9</sub>, b.p. 40–120 &deg;C)</td><td>Heavier fraction (C<sub>15</sub>–C<sub>18</sub>, b.p. 250–320 &deg;C)</td></tr>
        <tr><td><strong>Engine &amp; Ignition Mode</strong></td><td>Spark Ignition (SI) — Carburetor + Spark Plug</td><td>Compression Ignition (CI) — Fuel Injector (No spark plug)</td></tr>
        <tr><td><strong>Quality Rating Scale</strong></td><td><strong>Octane Number</strong> (Iso-octane=100, n-Heptane=0)</td><td><strong>Cetane Number</strong> (Cetane=100, &alpha;-methyl naphthalene=0)</td></tr>
        <tr><td><strong>Best Hydrocarbon Structure</strong></td><td><strong>Branched &amp; Aromatic</strong> hydrocarbons</td><td><strong>Straight-chain alkanes</strong> (n-alkanes)</td></tr>
        <tr><td><strong>Ignition Delay Desired</strong></td><td>Resists auto-ignition (high self-ignition temp)</td><td>Rapid spontaneous ignition (very short delay)</td></tr>
        <tr><td><strong>Additives Used</strong></td><td>Anti-knock: Ethanol, MTBE (earlier TEL)</td><td>Ignition accelerators: Ethyl nitrite, Amyl nitrate</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Petrol Likes Branches, Diesel Likes Straight Lines!"):</strong><br>
    <b>4 Strokes:</b> <b>S-C-P-E</b> (Suction, Compression, Power, Exhaust).<br>
    <b>Petrol (Octane):</b> Iso-octane (100) / n-Heptane (0) | TEL needs <b>Ethylene dibromide</b> &rarr; volatile PbBr<sub>2</sub>!<br>
    <b>Diesel (Cetane):</b> n-Hexadecane (100) / &alpha;-Methyl naphthalene (0) | Needs &gt;45 Cetane.`
  }
);
