window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 22,
  unit: 'Unit 4',
  code: 'U4-Q22',
  marks: 6,
  title: 'Properties of Lubricating Oils and Greases',
  keywords: 'viscosity Redwood viscometer 50 mL VI index 100F 210F flash fire point Pensky Martens Abel cloud pour point Conradson carbon residue aniline drop point cone penetrometer',
  diagrams: [
    {
      title: 'Fig. 4.3: Pensky-Martens Flash/Fire, Redwood Viscometer & Cloud-Pour Apparatuses',
      caption: 'Draw all 3 oil property test units cleanly: (1) Pensky-Martens closed cup with shutter flame & stirrer; (2) Redwood Viscometer with 50 mL Kohlrausch flask; (3) Cloud & Pour tube in freezing jacket.',
      drawSteps: [
        'Draw Left Pensky-Martens Apparatus: oil cup up to mark, air bath + burner, stirring paddles, thermometer, shutter + test flame for Flash (momentary) & Fire (>=5s).',
        'Draw Center Redwood Viscometer: silvered copper oil cup with agate orifice jet, ball valve rod, surrounding heating water bath, stirrer, and 50 mL Kohlrausch receiver flask.',
        'Draw Right Cloud & Pour Point Apparatus: flat-bottom glass jar holding oil + thermometer inside an air jacket immersed in freezing mixture.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Pensky-Martens, Redwood viscometer, and Cloud-Pour apparatus">
  <defs>
    <marker id="q22d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="24" text-anchor="middle" font-size="15.5" font-weight="800" fill="#0f172a">OIL TESTS I: PENSKY&ndash;MARTENS (FLASH/FIRE), REDWOOD VISCOMETER &amp; CLOUD&ndash;POUR</text>

  <!-- 1. Pensky-Martens -->
  <g data-step="1">
    <rect x="24" y="45" width="275" height="485" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="161" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b91c1c">1. PENSKY&ndash;MARTENS CUP</text>
    <text x="161" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">(Flash &amp; Fire Point of Lube Oils)</text>

    <!-- Air Bath Jacket -->
    <rect x="78" y="175" width="166" height="170" fill="#ffedd5" stroke="#0f172a" stroke-width="2"/>
    <!-- Brass Oil Cup -->
    <rect x="98" y="195" width="126" height="125" fill="#fef08a" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="98" y1="226" x2="224" y2="226" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="161" y="268" text-anchor="middle" font-size="11" font-weight="800" fill="#713f12">Oil up to Mark</text>
    <!-- Lid, Thermometer, Stirrer & Test Flame -->
    <rect x="94" y="185" width="134" height="12" fill="#64748b" stroke="#0f172a"/>
    <rect x="122" y="105" width="8" height="120" fill="#ffffff" stroke="#0f172a"/>
    <line x1="162" y1="120" x2="162" y2="295" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="145" y1="295" x2="179" y2="295" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Pilot Test Flame -->
    <path d="M 205 142 Q 198 164 205 182 Q 214 164 205 142 Z" fill="#f59e0b" stroke="#dc2626" stroke-width="1.5"/>
    <text x="205" y="132" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">Test Flame</text>
    <!-- Burner underneath -->
    <polygon points="150,362 161,346 172,362" fill="#f59e0b" stroke="#dc2626"/>
    <rect x="148" y="362" width="26" height="22" fill="#475569"/>

    <rect x="38" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#fca5a5"/>
    <text x="48" y="420" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Flash Point: momentary flash</text>
    <text x="48" y="440" font-size="10.5" font-weight="800" fill="#b91c1c">&bull; Fire Point: burns &ge; 5 sec</text>
    <text x="48" y="460" font-size="10.5" fill="#334155">&bull; Abel cup: low-flash-point oils</text>
    <text x="48" y="480" font-size="10.5" fill="#334155">&bull; Must exceed working machine</text>
    <text x="56" y="496" font-size="10.5" fill="#334155">temp for fire safety.</text>
  </g>

  <!-- 2. Redwood Viscometer -->
  <g data-step="2">
    <rect x="312" y="45" width="275" height="485" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="449" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">2. REDWOOD VISCOMETER</text>
    <text x="449" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">(Time in s for 50 mL Oil)</text>

    <!-- Heating Water Bath -->
    <rect x="358" y="135" width="182" height="165" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2"/>
    <!-- Inner Silvered Oil Cup -->
    <rect x="398" y="135" width="102" height="150" fill="#fef08a" stroke="#0f172a" stroke-width="2.2"/>
    <!-- Pointer & Ball Valve -->
    <line x1="449" y1="108" x2="449" y2="285" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="449" cy="285" r="7" fill="#dc2626" stroke="#0f172a"/>
    <!-- Thermometer & Stirrer -->
    <rect x="412" y="102" width="7" height="125" fill="#ffffff" stroke="#0f172a"/>
    <line x1="378" y1="115" x2="378" y2="270" stroke="#0f172a" stroke-width="2"/>
    <!-- Agate Jet Orifice -->
    <rect x="442" y="290" width="14" height="18" fill="#475569"/>
    <path d="M 449 308 L 449 338" stroke="#d97706" stroke-width="3" class="flow-anim" marker-end="url(#q22d1-arr)"/>
    <!-- 50 mL Kohlrausch Flask -->
    <circle cx="449" cy="368" r="24" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
    <rect x="441" y="335" width="16" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <text x="449" y="372" text-anchor="middle" font-size="9.5" font-weight="800" fill="#92400e">50 mL</text>

    <rect x="326" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
    <text x="336" y="420" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Flow time for 50 mL (Redwood s)</text>
    <text x="336" y="440" font-size="10.5" font-weight="800" fill="#5b21b6">&bull; VI = (L &minus; U) &times; 100 / (L &minus; H)</text>
    <text x="336" y="460" font-size="10.5" fill="#334155">&bull; U at 100 &deg;F; L, H match at 210 &deg;F</text>
    <text x="336" y="480" font-size="10.5" fill="#334155">&bull; High VI = steady across heat</text>
    <text x="336" y="498" font-size="10" fill="#b91c1c">&bull; Too low: film breaks; High: drag</text>
  </g>

  <!-- 3. Cloud & Pour Point -->
  <g data-step="3">
    <rect x="600" y="45" width="275" height="485" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="737" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">3. CLOUD &amp; POUR APPARATUS</text>
    <text x="737" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284c7">(Cold-Weather Wax &amp; Flow Limit)</text>

    <!-- Cooling Bath (Ice + Salt) -->
    <rect x="645" y="155" width="184" height="215" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.2"/>
    <text x="737" y="355" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">Freezing Mixture (Ice + Salt)</text>
    <!-- Metal Air Jacket -->
    <rect x="678" y="142" width="118" height="190" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <!-- Oil Jar -->
    <rect x="702" y="130" width="70" height="175" rx="8" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
    <rect x="733" y="98" width="8" height="145" fill="#ffffff" stroke="#0f172a"/>
    <text x="737" y="280" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">Oil Test Jar</text>
    <text x="665" y="232" font-size="9.5" font-weight="800" fill="#475569" transform="rotate(-90 665 232)">Air Jacket</text>

    <rect x="614" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="624" y="420" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Cloud Point: hazy wax crystals</text>
    <text x="624" y="440" font-size="10.5" font-weight="800" fill="#0369a1">&bull; Pour Point: lowest flow temp</text>
    <text x="624" y="460" font-size="10.5" fill="#334155">&bull; Tilt jar periodically for flow check</text>
    <text x="624" y="480" font-size="10.5" fill="#334155">&bull; Both must stay LOW for cold</text>
    <text x="632" y="496" font-size="10.5" fill="#334155">climates &amp; refrigerators.</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of Pensky-Martens, Redwood, and Cloud-Pour">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: FLASH/FIRE, REDWOOD &amp; CLOUD&ndash;POUR</text>
  <g data-step="1">
    <rect x="45" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="170" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">PENSKY&ndash;MARTENS</text>
    <rect x="95" y="185" width="150" height="145" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="115" y="205" width="110" height="105" fill="#e2e8f0" stroke="#000000" stroke-width="1.8"/>
    <line x1="170" y1="145" x2="170" y2="285" stroke="#000000" stroke-width="2"/>
    <text x="170" y="425" text-anchor="middle" font-size="11" fill="#000000">Air Bath + Stirrer + Test Flame</text>
  </g>
  <g data-step="2">
    <rect x="325" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">REDWOOD VISCOMETER</text>
    <rect x="375" y="160" width="150" height="130" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="405" y="160" width="90" height="115" fill="#e2e8f0" stroke="#000000" stroke-width="1.8"/>
    <circle cx="450" cy="355" r="24" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="360" text-anchor="middle" font-size="10.5" font-weight="700" fill="#000000">50 mL</text>
    <text x="450" y="425" text-anchor="middle" font-size="11" fill="#000000">Agate Jet &rarr; 50 mL Flask</text>
  </g>
  <g data-step="3">
    <rect x="605" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="730" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">CLOUD &amp; POUR</text>
    <rect x="655" y="165" width="150" height="165" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="685" y="155" width="90" height="150" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
    <rect x="705" y="145" width="50" height="135" fill="#e2e8f0" stroke="#000000" stroke-width="1.8"/>
    <text x="730" y="425" text-anchor="middle" font-size="11" fill="#000000">Freezing Bath + Air Jacket</text>
  </g>
</svg>`
    },
    {
      title: 'Fig. 4.4: Conradson Carbon Residue, Grease Drop-Point & Cone Penetrometer Apparatuses',
      caption: 'Draw all 3 remaining test setups cleanly: (1) Conradson enclosed crucible stack; (2) Grease Drop-Point heating bath; (3) Cone Penetrometer for consistency.',
      drawSteps: [
        'Draw Left Conradson Carbon Residue Apparatus: Porcelain crucible nested inside covered Skidmore iron crucible and sheet-iron outer crucible + hood heated by burner.',
        'Draw Center Grease Drop-Point Setup: Grease packed inside brass cup suspended below thermometer inside test tube & oil bath until first drop falls.',
        'Draw Right Cone Penetrometer: Dial gauge (0.1 mm), weighted sliding plunger & 150 g standard cone sinking into grease cup for 5 s.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Conradson carbon residue, grease drop point, and cone penetrometer">
  <defs>
    <marker id="q22d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="24" text-anchor="middle" font-size="15.5" font-weight="800" fill="#0f172a">OIL &amp; GREASE TESTS II: CONRADSON CARBON, DROP POINT &amp; PENETROMETER</text>

  <!-- 1. Conradson -->
  <g data-step="1">
    <rect x="24" y="45" width="275" height="485" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="161" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">1. CONRADSON CARBON</text>
    <text x="161" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">(% Residue = residue&times;100 / oil)</text>

    <!-- Chimney Hood -->
    <polygon points="105,180 217,180 185,120 137,120" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <rect x="148" y="96" width="26" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <!-- Outer Sheet Iron Crucible + Skidmore + Porcelain Crucible -->
    <rect x="98" y="180" width="126" height="145" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="118" y="206" width="86" height="98" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <path d="M 136 226 L 186 226 L 178 278 L 144 278 Z" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>
    <rect x="146" y="264" width="30" height="12" fill="#0f172a"/>
    <text x="161" y="252" text-anchor="middle" font-size="9.5" font-weight="800" fill="#5b21b6">Oil Sample</text>
    <!-- Burner -->
    <polygon points="148,358 161,334 174,358" fill="#f59e0b" stroke="#dc2626"/>

    <rect x="38" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="48" y="422" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Nested covered crucibles exclude air</text>
    <text x="48" y="444" font-size="10.5" fill="#334155">&bull; Pyrolyzes oil cleanly; cool &amp; weigh</text>
    <text x="48" y="466" font-size="10.5" font-weight="800" fill="#b91c1c">&bull; Should be LOW (avoids engine</text>
    <text x="56" y="484" font-size="10.5" font-weight="800" fill="#b91c1c">carbon soot fouling).</text>
  </g>

  <!-- 2. Grease Drop Point -->
  <g data-step="2">
    <rect x="312" y="45" width="275" height="485" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="449" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">2. GREASE DROP POINT</text>
    <text x="449" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">(Upper Service Temp Limit)</text>

    <!-- Heating Beaker Oil Bath -->
    <rect x="372" y="150" width="154" height="190" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
    <!-- Inner Glass Test Tube -->
    <rect x="415" y="128" width="68" height="186" rx="14" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <!-- Thermometer & Metal Grease Cup -->
    <rect x="445" y="98" width="8" height="122" fill="#ffffff" stroke="#0f172a"/>
    <path d="M 432 222 L 466 222 L 458 252 L 440 252 Z" fill="#f59e0b" stroke="#78350f" stroke-width="2"/>
    <!-- First Melting Drop -->
    <circle cx="449" cy="278" r="5" fill="#d97706"/>
    <text x="449" y="302" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b45309">1st Drop Falls!</text>

    <rect x="326" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#fde68a"/>
    <text x="336" y="422" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Grease softens from solid-like gel</text>
    <text x="336" y="444" font-size="10.5" font-weight="800" fill="#b45309">&bull; Temp when 1st drop falls = Drop Pt</text>
    <text x="336" y="466" font-size="10.5" fill="#334155">&bull; Defines upper working temp limit</text>
    <text x="336" y="486" font-size="10.5" fill="#334155">before grease leaks out of bearings.</text>
  </g>

  <!-- 3. Cone Penetrometer -->
  <g data-step="3">
    <rect x="600" y="45" width="275" height="485" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="737" y="70" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">3. CONE PENETROMETER</text>
    <text x="737" y="88" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9">(Grease Consistency Test)</text>

    <!-- Stand & Dial Gauge -->
    <rect x="642" y="135" width="12" height="230" fill="#475569"/>
    <rect x="630" y="365" width="215" height="14" fill="#334155"/>
    <circle cx="745" cy="145" r="28" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
    <line x1="745" y1="145" x2="762" y2="132" stroke="#dc2626" stroke-width="2.2"/>
    <text x="745" y="164" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0f172a">0.1 mm Dial</text>

    <!-- Plunger & Standard Cone -->
    <line x1="745" y1="173" x2="745" y2="255" stroke="#0f172a" stroke-width="4"/>
    <polygon points="718,255 772,255 745,305" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
    <line x1="792" y1="255" x2="792" y2="298" stroke="#7c3aed" stroke-width="2.4" marker-end="url(#q22d2-arr)"/>
    <text x="822" y="280" font-size="9.5" font-weight="800" fill="#5b21b6">5 sec</text>

    <!-- Grease Sample Cup -->
    <rect x="695" y="292" width="100" height="73" fill="#fde68a" stroke="#0f172a" stroke-width="2"/>
    <text x="745" y="345" text-anchor="middle" font-size="10.5" font-weight="800" fill="#78350f">Grease Cup</text>

    <rect x="614" y="400" width="247" height="114" rx="6" fill="#ffffff" stroke="#c4b5fd"/>
    <text x="624" y="422" font-size="10.5" font-weight="800" fill="#0f172a">&bull; Depth (0.1 mm units) sunk in 5 s</text>
    <text x="624" y="444" font-size="10.5" font-weight="800" fill="#5b21b6">&bull; Higher value = Softer grease</text>
    <text x="624" y="466" font-size="10.5" fill="#334155">&bull; Aniline Pt: temp equal vol oil +</text>
    <text x="632" y="484" font-size="10.5" fill="#334155">aniline mix (high protects seals).</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of Conradson, Drop point, and Penetrometer">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: CONRADSON, DROP POINT &amp; PENETROMETER</text>
  <g data-step="1">
    <rect x="45" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="170" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">CONRADSON CARBON</text>
    <polygon points="115,190 225,190 190,140 150,140" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="115" y="190" width="110" height="125" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="140" y="215" width="60" height="75" fill="#e2e8f0" stroke="#000000" stroke-width="1.8"/>
    <text x="170" y="425" text-anchor="middle" font-size="11" fill="#000000">Air-free Pyrolysis Crucibles</text>
  </g>
  <g data-step="2">
    <rect x="325" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">DROP POINT TEST</text>
    <rect x="375" y="165" width="150" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="415" y="145" width="70" height="165" fill="#ffffff" stroke="#000000" stroke-width="1.8"/>
    <path d="M 432 225 L 468 225 L 460 255 L 440 255 Z" fill="#e2e8f0" stroke="#000000" stroke-width="1.8"/>
    <circle cx="450" cy="278" r="5" fill="#000000"/>
    <text x="450" y="425" text-anchor="middle" font-size="11" fill="#000000">Temp of First Molten Drop</text>
  </g>
  <g data-step="3">
    <rect x="605" y="85" width="250" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="730" y="118" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">CONE PENETROMETER</text>
    <circle cx="730" cy="175" r="24" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <line x1="730" y1="199" x2="730" y2="260" stroke="#000000" stroke-width="3"/>
    <polygon points="705,260 755,260 730,305" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <rect x="680" y="295" width="100" height="65" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="730" y="425" text-anchor="middle" font-size="11" fill="#000000">5s Cone Depth (0.1 mm)</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Properties of Lubricating Oils)',
      icon: '&#128221;',
      html: `<p><strong>List:</strong> viscosity and viscosity index; flash and fire point; carbon residue; cloud and pour point; neutralisation number (acid value).</p>
      <p><strong>Flash point:</strong> minimum temperature at which oil gives enough vapour to ignite momentarily when a standard flame is brought near it in standard apparatus. <strong>Fire point:</strong> minimum temperature at which vapours burn continuously for at least 5 s. Good oil: flash point above working temperature, for safety in storage, transport and use.</p>
      <p><strong>Abel&rsquo;s apparatus</strong> <em>(CHECK: as in notes; Pensky-Martens is the usual apparatus for lubricating oils — see VERIFY.md)</em>: brass oil cup with lid and test-flame arrangement; copper water bath with outlet tap and heating coil; stirrer for uniform temperature; three legs with levelling screws. <strong>Working:</strong> fill bath and cup; insert stirrer and thermometer; close shutter; light test flame; heat at about 1 &deg;C per min; at every degree open shutter and apply flame; first flash = flash point; continue till it burns 5 s = fire point.</p>
      <p><strong>Carbon residue:</strong> oil decomposes on heating and deposits carbon in IC engine, leading to detonation; less deposit is better. <strong>Conradson apparatus:</strong> known mass of oil in silica crucible, inside an iron crucible with lid for escape of volatiles, inside a wrought iron crucible with chimney-shaped iron hood. Heat about 10 min till flame appears, slow heating 5 min more, then strong heating about 15 min; cool and weigh. <strong>% carbon = mass of residue &times; 100 / mass of oil</strong>.</p>
      <p><strong>Cloud point:</strong> temperature at which oil cooled at a standard rate turns cloudy. <strong>Pour point:</strong> temperature at which it stops flowing. They show suitability for cold conditions. <strong>Apparatus and working:</strong> flat-bottomed glass tube with oil and cork, in an air jacket, in ice + salt freezing mixture; thermometers in mixture and tube; at every 1 &deg;C fall take out and observe; cloudiness = cloud point; no flow = pour point.</p>`
    },
    {
      heading: 'Additional points — Viscosity, Redwood Viscometer & Viscosity Index (Fig. 4.3)',
      icon: '&#128208;',
      html: `
        <p><strong>1. Viscosity (Redwood Viscometer):</strong> Internal resistance of oil layers sliding past one another. Too low viscosity fails to sustain an oil film under load, causing wear; excessively high viscosity creates fluid drag and wastes power. Measured in the <strong>Redwood Viscometer</strong> (Fig. 4.3) as the <strong>time in seconds required for 50 mL of test oil</strong> to drain through a standard agate jet orifice at a fixed temperature.</p>
        <p><strong>2. Viscosity Index (VI):</strong> Measures how little an oil’s viscosity changes with rising temperature (higher VI = more stable viscosity over broad heat). Determined from test-oil viscosity <code>U</code> at <strong>100 &deg;F</strong> compared against two reference series sharing the <strong>same viscosity at 210 &deg;F</strong> (low-VI oil <code>L</code> with VI=0, high-VI oil <code>H</code> with VI=100):</p>
        <div class="eq">VI = [ (L &minus; U) &times; 100 ] / (L &minus; H)</div>
      `
    },
    {
      heading: 'Additional points — Flash & Fire Point, Cloud & Pour Point, and Carbon Residue (Fig. 4.3 & 4.4)',
      icon: '&#128293;',
      html: `
        <p><strong>3. Flash Point &amp; Fire Point (Pensky&ndash;Martens Apparatus):</strong> <strong>Flash point</strong> is the lowest temperature at which oil releases sufficient vapour to give a <strong>momentary flash</strong> when a small test flame is applied; <strong>Fire point</strong> is the lowest temperature at which vapours continue burning steadily for <strong>at least 5 seconds</strong>. For lubricating oils, determined using the <strong>Pensky&ndash;Martens closed-cup apparatus</strong> (<strong>Abel apparatus</strong> is used for low-flash-point oils such as kerosene). <em>Method:</em> Fill brass cup to mark, close shutter lid, heat slowly via air bath with constant stirring, introduce test flame at regular temperature intervals to note momentary flash, and continue heating to observe 5 s continuous flame. Both points must lie safely above machine operating temperature.</p>
        <p><strong>4. Cloud Point &amp; Pour Point:</strong> <strong>Cloud point</strong> is the temperature at which cooled oil turns cloudy/hazy due to paraffin wax separation; <strong>Pour point</strong> is the lowest temperature at which oil still flows under gravity. <em>Method:</em> Cool oil inside a glass jar nested within an air jacket surrounded by freezing mixture; inspect regularly for wax haze (cloud point), then tilt horizontally to detect flow stoppage (pour point). Both must stay very low for sub-zero engines and refrigerator compressors.</p>
        <p><strong>5. Carbon Residue (Conradson Apparatus):</strong> Measures coking tendency inside hot cylinders. <em>Method:</em> A weighed oil sample inside nested porcelain, Skidmore iron, and outer sheet-iron crucibles is heated without free air until all volatile vapours pyrolyze away, cooled in a desiccator, and weighed: <code>% Carbon Residue = (mass of residue &times; 100) / mass of oil</code>. Good engine oils must exhibit low carbon residue.</p>
      `
    },
    {
      heading: 'Additional points — Aniline Point, Chemical Values, Grease Tests & Ideal Summary',
      icon: '&#9878;',
      html: `
        <p><strong>6. Aniline Point &amp; Chemical Stability Numbers:</strong></p>
        <ul>
          <li><strong>Aniline Point:</strong> The lowest equilibrium temperature at which equal volumes of lubricating oil and freshly distilled aniline become completely miscible into one uniform phase. Because aromatic compounds dissolve aniline readily at low temperatures, a <strong>high aniline point signifies paraffinic oil with minimal aromatic content</strong>, meaning far less chemical swelling, softening, or cracking of elastomer rubber seals, hoses, and O-rings.</li>
          <li><strong>Acid Value (Neutralisation Number):</strong> Milligrams of KOH needed to neutralize free fatty/organic acids in 1 g of oil; an ideal fresh or operating oil maintains a <strong>very low acid value</strong> to prevent rusting and corrosion of copper/brass/steel bearing shells.</li>
          <li><strong>Saponification Value:</strong> Milligrams of KOH needed to saponify 1 g of oil; since pure mineral hydrocarbons do not saponify, it accurately detects adulteration or intentional blending of vegetable/animal fats.</li>
          <li><strong>Emulsification Number (Steam Emulsion Number):</strong> Measures how fast an oil-and-water emulsion breaks apart cleanly after steam agitation; turbine and compressor oils must exhibit a <strong>very low emulsification number</strong> so condensed water drains rapidly instead of forming corrosive mayonnaise-like sludge.</li>
        </ul>
        <p><strong>7. Testing of Semi-Solid Greases (Fig. 4.4):</strong></p>
        <ul>
          <li><strong>Drop Point:</strong> Temperature at which a grease sample packed inside a standard metal orifice cup softens sufficiently under steady heating that its <strong>first molten drop detaches and falls</strong>. Drop point fixes the safe <strong>upper operating temperature limit</strong> before soap structure collapses and leaks out.</li>
          <li><strong>Consistency (Cone Penetration Test):</strong> Mechanical firmness measured as the vertical depth (in 0.1 mm tenths of a millimetre) sunk by a standard 150 g weighted cone falling freely into a leveled grease cup for exactly 5 seconds at 25 &deg;C; a <strong>higher cone-penetration number indicates a softer, more pumpable grease</strong>.</li>
        </ul>
        <p><strong>Conclusion:</strong> For reliable industrial protection, choose an oil with appropriate Redwood viscosity, high VI, high flash/fire points, low cloud/pour points, low Conradson carbon residue, high aniline point, and very low acid/emulsification numbers.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Redwood (50 mL time)', 'VI = (L-U)x100/(L-H) (100 F/210 F)', 'Flash vs Fire (5 s)', 'Pensky-Martens vs Abel', 'Cloud vs Pour point', 'Conradson Carbon Residue', 'Aniline point (seals)', 'Drop point & Cone Penetration'],
    equations: 'VI = (L &minus; U) &times; 100 / (L &minus; H) &nbsp; (U at 100 &deg;F; same viscosity at 210 &deg;F) | % Carbon = (wt residue &times; 100) / wt oil',
    bullets: [
      'Flash = momentary flicker; Fire = >=5 s steady burn; measured on lubricating oils by Pensky-Martens (Abel = low flash oils).',
      'Low cloud & pour points ensure cold-climate pumping; low Conradson carbon stops engine fouling.',
      'High aniline point protects rubber seals; grease Drop Point fixes max temp while Cone Penetration measures softness.'
    ]
  },
  memory: {
    mnemonic: 'V-F-C-C-N',
    expansion: [
      'Viscosity / VI',
      'Flash (momentary) & Fire (5 s); Abel: Cup–Bath–Stirrer–Screws, 1 °C/min',
      'Carbon: Conradson 3 crucibles, 10–5–15 min',
      'Cloud (hazy) / Pour (stops), ice + salt',
      'Neutralisation number'
    ],
    story: 'Think of driving a car from Antarctica (-20 C) to Sahara (+50 C): oil needs LOW Pour point not to freeze, HIGH Flash point not to catch fire, HIGH VI not to thin out, LOW Carbon so pistons stay spotless, and HIGH Aniline so seals never swell!',
    flow: 'Viscosity (Redwood 50 mL) &amp; VI &rarr; Flash/Fire &rarr; Cloud/Pour &rarr; Carbon Residue &rarr; Aniline &rarr; Grease Drop/Cone',
    revise30s: [
      'Check VI equation carefully: U, L, H at 100 °F where L and H match test oil at 210 °F.',
      'Specify Pensky-Martens for lubricating oils and Abel for low flash-point oils.',
      'Contrast Drop Point (upper working temp of grease) vs Cone Penetration (higher value = softer grease).'
    ]
  },
  flashcards: [
    { front: 'Write the Viscosity Index (VI) formula and define U, L, and H.', back: 'VI = (L - U) × 100 / (L - H), where U is test oil viscosity at 100 °F, and L & H are viscosities at 100 °F of low- and high-VI standards matching U at 210 °F.' },
    { front: 'Distinguish Flash Point from Fire Point and state which apparatus tests lube oils vs light oils.', back: 'Flash = momentary flicker; Fire = continuous burn for >=5 s. Pensky-Martens tests lubricating oils; Abel apparatus tests low-flash oils.' },
    { front: 'Why is a high Aniline Point desirable for oils contacting rubber O-rings and seals?', back: 'High aniline point indicates low aromatic hydrocarbon content, minimizing chemical swelling and softening of rubber seals.' },
    { front: 'What do Drop Point and Cone Penetration measure in lubricating greases?', back: 'Drop point sets the upper working temperature limit (1st drop falls); higher cone penetration indicates softer grease consistency.' }
  ],
  quiz: [
    {
      q: 'What exact volume of oil is timed during a standard Redwood Viscometer test?',
      options: ['10 mL', '50 mL', '250 mL', '1000 mL'],
      answer: 1,
      explain: 'Redwood viscosity is reported in seconds required for 50 mL of test oil to flow through the agate jet.'
    },
    {
      q: 'What distinguishes Fire Point from Flash Point experimentally?',
      options: ['Oil stops flowing inside an ice bath', 'Vapours continue burning steadily for at least 5 seconds', 'The first haze of wax appears', 'Carbon soot coats the thermometer'],
      answer: 1,
      explain: 'Flash point gives a momentary flicker, whereas Fire point sustains burning for at least 5 seconds.'
    },
    {
      q: 'For a lubricating grease, what does a higher Cone Penetration value signify?',
      options: ['Higher melting point', 'Softer grease consistency', 'Higher aromatic aniline miscibility', 'Lower pour point'],
      answer: 1,
      explain: 'The deeper the standard weighted cone sinks in 5 seconds (larger penetration value), the softer the grease.'
    }
  ],
  selfTest: [
    { q: 'Define Viscosity and explain how the Redwood Viscometer and VI formula evaluate oil.', a: 'Flow resistance timed for 50 mL oil through agate jet; VI = (L-U)×100/(L-H) at 100 °F (L, H matched at 210 °F) measures temp stability.' },
    { q: 'Define Flash Point & Fire Point and describe the Pensky-Martens test procedure.', a: 'Flash = momentary flash; Fire = >=5 s steady burn. Heat stirred closed cup, insert test flame regularly; Abel is used for low-flash oils.' },
    { q: 'Explain Cloud Point and Pour Point and how they are tested.', a: 'Cloud = hazy wax appearance; Pour = lowest flow temperature. Cool jar in air jacket + freezing mixture, check haze then tilt.' },
    { q: 'How is Carbon Residue determined in the Conradson apparatus and why must it stay low?', a: 'Oil pyrolyzes in air-free nested crucibles; % = residue×100/oil. Must be low to avoid hard engine carbon fouling.' },
    { q: 'Explain Aniline Point, Drop Point, and Cone Penetration consistency.', a: 'Aniline point = miscibility temp with equal aniline (high spares rubber seals); Drop point = grease upper temp; Cone penetration = softness (higher = softer).' }
  ],
  commonMistakes: [
    'Using Fahrenheit mix-ups in VI: test viscosity U, L, H are compared at 100 °F for oils having EQUAL viscosity at 210 °F.',
    'Saying Pensky-Martens is for low-flash petrol/kerosene — Pensky-Martens is for lubricating oils, while Abel is for low-flash-point oils.',
    'Thinking high Cone Penetration means harder grease — deeper sinking means SOFTER grease!'
  ]
});
