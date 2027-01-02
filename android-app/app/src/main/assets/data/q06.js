window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 6,
  unit: 'Unit 1',
  code: 'U1-Q6',
  marks: 6,
  title: 'Internal Treatment of Boiler Feed Water',
  keywords: 'internal treatment conditioning sequestration colloidal tannin agar-agar kerosene carbonate Na2CO3 phosphate NaH2PO4 Na2HPO4 Na3PO4 calgon sodium hexametaphosphate NaAlO2 electrical radioactive',
  diagrams: [
    {
      title: 'Tree of Internal Boiler Water Conditioning Methods & Boiler Dosing',
      caption: 'Fig. 1.8: Classification Tree of Internal Conditioning Methods (Action & Product) and Boiler Dosing with Blow-Down',
      drawSteps: [
        'Draw the root box "Internal Boiler Treatment (Conditioning / Sequestration)" at the top left.',
        'Branch downward into the 5 methods: Colloidal, Carbonate, Phosphate, Calgon, and Sodium Aluminate.',
        'Show each method\'s reagent, mechanism (coating, sludge, or soluble complex), and final product.',
        'On the right, draw a Boiler Drum schematic showing the Chemical Dosing Point and bottom Blow-Down Valve.',
        'Add flow arrows and clean leader labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q6v2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q6v2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="26" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">INTERNAL TREATMENT (SEQUESTRATION / CONDITIONING) OF BOILER WATER</text>

        <!-- Step 1: Root Tree Node -->
        <g data-step="1">
          <rect x="64" y="52" width="462" height="44" rx="8" fill="#0284C7"/>
          <text x="295" y="79" text-anchor="middle" font-size="12.5" font-weight="700" fill="#ffffff">INTERNAL BOILER CONDITIONING METHODS</text>
          <line x1="60" y1="96" x2="60" y2="492" stroke="#0f172a" stroke-width="2"/>
          <line x1="94" y1="96" x2="94" y2="118" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- Step 2: 5 Branches (Colloidal, Carbonate, Phosphate) -->
        <g data-step="2">
          <line x1="60" y1="146" x2="92" y2="146" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <rect x="96" y="114" width="430" height="68" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
          <text x="110" y="135" font-size="11.5" font-weight="700" fill="#713f12">1. Colloidal Conditioning (Low Pressure)</text>
          <text x="110" y="153" font-size="10.5" fill="#0f172a">Reagents: Kerosene, Tannin, Agar-agar, Glue</text>
          <text x="110" y="170" font-size="10.5" fill="#713f12">Action: Protective sheath &rarr; Loose, non-sticky sludge</text>

          <line x1="60" y1="230" x2="92" y2="230" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <rect x="96" y="198" width="430" height="68" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="110" y="219" font-size="11.5" font-weight="700" fill="#991b1b">2. Carbonate Conditioning (Low Pressure Only)</text>
          <text x="110" y="237" font-size="10.5" fill="#0f172a">CaSO<tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%"> + Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">CO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> &rarr; CaCO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">&darr; (loose) + Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">SO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="110" y="254" font-size="10" font-weight="600" fill="#dc2626">Avoid at high P (Na2CO3 hydrolyzes to NaOH)</text>

          <line x1="60" y1="316" x2="92" y2="316" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <rect x="96" y="282" width="430" height="72" rx="8" fill="#eff6ff" stroke="#0284C7" stroke-width="1.8"/>
          <text x="110" y="303" font-size="11.5" font-weight="700" fill="#075985">3. Phosphate Conditioning (High Pressure)</text>
          <text x="110" y="321" font-size="10.5" fill="#0f172a">3CaCl<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"> + 2Na</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">PO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%"> &rarr; Ca</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">(PO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">&darr; (soft sludge)</tspan></text>
          <text x="110" y="340" font-size="10" fill="#075985">pH match: NaH2PO4 (alk.), Na2HPO4 (weak alk.), Na3PO4 (acid)</text>
        </g>

        <!-- Step 3: Branches 4 & 5 (Calgon + NaAlO2) -->
        <g data-step="3">
          <line x1="60" y1="406" x2="92" y2="406" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <rect x="96" y="370" width="430" height="72" rx="8" fill="#f0fdf4" stroke="#15803D" stroke-width="1.8"/>
          <text x="110" y="391" font-size="11.5" font-weight="700" fill="#14532d">4. Calgon Conditioning (Soluble Complex — Zero Sludge)</text>
          <text x="110" y="409" font-size="10.2" fill="#0f172a">2CaSO<tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%"> + Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">[Na</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%">(PO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">6</tspan><tspan dy="-3" font-size="100%">] &rarr; Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">[Ca</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">(PO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">)</tspan><tspan dy="3" font-size="78%">6</tspan><tspan dy="-3" font-size="100%">] + 2Na</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">SO</tspan><tspan dy="3" font-size="78%">4</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="110" y="428" font-size="10" font-weight="600" fill="#15803D">Locks Ca2+ inside soluble complex ion</text>

          <line x1="60" y1="492" x2="92" y2="492" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <rect x="96" y="458" width="430" height="68" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.8"/>
          <text x="110" y="479" font-size="11.5" font-weight="700" fill="#0f172a">5. Sodium Aluminate (Flocculation of Silica &amp; Fines)</text>
          <text x="110" y="497" font-size="10.5" fill="#0f172a">NaAlO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"> + 2H</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">O &rarr; NaOH + Al(OH)</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%">&darr; (Floc)</tspan></text>
          <text x="110" y="514" font-size="10" fill="#475569">Traps fine silica and scale particles as removable floc</text>
        </g>

        <!-- Step 4: Boiler Drum with Dosing Point & Blow-Down -->
        <g data-step="4">
          <rect x="572" y="138" width="290" height="270" rx="44" fill="url(#q6v2-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="584" y="150" width="266" height="246" rx="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M 584 226 Q 616 220 648 226 T 712 226 T 776 226 T 850 226 L 850 360 Q 850 396 814 396 L 620 396 Q 584 396 584 360 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.3"/>
          <!-- Dosing Funnel & Pipe -->
          <polygon points="698,64 736,64 723,88 711,88" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="717" y1="88" x2="717" y2="262" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Loose Sludge settled -->
          <ellipse cx="717" cy="368" rx="68" ry="18" fill="#e2e8f0" stroke="#475569" stroke-width="1.2" stroke-dasharray="4,2"/>
          <!-- Blow-Down Valve -->
          <line x1="717" y1="408" x2="717" y2="482" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="710,432 724,446 724,432 710,446" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
        </g>

        <g data-step="5">
          <line x1="717" y1="100" x2="717" y2="195" class="flow-anim" stroke="#b45309" stroke-width="2" marker-end="url(#q6v2-arr)"/>
          <line x1="717" y1="454" x2="717" y2="494" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q6v2-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><line x1="736" y1="76" x2="758" y2="76" stroke="#475569" stroke-width="1"/><circle cx="736" cy="76" r="2.6" fill="#0f172a"/><rect class="label-bg" x="760" y="60" width="128" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="764" y="74">Chemical Dosing</text><text x="764" y="88">Point</text></g>
          <g class="svg-label-item"><line x1="717" y1="368" x2="778" y2="338" stroke="#475569" stroke-width="1"/><circle cx="717" cy="368" r="2.6" fill="#0f172a"/><rect class="label-bg" x="624" y="302" width="186" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="717" y="318" text-anchor="middle">Loose Sludge / Complex</text></g>
          <g class="svg-label-item"><line x1="717" y1="494" x2="717" y2="508" stroke="#475569" stroke-width="1"/><circle cx="717" cy="494" r="2.6" fill="#0284C7"/><rect class="label-bg" x="620" y="510" width="194" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="717" y="527" text-anchor="middle">Blow-Down Outlet Valve</text></g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q6v2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: INTERNAL CONDITIONING TREE</text>
        <g data-step="1"><rect x="70" y="55" width="440" height="40" fill="none" stroke="#0f172a" stroke-width="2"/><text x="290" y="80" text-anchor="middle" font-size="12" font-weight="700">INTERNAL TREATMENT</text><line x1="60" y1="95" x2="60" y2="490" stroke="#0f172a" stroke-width="2"/></g>
        <g data-step="2"><rect x="95" y="120" width="415" height="55" fill="none" stroke="#0f172a" stroke-width="1.6"/><text x="110" y="152" font-size="11.5" font-weight="700">1. Colloidal (Tannin/Agar) -> Coats crystals</text><rect x="95" y="195" width="415" height="55" fill="none" stroke="#0f172a" stroke-width="1.6"/><text x="110" y="227" font-size="11.5" font-weight="700">2. Carbonate (Na2CO3) -> Low P CaCO3 sludge</text><rect x="95" y="270" width="415" height="55" fill="none" stroke="#0f172a" stroke-width="1.6"/><text x="110" y="302" font-size="11.5" font-weight="700">3. Phosphate (Na3PO4) -> High P soft sludge</text></g>
        <g data-step="3"><rect x="95" y="345" width="415" height="55" fill="none" stroke="#0f172a" stroke-width="1.6"/><text x="110" y="377" font-size="11.5" font-weight="700">4. Calgon -> Soluble Na2[Ca2(PO3)6] complex</text><rect x="95" y="420" width="415" height="55" fill="none" stroke="#0f172a" stroke-width="1.6"/><text x="110" y="452" font-size="11.5" font-weight="700">5. NaAlO2 -> Al(OH)3 floc traps silica</text></g>
        <g data-step="4"><rect x="575" y="140" width="260" height="240" rx="30" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="705" y1="80" x2="705" y2="235" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2s-arr)"/><line x1="705" y1="380" x2="705" y2="455" stroke="#0f172a" stroke-width="2" marker-end="url(#q6v2s-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="635" y="55" width="140" height="22" fill="#fff"/><text x="705" y="71" text-anchor="middle">Dosing Point</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="635" y="460" width="140" height="24" fill="#fff"/><text x="705" y="477" text-anchor="middle">Blow-Down Valve</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Internal Treatment)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Internal treatment:</strong> chemicals are added to boiler water (a) to precipitate scale-forming impurities as sludge, removable by blow-down, or (b) to convert them into compounds that stay dissolved and do no harm.</div>
      <p><strong>Phosphate conditioning:</strong> sodium phosphate reacts with hardness to form non-adherent soft sludge of Ca and Mg phosphates, removed by blow-down.</p>
      <p><strong>Carbonate conditioning (low-pressure boilers):</strong> sodium carbonate converts CaSO<sub>4</sub> into <strong>calcium carbonate</strong> as loose sludge, so hard scale does not form. <em>(CHECK: note says &ldquo;converted into sodium carbonate&rdquo;; the product is calcium carbonate: CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>SO<sub>4</sub>.)</em></p>`
    },
    {
      heading: 'Additional points — Definition, Principle & Internal vs. External Treatment',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Internal Treatment</strong> (also called <strong>sequestration or conditioning</strong>) is the addition of selected chemicals directly into boiler water inside the drum to convert scale-forming impurities either into <strong>soft, loose sludge</strong> (removable by blow-down) or into <strong>soluble complexes</strong> that do not precipitate onto heated metal tubes.
        </div>
        <p><strong>Internal vs. External Treatment:</strong> External treatment (lime-soda, zeolite, ion exchange) removes hardness impurities <em>before</em> water enters the boiler; internal treatment deals with the remaining residual hardness <em>inside</em> the boiler itself, especially as a supplement to external softening.</p>
      `
    },
    {
      heading: 'Additional points — Five Internal Conditioning Methods & Balanced Equations',
      icon: '&#9883;',
      html: `
        <ol>
          <li><strong>Colloidal Conditioning (Low-Pressure Boilers):</strong> Organic substances such as <strong>kerosene, tannin, agar-agar, or glue</strong> are added. They coat precipitating CaCO<sub>3</sub>/CaSO<sub>4</sub> nuclei with a protective colloidal film so particles remain loose and non-sticky for easy blow-down.</li>
          <li><strong>Carbonate Conditioning (Low-Pressure Boilers):</strong> Adding sodium carbonate shifts equilibrium to precipitate loose CaCO<sub>3</sub> sludge instead of hard CaSO<sub>4</sub> scale:
            <div class="eq">CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; (loose sludge) + Na<sub>2</sub>SO<sub>4</sub></div>
            <em>Why not for high pressure:</em> Above ~15 bar, Na<sub>2</sub>CO<sub>3</sub> hydrolyses to corrosive NaOH, causing caustic embrittlement.</li>
          <li><strong>Phosphate Conditioning (High-Pressure Boilers):</strong> Reacts with Ca<sup>2+</sup> and Mg<sup>2+</sup> to form soft, non-adherent phosphate sludge without releasing harmful excess alkali when selected by boiler water pH (keeping a small phosphate excess):
            <div class="eq">
              3CaCl<sub>2</sub> + 2Na<sub>3</sub>PO<sub>4</sub> &rarr; Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>&darr; + 6NaCl<br>
              3MgSO<sub>4</sub> + 2Na<sub>3</sub>PO<sub>4</sub> &rarr; Mg<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>&darr; + 3Na<sub>2</sub>SO<sub>4</sub>
            </div>
            <strong>pH Selection Rule:</strong> Use <strong>NaH<sub>2</sub>PO<sub>4</sub></strong> (acidic) when water is alkaline; <strong>Na<sub>2</sub>HPO<sub>4</sub></strong> (weakly alkaline) when slightly acidic/neutral; <strong>Na<sub>3</sub>PO<sub>4</sub></strong> (strongly alkaline) when water is too acidic.</li>
          <li><strong>Calgon Conditioning:</strong> <strong>Calgon</strong> is <strong>sodium hexametaphosphate</strong>, <code>Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>]</code>. Why calgon is useful: calcium ions are locked inside a stable, <strong>soluble complex ion</strong> so zero sludge forms and no precipitate deposits on boiler tubes:
            <div class="eq">2CaSO<sub>4</sub> + Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>] &rarr; Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>] (soluble complex) + 2Na<sub>2</sub>SO<sub>4</sub></div>
          </li>
          <li><strong>Sodium Aluminate Conditioning:</strong> Hydrolises inside boiler water to produce flocculent <strong>Al(OH)<sub>3</sub></strong>, which traps silica and fine suspended particles:
            <div class="eq">NaAlO<sub>2</sub> + 2H<sub>2</sub>O &rarr; NaOH + Al(OH)<sub>3</sub>&darr;</div>
          </li>
        </ol>
        <p><strong>Note on Other Conditioning:</strong> <em>Electrical and radioactive conditioning</em> are also mentioned in some textbooks as physical ways to keep scale from sticking—using sealed glass bulbs containing mercury or radioactive salts placed inside the water.</p>
      `
    },
    {
      heading: 'Additional points — Selection, Advantages, Limitations & Comparison',
      icon: '&#9878;',
      html: `
        <p><strong>Selection Criteria:</strong> Choice of conditioning method depends on <strong>boiler pressure, water pH, residual hardness, and operating cost</strong>.</p>
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Simple and <strong>cheap equipment</strong> (direct chemical dosing); (2) Phosphate works safely at high pressures without embrittlement; (3) Calgon prevents sludge completely and dissolves existing CaSO<sub>4</sub> scale; (4) Ideal backup to external softening.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Requires <strong>regular blow-down</strong> wasting hot water and heat; (2) Dissolved solids build up inside the boiler drum; (3) Carbonate causes caustic embrittlement at high pressure; (4) Best suited only as a <strong>supplement to external treatment</strong>, not for very hard raw water alone.
        </div>
        <div class="table-wrap">
          <table>
            <tr><th>Method</th><th>Chemical Added</th><th>Pressure</th><th>Product &amp; Action</th></tr>
            <tr><td><strong>Colloidal</strong></td><td>Kerosene, Tannin, Agar-agar, Glue</td><td>Low pressure</td><td>Coats particles so sludge stays non-sticky</td></tr>
            <tr><td><strong>Carbonate</strong></td><td>Na<sub>2</sub>CO<sub>3</sub></td><td>Low pressure only</td><td>Precipitates loose CaCO<sub>3</sub> sludge</td></tr>
            <tr><td><strong>Phosphate</strong></td><td>NaH<sub>2</sub>PO<sub>4</sub> / Na<sub>2</sub>HPO<sub>4</sub> / Na<sub>3</sub>PO<sub>4</sub></td><td>High pressure</td><td>Soft Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> / Mg<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub> sludge by pH</td></tr>
            <tr><td><strong>Calgon</strong></td><td>Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>]</td><td>Medium &amp; High P</td><td>Soluble complex Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>] (no sludge)</td></tr>
            <tr><td><strong>Sodium Aluminate</strong></td><td>NaAlO<sub>2</sub></td><td>Low / Medium P</td><td>Flocculent Al(OH)<sub>3</sub> traps silica &amp; fines</td></tr>
          </table>
        </div>
        <p><strong>Conclusion:</strong> Phosphate and Calgon conditioning are preferred for modern high-pressure boilers after external demineralization, while Colloidal, Carbonate, and Sodium Aluminate methods serve low-pressure boilers with scheduled blow-down.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Colloidal (Low P):</strong> Kerosene, tannin, agar-agar, glue (coat crystals).',
      '<strong>Carbonate (Low P):</strong> Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub> sludge (never High P).',
      '<strong>Phosphate (High P):</strong> NaH<sub>2</sub>PO<sub>4</sub> (alk.), Na<sub>2</sub>HPO<sub>4</sub> (weak alk.), Na<sub>3</sub>PO<sub>4</sub> (acidic).',
      '<strong>Calgon:</strong> Na<sub>2</sub>[Na<sub>4</sub>(PO<sub>3</sub>)<sub>6</sub>] &rarr; soluble Na<sub>2</sub>[Ca<sub>2</sub>(PO<sub>3</sub>)<sub>6</sub>].',
      '<strong>NaAlO<sub>2</sub>:</strong> Forms flocculent Al(OH)<sub>3</sub> trapping silica.'
    ],
    equations: 'CaSO4 + Na2CO3 -> CaCO3 + Na2SO4 | 3CaCl2 + 2Na3PO4 -> Ca3(PO4)2 + 6NaCl | 2CaSO4 + Na2[Na4(PO3)6] -> Na2[Ca2(PO3)6] + 2Na2SO4 | NaAlO2 + 2H2O -> NaOH + Al(OH)3',
    bullets: [
      'External removes hardness outside; internal handles residual hardness inside.',
      'Selection depends on boiler pressure, pH, hardness, and cost.',
      'Limitations: regular blow-down needed, TDS builds up.'
    ]
  },
  memory: {
    mnemonic: 'SLUDGE or DISSOLVE',
    expansion: [
      'Two aims: precipitate sludge OR keep dissolved',
      'Phosphate (any, soft sludge)',
      'Carbonate (low pressure)',
      'Keep old points: Calgon (dissolves) and Colloidal (coats)'
    ],
    story: 'Imagine keeping four helpers inside a boiling kettle: Colloidal wraps crystals in slippery raincoats; Carbonate & Phosphate drop loose soft mud ready for the drain; Calgon locks calcium inside a transparent cage so it stays completely dissolved; and Sodium Aluminate sweeps up floating silica dust!',
    flow: 'Residual Boiler Hardness -> Dosing (P-C-C-C + NaAlO2) -> Soft Sludge or Soluble Complex -> Blow-Down',
    revise30s: [
      'Colloidal = low P coating; Carbonate = low P CaCO3 sludge.',
      'Phosphate = high P sludge (choose NaH2PO4/Na2HPO4/Na3PO4 by pH).',
      'Calgon = Na2[Na4(PO3)6] forming soluble Na2[Ca2(PO3)6].',
      'NaAlO2 = Al(OH)3 floc trapping silica.'
    ]
  },
  flashcards: [
    { front: 'Write the chemical formula of Calgon and its reaction with CaSO4.', back: 'Sodium hexametaphosphate Na2[Na4(PO3)6]; 2CaSO4 + Na2[Na4(PO3)6] -> Na2[Ca2(PO3)6] (soluble) + 2Na2SO4.' },
    { front: 'How are the three sodium phosphates chosen based on boiler water pH?', back: 'NaH2PO4 when water is alkaline; Na2HPO4 when weakly alkaline/neutral; Na3PO4 when acidic.' },
    { front: 'Why is carbonate conditioning avoided in high-pressure boilers?', back: 'Excess Na2CO3 hydrolyzes at high pressure/temperature to NaOH, causing caustic embrittlement.' },
    { front: 'What is the role of sodium aluminate (NaAlO2) in internal treatment?', back: 'NaAlO2 + 2H2O -> NaOH + Al(OH)3; the flocculent Al(OH)3 traps silica and fine suspended particles.' },
    { front: 'Name four reagents used in colloidal conditioning.', back: 'Kerosene, tannin, agar-agar, and glue.' }
  ],
  quiz: [
    {
      q: 'Which internal treatment locks calcium ions in a soluble complex so no sludge forms?',
      options: ['Carbonate conditioning', 'Calgon conditioning', 'Colloidal conditioning', 'Sodium aluminate'],
      answer: 1,
      explain: 'Calgon (sodium hexametaphosphate) forms soluble Na2[Ca2(PO3)6].'
    },
    {
      q: 'Which phosphate salt should be dosed if boiler water is already too alkaline?',
      options: ['Na3PO4', 'NaH2PO4', 'Na2CO3', 'NaAlO2'],
      answer: 1,
      explain: 'NaH2PO4 is acidic and neutralizes excess alkalinity while precipitating calcium phosphate.'
    },
    {
      q: 'Why does colloidal conditioning prevent hard scale?',
      options: ['It raises pH above 13', 'It coats precipitates so they stay loose and non-sticky', 'It oxidizes iron', 'It evaporates calcium'],
      answer: 1,
      explain: 'Colloids like tannin, agar-agar, kerosene, and glue form a protective non-sticky sheath around nuclei.'
    }
  ],
  selfTest: [
    { q: 'Define internal treatment (conditioning) and contrast it with external treatment.', a: 'Internal treatment adds chemicals directly to boiler water to form loose sludge or soluble complexes; external treatment removes hardness before water enters the boiler.' },
    { q: 'Write the Calgon conditioning reaction and explain why Calgon is useful.', a: '2CaSO4 + Na2[Na4(PO3)6] -> Na2[Ca2(PO3)6] + 2Na2SO4. Calcium is locked in a soluble complex ion so no precipitate deposits on boiler tubes.' },
    { q: 'Explain phosphate conditioning and how NaH2PO4, Na2HPO4, and Na3PO4 are selected.', a: 'Converts Ca/Mg to soft phosphate sludge in high-pressure boilers without harmful alkali: NaH2PO4 for alkaline water, Na2HPO4 for weakly alkaline, Na3PO4 for acidic water.' },
    { q: 'Give the reactions and pressure limits for carbonate and sodium aluminate conditioning.', a: 'Carbonate (low P): CaSO4 + Na2CO3 -> CaCO3↓ + Na2SO4 (avoid at high P due to NaOH). Sodium aluminate: NaAlO2 + 2H2O -> NaOH + Al(OH)3↓ traps silica and fines.' },
    { q: 'State two advantages and three limitations of internal boiler water treatment.', a: 'Advantages: simple, cheap equipment; good supplement to external softening. Limitations: needs regular blow-down, dissolved solids build up, unsuited alone for very hard water.' }
  ],
  commonMistakes: [
    'Recommending Carbonate conditioning for high-pressure boilers (causes NaOH caustic embrittlement).',
    'Writing Calgon formula incorrectly instead of Na2[Na4(PO3)6] forming Na2[Ca2(PO3)6].',
    'Omitting Sodium Aluminate or Colloidal conditioning reagents (kerosene, tannin, agar-agar, glue).'
  ]
});
