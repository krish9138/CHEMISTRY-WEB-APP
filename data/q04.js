window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 4,
  unit: 'Unit 1',
  code: 'U1-Q4',
  marks: 6,
  title: 'Lime-Soda Numericals',
  keywords: 'lime soda numericals CaCO3 equivalent 74/100 106/100 purity NaHCO3 Al2(SO4)3 10000L 20000L 1000000L 370g 530g 1.762kg 1.728kg 295.12kg 32.46kg',
  diagrams: [
    {
      title: 'Lime-Soda Numerical Decision Flowchart',
      caption: 'Fig. 1.5: Step-by-Step Numerical Solving Flowchart (Salt -> CaCO3 Equivalent -> Lime/Soda Rule -> Purity -> Volume)',
      drawSteps: [
        'Draw Step 1 box: List all impurities (mg/L) and reject non-hardness salts (NaCl, KCl, SiO2, Na2SO4, Fe2O3).',
        'Draw Step 2 box: Convert each salt into CaCO3 equivalent = Mass x 50 / Eq. Wt. (100 / Mol. Factor).',
        'Draw Step 3 box: Classify into Lime (+1L, +2L for Temp Mg, -1L for NaAlO2) and Soda (+1S, -1S for NaHCO3).',
        'Draw Step 4 box: Multiply brackets by 74/100 (Lime) and 106/100 (Soda), then Volume V (L) and 100 / % Purity.',
        'Draw Step 5 boxed output converting mg to g (÷10^3) or kg (÷10^6).'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q4v2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">LIME–SODA NUMERICAL SOLVING FLOWCHART</text>

        <g data-step="1">
          <rect x="44" y="54" width="248" height="106" rx="10" fill="#eff6ff" stroke="#0284C7" stroke-width="2"/>
          <text x="168" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">1. IDENTIFY SALTS</text>
          <text x="168" y="100" text-anchor="middle" font-size="11" fill="#0f172a">List all salts in mg/L (ppm)</text>
          <text x="168" y="122" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">REJECT Non-Hardness Salts:</text>
          <text x="168" y="140" text-anchor="middle" font-size="10.5" font-weight="600" fill="#dc2626">NaCl, KCl, SiO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">, Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">SO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%">, Fe</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">O</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"></tspan></text>
        </g>

        <g data-step="2">
          <line x1="292" y1="107" x2="326" y2="107" class="flow-anim" stroke="#0284C7" stroke-width="2.2" marker-end="url(#q4v2-arr)"/>
          <rect x="330" y="54" width="268" height="106" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="464" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2. CONVERT TO CaCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> EQ.</tspan></text>
          <text x="464" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="#0284C7">Eq = Mass &times; 50 / Eq. Wt.</text>
          <text x="464" y="122" text-anchor="middle" font-size="10" fill="#334155">Ca(HCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">: 100/162 | Mg(HCO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">: 100/146</tspan></text>
          <text x="464" y="140" text-anchor="middle" font-size="10" fill="#334155">NaHCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">: 100/168 | Al</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">(SO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">: 100/114</tspan></text>
        </g>

        <g data-step="3">
          <line x1="598" y1="107" x2="632" y2="107" class="flow-anim" stroke="#0284C7" stroke-width="2.2" marker-end="url(#q4v2-arr)"/>
          <rect x="636" y="54" width="224" height="106" rx="10" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
          <text x="748" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#713f12">3. APPLY L / S RULE</text>
          <text x="748" y="99" text-anchor="middle" font-size="10.5" fill="#0f172a">Temp Ca, CO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">: </tspan><tspan font-weight="700">+1 L</tspan></text>
          <text x="748" y="117" text-anchor="middle" font-size="10.5" fill="#dc2626">Temp Mg: <tspan font-weight="700">+2 L (Double!)</tspan></text>
          <text x="748" y="135" text-anchor="middle" font-size="10.5" fill="#0284C7">Perm Mg, Acids, Alum: <tspan font-weight="700">+L, +S</tspan></text>
          <text x="748" y="152" text-anchor="middle" font-size="10.5" fill="#15803D">NaHCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">: </tspan><tspan font-weight="700">+L, &minus;S</tspan> | NaAlO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">: &minus;L</tspan></text>
        </g>

        <g data-step="4">
          <polyline points="748,160 748,196 450,196 450,222" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2.2" marker-end="url(#q4v2-arr)"/>
          <rect x="64" y="226" width="368" height="148" rx="10" fill="#f0fdf4" stroke="#15803D" stroke-width="2"/>
          <text x="248" y="252" text-anchor="middle" font-size="12.5" font-weight="700" fill="#14532d">4A. LIME FORMULA (74 / 100)</text>
          <text x="248" y="276" text-anchor="middle" font-size="10.5" fill="#0f172a">&Sigma;L = Temp Ca + 2(Temp Mg) + Perm Mg + CO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="248" y="295" text-anchor="middle" font-size="10.5" fill="#0f172a">+ Acids + Fe/Al + NaHCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> &minus; NaAlO</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="248" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803D">Lime (mg) = (74/100) &times; [&Sigma;L] &times; V(L) &times; (100/%Purity)</text>
          <text x="248" y="352" text-anchor="middle" font-size="10" fill="#475569">All bracket terms are CaCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> equivalents in mg/L</tspan></text>

          <rect x="468" y="226" width="368" height="148" rx="10" fill="#eff6ff" stroke="#0284C7" stroke-width="2"/>
          <text x="652" y="252" text-anchor="middle" font-size="12.5" font-weight="700" fill="#075985">4B. SODA FORMULA (106 / 100)</text>
          <text x="652" y="276" text-anchor="middle" font-size="10.5" fill="#0f172a">&Sigma;S = Perm Ca (CaCl<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">, CaSO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%">) + Perm Mg</tspan></text>
          <text x="652" y="295" text-anchor="middle" font-size="10.5" fill="#0f172a">+ Acids + Fe/Al &minus; NaHCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="652" y="324" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0284C7">Soda (mg) = (106/100) &times; [&Sigma;S] &times; V(L) &times; (100/%Purity)</text>
          <text x="652" y="352" text-anchor="middle" font-size="10" fill="#475569">Multiply purity factor (100/% purity) at the end</text>
        </g>

        <g data-step="5">
          <polyline points="248,374 248,408 450,408 450,432" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2.2"/>
          <polyline points="652,374 652,408 450,408 450,432" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2.2" marker-end="url(#q4v2-arr)"/>
          <rect x="150" y="436" width="600" height="86" rx="10" fill="#0f172a"/>
          <text x="450" y="464" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">5. VOLUME &amp; UNIT CONVERSION</text>
          <text x="450" y="488" text-anchor="middle" font-size="11.5" fill="#7dd3fc">Mass in mg &rarr; Divide by 1,000 = Grams (g) &rarr; Divide by 1,000,000 = Kilograms (kg)</text>
          <text x="450" y="508" text-anchor="middle" font-size="10.5" fill="#fde047">Box both Lime and Soda final answers with exact units!</text>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q4v2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: LIME–SODA NUMERICAL FLOWCHART</text>
        <g data-step="1"><rect x="150" y="68" width="600" height="62" rx="8" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="96" text-anchor="middle" font-size="12" font-weight="700">1. Identify Salts (Ignore NaCl, KCl, SiO2, Na2SO4, Fe2O3)</text></g>
        <g data-step="2"><line x1="450" y1="130" x2="450" y2="164" stroke="#0f172a" stroke-width="2" marker-end="url(#q4v2s-arr)"/><rect x="150" y="168" width="600" height="62" rx="8" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="198" text-anchor="middle" font-size="12" font-weight="700">2. Convert to CaCO3 Eq. = Mass x 50 / Eq. Wt.</text></g>
        <g data-step="3"><line x1="450" y1="230" x2="450" y2="264" stroke="#0f172a" stroke-width="2" marker-end="url(#q4v2s-arr)"/><rect x="150" y="268" width="600" height="68" rx="8" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="298" text-anchor="middle" font-size="12" font-weight="700">3. Apply Lime/Soda Rule (2 x Temp Mg; NaHCO3 = +L, -S)</text></g>
        <g data-step="4"><line x1="450" y1="336" x2="450" y2="370" stroke="#0f172a" stroke-width="2" marker-end="url(#q4v2s-arr)"/><rect x="150" y="374" width="600" height="62" rx="8" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="405" text-anchor="middle" font-size="12" font-weight="700">4. Multiply 74/100 (Lime) or 106/100 (Soda) x 100/%Purity</text></g>
        <g data-step="5"><line x1="450" y1="436" x2="450" y2="470" stroke="#0f172a" stroke-width="2" marker-end="url(#q4v2s-arr)"/><rect x="150" y="474" width="600" height="58" rx="8" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="505" text-anchor="middle" font-size="12" font-weight="700">5. Multiply by Volume V (L) &amp; Convert mg -&gt; g -&gt; kg</text></g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Lime-Soda Numericals & 5 Problems)',
      icon: '&#128221;',
      html: `<p><strong>Rules:</strong> (1) Ignore substances that give no hardness: KCl, NaCl, SiO<sub>2</sub>, Na<sub>2</sub>SO<sub>4</sub>, Fe<sub>2</sub>O<sub>3</sub>. (2) Convert every hardness-causing impurity into CaCO<sub>3</sub> equivalent = mass of impurity &times; equivalent (or molecular) mass of CaCO<sub>3</sub> / equivalent (or molecular) mass of impurity.</p>
      <p><strong>Factors:</strong> Ca(HCO<sub>3</sub>)<sub>2</sub> 100/162; Mg(HCO<sub>3</sub>)<sub>2</sub> 100/146; CaSO<sub>4</sub> 100/136; MgSO<sub>4</sub> 100/120; CaCl<sub>2</sub> 100/111; MgCl<sub>2</sub> 100/95; Mg(NO<sub>3</sub>)<sub>2</sub> 100/148; CaCO<sub>3</sub> 100/100; MgCO<sub>3</sub> 100/84; FeSO<sub>4</sub>&middot;7H<sub>2</sub>O <strong>100/278</strong> <em>(CHECK: note says 274; see VERIFY.md)</em>; HCO<sub>3</sub><sup>&minus;</sup> 100/122; HCl 100/73; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> 100/114.</p>
      <p>Example: 136 parts of CaSO<sub>4</sub> contain the same Ca as 100 parts of CaCO<sub>3</sub>, so multiply by 100/136.</p>
      <div class="eq">
        <strong>Lime</strong> = (74/100) &times; [temp Ca + 2 &times; temp Mg + perm Mg + CO<sub>2</sub> + HCl + H<sub>2</sub>SO<sub>4</sub> + Fe salts + Al salts + HCO<sub>3</sub><sup>&minus;</sup> &minus; NaAlO<sub>2</sub>]<br>
        <strong>Soda</strong> = (106/100) &times; [perm Ca + perm Mg + HCl + H<sub>2</sub>SO<sub>4</sub> + Fe and Al salts &minus; HCO<sub>3</sub><sup>&minus;</sup>]<br>
        Multiply by volume and by 100 / % purity.
      </div>
      <ul>
        <li><strong>Hardness problem A:</strong> Mg(HCO<sub>3</sub>)<sub>2</sub> 7.3, Ca(HCO<sub>3</sub>)<sub>2</sub> 16.2, MgCl<sub>2</sub> 9.5, CaSO<sub>4</sub> 13.6 mg/L. Equivalents 5, 10, 10, 10 <em>(CHECK: note writes 13.6 &times; 13.6/100 for CaSO<sub>4</sub>; correct is 13.6 &times; 100/136 = 10)</em>. Temporary <strong>15</strong>, permanent <strong>20</strong>, total <strong>35 mg/L</strong>.</li>
        <li><strong>Hardness problem B:</strong> Mg(HCO<sub>3</sub>)<sub>2</sub> 16.8, MgCl<sub>2</sub> 19, Mg(NO<sub>3</sub>)<sub>2</sub> 29.6, MgSO<sub>4</sub> 24, CaCO<sub>3</sub> 20, KCl 0.4. Equivalents 11.5, 20, 20, 20, 20, KCl ignored. Temporary <strong>31.5</strong>, permanent <strong>60 mg/L</strong>.</li>
        <li><strong>Cost problem 1:</strong> MgCl<sub>2</sub> 95, CaSO<sub>4</sub> 272, MgSO<sub>4</sub> 120, H<sub>2</sub>SO<sub>4</sub> 49 ppm, SiO<sub>2</sub> ignored; 1 million L; lime 95% at Rs 40/100 kg, soda 97% at Rs 2000/100 kg. Equivalents 100, 200, 100, 50. Lime = 0.74 &times; (100+100+50) &times; 100/95 = <strong>194.74 kg = Rs 77.90</strong>. Soda = 1.06 &times; (100+200+100+50) &times; 100/97 = <strong>491.75 kg = Rs 9835.05</strong>. Total <strong>Rs 9912.95</strong>.</li>
        <li><strong>Cost problem 2 (grains per gallon; 1 lb = 7000 grains):</strong> MgCl<sub>2</sub> 9.5, CaSO<sub>4</sub> 3.4, CaCO<sub>3</sub> 5, Mg(HCO<sub>3</sub>)<sub>2</sub> 7.3, MgSO<sub>4</sub> 6, SiO<sub>2</sub> 2.4; 20,000 gallons; lime 95% Rs 28/100 lb, soda 90% Rs 96/100 lb. Equivalents 10, 2.5, 5, 5, 5. Lime hardness = 5 + 10 + 15 = 30; cost = 0.74 &times; 30 &times; 20000/7000 &times; 100/95 &times; 28/100 = <strong>Rs 18.69</strong>. Soda hardness = 2.5+10+5 = 17.5; cost = <strong>Rs 56.53</strong>. Total <strong>Rs 75.22</strong>.</li>
        <li><strong>Cost problem 3:</strong> Mg(HCO<sub>3</sub>)<sub>2</sub> 14.6, CaSO<sub>4</sub> 6.8, MgCl<sub>2</sub> 19, MgSO<sub>4</sub> 12, CaCO<sub>3</sub> 10, NaCl 4.8, SiO<sub>2</sub> 2.2 gpg; 20,000 gallons; lime 95% Rs 14/100 lb, soda 90% Rs 48/100 lb. Equivalents 10, 5, 20, 10, 10. Lime = 10 + 2&times;10 + 30 = 60 gpg, <strong>Rs 18.69</strong>. Soda = 5+20+10 = 35 gpg, <strong>Rs 56.53</strong>. Total <strong>Rs 75.22</strong>.</li>
      </ul>`
    },
    {
      heading: 'Additional points — Rules, Multiplication Factors & Master Formulas',
      icon: '&#128208;',
      html: `
        <div class="block-def">
          <strong>Rules:</strong> Completely <strong>ignore salts that add no hardness</strong> and do not consume lime or soda (<code>NaCl, KCl, SiO<sub>2</sub>, Na<sub>2</sub>SO<sub>4</sub>, Fe<sub>2</sub>O<sub>3</sub></code>). Convert every active impurity to its <strong>CaCO<sub>3</sub> equivalent</strong> before summing:
        </div>
        <div class="eq">CaCO<sub>3</sub> Equivalent = Mass of salt &times; 50 / Equivalent weight of salt &nbsp; (in mg/L)</div>
        <div class="table-wrap">
          <table>
            <tr><th>Impurity</th><th>Mol. Wt.</th><th>Factor (100 / 2&times;Eq.Wt)</th><th>Requirement</th></tr>
            <tr><td><strong>Ca(HCO<sub>3</sub>)<sub>2</sub></strong></td><td>162</td><td>100 / 162</td><td>L</td></tr>
            <tr><td><strong>Mg(HCO<sub>3</sub>)<sub>2</sub></strong></td><td>146</td><td>100 / 146</td><td><strong>2L</strong></td></tr>
            <tr><td><strong>CaCl<sub>2</sub></strong></td><td>111</td><td>100 / 111</td><td>S</td></tr>
            <tr><td><strong>CaSO<sub>4</sub></strong></td><td>136</td><td>100 / 136</td><td>S</td></tr>
            <tr><td><strong>MgCl<sub>2</sub></strong></td><td>95</td><td>100 / 95</td><td>L + S</td></tr>
            <tr><td><strong>MgSO<sub>4</sub></strong></td><td>120</td><td>100 / 120</td><td>L + S</td></tr>
            <tr><td><strong>HCl</strong></td><td>36.5</td><td>100 / 73</td><td>L + S</td></tr>
            <tr><td><strong>H<sub>2</sub>SO<sub>4</sub></strong></td><td>98</td><td>100 / 98</td><td>L + S</td></tr>
            <tr><td><strong>CO<sub>2</sub></strong></td><td>44</td><td>100 / 44</td><td>L</td></tr>
            <tr><td><strong>NaHCO<sub>3</sub></strong></td><td>84</td><td>100 / 168</td><td><strong>+L, &minus;S</strong></td></tr>
            <tr><td><strong>Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></strong></td><td>342</td><td>100 / 114</td><td>L + S</td></tr>
          </table>
        </div>
        <div class="eq">
          <strong>Lime (mg)</strong> = (74/100) &times; [Temp Ca + 2 Temp Mg + Perm Mg + CO<sub>2</sub> + acids + Fe/Al + NaHCO<sub>3</sub> &minus; NaAlO<sub>2</sub>] &times; V(L) &times; 100/% purity<br>
          <strong>Soda (mg)</strong> = (106/100) &times; [Perm Ca + Perm Mg + acids + Fe/Al &minus; NaHCO<sub>3</sub>] &times; V(L) &times; 100/% purity<br>
          <em>(All bracket terms are CaCO<sub>3</sub> equivalents in mg/L.)</em>
        </div>
      `
    },
    {
      heading: 'Additional points — Solved Problem 1 (V = 10,000 L, 100% Pure)',
      icon: '&#129518;',
      html: `
        <p><strong>Given:</strong> Volume V = 10,000 L, Purity = 100%. Impurities: Ca(HCO<sub>3</sub>)<sub>2</sub> = 16.2, Mg(HCO<sub>3</sub>)<sub>2</sub> = 14.6, CaCl<sub>2</sub> = 22.2, MgCl<sub>2</sub> = 9.5, CaSO<sub>4</sub> = 13.6, MgSO<sub>4</sub> = 12.0 ppm.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Salt</th><th>Conc. (mg/L)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (mg/L)</th><th>Requirement</th></tr>
            <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>16.2</td><td>100/162</td><td>10</td><td>+L</td></tr>
            <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>14.6</td><td>100/146</td><td>10</td><td>+2L</td></tr>
            <tr><td>CaCl<sub>2</sub></td><td>22.2</td><td>100/111</td><td>20</td><td>+S</td></tr>
            <tr><td>MgCl<sub>2</sub></td><td>9.5</td><td>100/95</td><td>10</td><td>+L, +S</td></tr>
            <tr><td>CaSO<sub>4</sub></td><td>13.6</td><td>100/136</td><td>10</td><td>+S</td></tr>
            <tr><td>MgSO<sub>4</sub></td><td>12.0</td><td>100/120</td><td>10</td><td>+L, +S</td></tr>
          </table>
        </div>
        <div class="eq">
          <strong>Substitution &amp; Unit Conversion:</strong><br>
          Lime = 0.74 &times; (10 + 20 + 20) &times; 10,000 = 370,000 mg = <span class="boxed-ans">370 g (0.37 kg)</span><br>
          Soda = 1.06 &times; (20 + 10 + 10 + 10) &times; 10,000 = 530,000 mg = <span class="boxed-ans">530 g (0.53 kg)</span>
        </div>
      `
    },
    {
      heading: 'Additional points — Solved Problem 2 (V = 20,000 L, Lime 84%, Soda 92%)',
      icon: '&#129518;',
      html: `
        <p><strong>Given:</strong> Volume V = 20,000 L, Lime purity = 84%, Soda purity = 92%. Impurities: Ca(HCO<sub>3</sub>)<sub>2</sub> = 40.5, Mg(HCO<sub>3</sub>)<sub>2</sub> = 36.5, MgSO<sub>4</sub> = 30, CaSO<sub>4</sub> = 34, CaCl<sub>2</sub> = 27.75, NaCl = 10 ppm.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Salt</th><th>Conc. (mg/L)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (mg/L)</th><th>Requirement</th></tr>
            <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>40.5</td><td>100/162</td><td>25</td><td>+L (Temporary)</td></tr>
            <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>36.5</td><td>100/146</td><td>25</td><td>+2L (Temporary)</td></tr>
            <tr><td>MgSO<sub>4</sub></td><td>30.0</td><td>100/120</td><td>25</td><td>+L, +S (Permanent)</td></tr>
            <tr><td>CaSO<sub>4</sub></td><td>34.0</td><td>100/136</td><td>25</td><td>+S (Permanent)</td></tr>
            <tr><td>CaCl<sub>2</sub></td><td>27.75</td><td>100/111</td><td>25</td><td>+S (Permanent)</td></tr>
            <tr><td>NaCl</td><td>10.0</td><td>&mdash;</td><td>Ignored</td><td>None</td></tr>
          </table>
        </div>
        <div class="eq">
          Temporary Hardness = 25 + 25 = <strong>50 ppm</strong> &nbsp; | &nbsp; Permanent Hardness = 25 + 25 + 25 = <strong>75 ppm</strong><br>
          Lime = 0.74 &times; (25 + 50 + 25) &times; 20,000 &times; (100/84) = 1,761,905 mg = <span class="boxed-ans">1.762 kg</span><br>
          Soda = 1.06 &times; 75 &times; 20,000 &times; (100/92) = 1,728,261 mg = <span class="boxed-ans">1.728 kg</span>
        </div>
      `
    },
    {
      heading: 'Additional points — Solved Problem 3 (V = 1,000,000 L, Lime 90%, Soda 98%)',
      icon: '&#129518;',
      html: `
        <p><strong>Given:</strong> Volume V = 1,000,000 L, Lime purity = 90%, Soda purity = 98%. Impurities: Ca(HCO<sub>3</sub>)<sub>2</sub> = 81, CaCl<sub>2</sub> = 33.3, NaHCO<sub>3</sub> = 91.5, MgCl<sub>2</sub> = 37.5, Mg(HCO<sub>3</sub>)<sub>2</sub> = 146, Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> = 17.1 ppm.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Salt</th><th>Conc. (mg/L)</th><th>Factor</th><th>CaCO<sub>3</sub> Eq. (mg/L)</th><th>Requirement</th></tr>
            <tr><td>Ca(HCO<sub>3</sub>)<sub>2</sub></td><td>81.0</td><td>100/162</td><td>50</td><td>+L</td></tr>
            <tr><td>CaCl<sub>2</sub></td><td>33.3</td><td>100/111</td><td>30</td><td>+S</td></tr>
            <tr><td>NaHCO<sub>3</sub></td><td>91.5</td><td>100/168</td><td>54.46</td><td><strong>+L, &minus;S</strong></td></tr>
            <tr><td>MgCl<sub>2</sub></td><td>37.5</td><td>100/95</td><td>39.47</td><td>+L, +S</td></tr>
            <tr><td>Mg(HCO<sub>3</sub>)<sub>2</sub></td><td>146.0</td><td>100/146</td><td>100</td><td>+2L</td></tr>
            <tr><td>Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub></td><td>17.1</td><td>100/114</td><td>15</td><td>+L, +S</td></tr>
          </table>
        </div>
        <div class="eq">
          Lime (mg/L) = 0.74 &times; (50 + 200 + 39.47 + 54.46 + 15) &times; (100/90) = 295.12 mg/L<br>
          For 1,000,000 L: 295.12 mg/L &times; 10<sup>6</sup> L = <span class="boxed-ans">295.12 kg</span><br><br>
          Soda (mg/L) = 1.06 &times; (30 + 39.47 + 15 &minus; 54.46) &times; (100/98) = 32.46 mg/L<br>
          For 1,000,000 L: 32.46 mg/L &times; 10<sup>6</sup> L = <span class="boxed-ans">32.46 kg</span>
        </div>
        <p><strong>Conclusion &amp; Practice Tip:</strong> Always build a 5-column conversion table first, verify non-hardness salts are excluded, double only Temporary Mg, and adjust for commercial % purity at the final step. You can test custom values anytime using the built-in <strong>Lime-Soda Step Calculator</strong>.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Ignore:</strong> NaCl, KCl, SiO<sub>2</sub>, Na<sub>2</sub>SO<sub>4</sub>, Fe<sub>2</sub>O<sub>3</sub>.',
      '<strong>CaCO<sub>3</sub> Eq.:</strong> Mass &times; 50 / Eq. Wt. (Double ONLY Temp Mg!).',
      '<strong>Special Factors:</strong> NaHCO<sub>3</sub> = 100/168 (+L, &minus;S); Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> = 100/114 (+L, +S).'
    ],
    equations: 'Lime = (74/100) * [L-terms] * V * (100/%P) | Soda = (106/100) * [S-terms] * V * (100/%P)',
    bullets: [
      'Problem 1 (10k L): Lime = 370 g, Soda = 530 g.',
      'Problem 2 (20k L, 84%/92%): Temp = 50 ppm, Perm = 75 ppm, Lime = 1.762 kg, Soda = 1.728 kg.',
      'Problem 3 (1M L, 90%/98%): Lime = 295.12 kg, Soda = 32.46 kg.'
    ]
  },
  memory: {
    mnemonic: 'IGNORE-CONVERT-74-106',
    expansion: [
      'Ignore KCl, NaCl, SiO₂, Na₂SO₄, Fe₂O₃',
      'Convert to CaCO₃ equivalent',
      'Lime list (2×temp Mg, minus NaAlO₂)',
      'Soda list (minus HCO₃⁻)',
      'Purity and cost',
      'Grains: divide by 7000 for pounds'
    ],
    story: 'Think of Lime (74) and Soda (106) as two checkout counters: non-hardness guests (NaCl, SiO2) walk straight out without paying; Temporary Mg brings a twin so pays double at the Lime counter; and NaHCO3 pays 1 ticket at Lime but drops off a free Soda voucher (-1 Soda)!',
    flow: 'List Salts -> Reject Inert -> Multiply 50/Eq.Wt -> Sort +L / +2L / +S / -S -> Multiply 74 or 106 -> Purity & Volume',
    revise30s: [
      'Ignore NaCl, KCl, SiO2, Na2SO4, Fe2O3.',
      'Lime = 74/100; Soda = 106/100; Purity factor = 100/% purity.',
      'NaHCO3 factor = 100/168 (+L, -S); Alum factor = 100/114 (+L, +S).',
      'mg -> g (divide by 10^3); mg -> kg (divide by 10^6).'
    ]
  },
  flashcards: [
    { front: 'Which common salts are completely ignored in Lime-Soda numericals?', back: 'NaCl, KCl, SiO2, Na2SO4, and Fe2O3 (they add no hardness and do not consume lime or soda).' },
    { front: 'What is the CaCO3 multiplication factor and L/S rule for NaHCO3?', back: 'Factor = 100/168 (Mol. Wt. 84 x 2 = 168); Requirement = +1 Lime, -1 Soda.' },
    { front: 'What is the CaCO3 multiplication factor and L/S rule for Al2(SO4)3?', back: 'Factor = 100/114 (Mol. Wt. 342 / 3 = 114); Requirement = +1 Lime, +1 Soda.' },
    { front: 'State the answers to Problem 1 (10,000 L) and Problem 2 (20,000 L).', back: 'Problem 1: Lime = 370 g, Soda = 530 g. Problem 2: Temp = 50 ppm, Perm = 75 ppm, Lime = 1.762 kg, Soda = 1.728 kg.' },
    { front: 'How do you adjust pure Lime/Soda mass when purity is less than 100%?', back: 'Multiply the pure chemical requirement by (100 / % purity).' }
  ],
  quiz: [
    {
      q: 'What is the CaCO3 equivalent multiplication factor for NaHCO3 (Mol. Wt. 84)?',
      options: ['100 / 84', '100 / 168', '100 / 42', '84 / 100'],
      answer: 1,
      explain: '2NaHCO3 reacts with 1 Ca(OH)2, so 2 x 84 = 168 corresponds to 100 parts CaCO3 (factor 100/168).'
    },
    {
      q: 'In Problem 2 (40.5 Ca(HCO3)2, 36.5 Mg(HCO3)2, 30 MgSO4, 34 CaSO4, 27.75 CaCl2, 10 NaCl), what are Temporary and Permanent hardness?',
      options: ['25 ppm and 100 ppm', '50 ppm and 75 ppm', '75 ppm and 50 ppm', '50 ppm and 85 ppm'],
      answer: 1,
      explain: 'Temp = 25 + 25 = 50 ppm; Perm = 25 + 25 + 25 = 75 ppm (NaCl is ignored).'
    },
    {
      q: 'How is Al2(SO4)3 (Mol. Wt. 342) accounted for in the Lime-Soda equations?',
      options: ['100/342, +L only', '100/114, +L and +S', '100/171, +S only', 'Ignored'],
      answer: 1,
      explain: '1 mole Al2(SO4)3 reacts with 3 moles Ca(OH)2 (342/3 = 114), consuming +L and generating CaSO4 (+S).'
    }
  ],
  selfTest: [
    { q: 'Which salts are ignored when calculating Lime and Soda requirements, and why?', a: 'NaCl, KCl, SiO2, Na2SO4, and Fe2O3 are ignored because they add no hardness and do not react with lime or soda.' },
    { q: 'Write the CaCO3 equivalent formula and multiplication factors for Ca(HCO3)2, Mg(HCO3)2, NaHCO3, and Al2(SO4)3.', a: 'Eq = mass x 50 / Eq. Wt. Factors: Ca(HCO3)2 = 100/162, Mg(HCO3)2 = 100/146, NaHCO3 = 100/168, Al2(SO4)3 = 100/114.' },
    { q: 'Why does NaHCO3 carry +L and -S in the master formulas?', a: '2NaHCO3 + Ca(OH)2 -> CaCO3 + Na2CO3 + 2H2O: it consumes 1 eq. Lime and generates 1 eq. Na2CO3 (reducing Soda needed).' },
    { q: 'Calculate pure Lime and Soda for 10,000 L containing Ca(HCO3)2 16.2, Mg(HCO3)2 14.6, CaCl2 22.2, MgCl2 9.5, CaSO4 13.6, MgSO4 12.0 ppm.', a: 'Eqs: 10, 10, 20, 10, 10, 10. Lime = 0.74 x 50 x 10,000 = 370 g; Soda = 1.06 x 50 x 10,000 = 530 g.' },
    { q: 'If 1.48 kg of 100% pure lime is required, how much 84% pure commercial lime is needed?', a: '1.48 x (100 / 84) = 1.762 kg.' }
  ],
  commonMistakes: [
    'Using 100/84 instead of 100/168 for NaHCO3, or forgetting the minus sign (-S) in the Soda formula.',
    'Multiplying Ca(HCO3)2 by 2 or forgetting to double Mg(HCO3)2.',
    'Multiplying by % purity/100 instead of 100/% purity (impure reagent always requires MORE mass, never less!).'
  ]
});
