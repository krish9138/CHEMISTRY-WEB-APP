window.QUESTIONS.push(
  {
    id: 20,
    unit: 'Unit 4',
    code: 'U4-Q20',
    title: 'Lubricants: Definition, Functions & Classification (Solid, Semi-Solid & Liquid)',
    keywords: 'lubricant lubrication functions classification solid graphite MoS2 semi-solid grease soap liquid vegetable animal mineral blended synthetic',
    cap: 'Fig. 4.1: Lubricant Classification Hierarchy & Layered Hexagonal Structure of Graphite Solid Lubricant (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q20-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <marker id="q20-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CLASSIFICATION OF LUBRICANTS &amp; GRAPHITE LAYERED STRUCTURE</text>

      <!-- LEFT PANEL: CLASSIFICATION TREE -->
      <rect x="20" y="38" width="448" height="368" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="144" y="52" width="200" height="32" rx="6" fill="#1d4ed8"/>
      <text x="244" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ffffff">LUBRICANTS (By Physical State)</text>

      <!-- Tree connectors -->
      <line x1="244" y1="84" x2="244" y2="104" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="88" y1="104" x2="392" y2="104" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="88" y1="104" x2="88" y2="122" stroke="#0f172a" stroke-width="1.6" marker-end="url(#q20-arrow)"/>
      <line x1="244" y1="104" x2="244" y2="122" stroke="#0f172a" stroke-width="1.6" marker-end="url(#q20-arrow)"/>
      <line x1="392" y1="104" x2="392" y2="122" stroke="#0f172a" stroke-width="1.6" marker-end="url(#q20-arrow)"/>

      <!-- 1. Solid Lubricants -->
      <rect x="30" y="124" width="122" height="128" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
      <text x="91" y="143" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f172a">1. SOLID</text>
      <text x="91" y="162" text-anchor="middle" font-size="9.8" fill="#1e3a8a">&bull; Graphite</text>
      <text x="91" y="179" text-anchor="middle" font-size="9.8" fill="#1e3a8a">&bull; MoS₂ (Sandwich)</text>
      <text x="91" y="196" text-anchor="middle" font-size="9.8" fill="#1e3a8a">&bull; Talc &amp; Mica</text>
      <text x="91" y="218" text-anchor="middle" font-size="8.8" fill="#475569">High Temp / Load</text>
      <text x="91" y="231" text-anchor="middle" font-size="8.8" fill="#475569">Where liquid fails</text>

      <!-- 2. Semi-Solid Lubricants -->
      <rect x="166" y="124" width="144" height="128" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="238" y="143" text-anchor="middle" font-size="10.8" font-weight="700" fill="#713f12">2. SEMI-SOLID</text>
      <text x="238" y="162" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">Greases &amp; Vaseline</text>
      <text x="238" y="180" text-anchor="middle" font-size="9" fill="#475569">(Oil + Metallic Soap)</text>
      <text x="238" y="197" text-anchor="middle" font-size="9.2" fill="#713f12">&bull; Ca-soap (Waterproof)</text>
      <text x="238" y="213" text-anchor="middle" font-size="9.2" fill="#713f12">&bull; Na-soap (High temp)</text>
      <text x="238" y="229" text-anchor="middle" font-size="9.2" fill="#713f12">&bull; Li-soap (Multi-purpose)</text>

      <!-- 3. Liquid Lubricants -->
      <rect x="324" y="124" width="132" height="128" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="390" y="143" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">3. LIQUID OILS</text>
      <text x="334" y="162" font-size="9.5" fill="#0f172a">1. Vegetable (Castor)</text>
      <text x="334" y="179" font-size="9.5" fill="#0f172a">2. Animal (Whale/Lard)</text>
      <text x="334" y="196" font-size="9.5" fill="#0f172a">3. Mineral (Petroleum)</text>
      <text x="334" y="213" font-size="9.5" font-weight="700" fill="#1d4ed8">4. Blended (+Additives)</text>
      <text x="334" y="230" font-size="9.5" font-weight="700" fill="#166534">5. Synthetic (Silicones)</text>

      <!-- 6 Functions Box at bottom left -->
      <rect x="30" y="268" width="426" height="122" rx="6" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.4"/>
      <text x="243" y="288" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Six Core Functions (W-C-E-M-S-C)</text>
      <text x="44" y="309" font-size="9.8" fill="#0f172a">1. Reduces Wear, Tear &amp; Friction</text>
      <text x="248" y="309" font-size="9.8" fill="#0f172a">4. Lowers Maintenance &amp; Running Cost</text>
      <text x="44" y="330" font-size="9.8" fill="#0f172a">2. Acts as Coolant (Carries heat)</text>
      <text x="248" y="330" font-size="9.8" fill="#0f172a">5. Acts as Seal (IC Engine Piston rings)</text>
      <text x="44" y="351" font-size="9.8" fill="#0f172a">3. Increases Machine Efficiency</text>
      <text x="248" y="351" font-size="9.8" fill="#0f172a">6. Prevents Rust &amp; Surface Corrosion</text>
      <text x="243" y="376" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Blended Oil Additives: VI Improvers, Antioxidants, Oiliness Carriers, Pour Depressants</text>

      <!-- RIGHT PANEL: GRAPHITE LAYERED STRUCTURE -->
      <rect x="482" y="38" width="258" height="368" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="611" y="60" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Graphite Lubricating Structure</text>
      <text x="611" y="76" text-anchor="middle" font-size="9.8" fill="#475569">(Layered Hexagonal sp² Carbon Sheets)</text>

      <!-- Top Graphene Layer (Hexagonal Tilted Rings) -->
      <g stroke="#0f172a" stroke-width="1.6" fill="#dbeafe" fill-opacity="0.45">
        <polygon points="520,120 550,104 585,112 585,134 550,144 520,136"/>
        <polygon points="585,112 620,104 655,112 655,134 620,144 585,134"/>
        <polygon points="655,112 685,104 712,118 695,138 655,134"/>
      </g>
      <!-- Top Shear Arrow -->
      <line x1="535" y1="95" x2="685" y2="95" stroke="#dc2626" stroke-width="2" marker-end="url(#q20-red)"/>
      <text x="610" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Easy Sliding Shear &rarr;</text>

      <!-- Weak van der Waals vertical dashed bonds (3.35 A gap) -->
      <line x1="550" y1="144" x2="550" y2="208" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="620" y1="144" x2="620" y2="208" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="685" y1="138" x2="685" y2="208" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="530" y="164" width="162" height="26" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="1"/>
      <text x="611" y="176" text-anchor="middle" font-size="9.2" font-weight="700" fill="#991b1b">Weak van der Waals Forces</text>
      <text x="611" y="187" text-anchor="middle" font-size="8.8" fill="#7f1d1d">(Large 3.35 &Aring; interlayer gap)</text>

      <!-- Middle Graphene Layer -->
      <g stroke="#0f172a" stroke-width="1.6" fill="#e2e8f0" fill-opacity="0.55">
        <polygon points="520,218 550,202 585,210 585,232 550,242 520,234"/>
        <polygon points="585,210 620,202 655,210 655,232 620,242 585,232"/>
        <polygon points="655,210 685,202 712,216 695,236 655,232"/>
      </g>
      <line x1="685" y1="252" x2="535" y2="252" stroke="#1e3a8a" stroke-width="2" marker-end="url(#q20-arrow)"/>

      <!-- Weak van der Waals vertical dashed bonds 2 -->
      <line x1="550" y1="242" x2="550" y2="292" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="620" y1="242" x2="620" y2="292" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="685" y1="236" x2="685" y2="292" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>

      <!-- Bottom Graphene Layer -->
      <g stroke="#0f172a" stroke-width="1.6" fill="#dbeafe" fill-opacity="0.45">
        <polygon points="520,304 550,288 585,296 585,318 550,328 520,320"/>
        <polygon points="585,296 620,288 655,296 655,318 620,328 585,318"/>
        <polygon points="655,296 685,288 712,302 695,322 655,318"/>
      </g>

      <rect x="498" y="340" width="226" height="52" rx="5" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.1"/>
      <text x="611" y="357" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Why Graphite &amp; MoS₂ Lubricate:</text>
      <text x="611" y="371" text-anchor="middle" font-size="9" fill="#0f172a">Strong covalent bonds within sheets,</text>
      <text x="611" y="384" text-anchor="middle" font-size="9" fill="#0f172a">but layers slide smoothly under shear!</text>
    </svg>`,
    body: `
      <h3>1. Formal Definitions</h3>
      <ul>
        <li><strong>Lubricant:</strong> Any substance (liquid, semi-solid, or solid) introduced between two moving, sliding, or rolling metallic surfaces to reduce frictional resistance, heat generation, and mechanical wear.</li>
        <li><strong>Lubrication:</strong> The process or engineering technique of applying a lubricant film between moving parts to separate their surface asperities (microscopic peaks and valleys).</li>
      </ul>

      <h3>2. Six Essential Functions of Lubricants</h3>
      <ol>
        <li><strong>Reduces Friction, Wear &amp; Seizure:</strong> Keeps sliding metal asperities physically separated, avoiding metal-to-metal welding (seizure) and abrasive wear.</li>
        <li><strong>Acts as a Coolant:</strong> Absorbs and carries away frictional heat generated in high-speed bearings, gears, and IC engines, preventing thermal distortion.</li>
        <li><strong>Increases Machine Efficiency:</strong> Minimizes energy lost overcoming friction, boosting mechanical output and lowering power/fuel consumption.</li>
        <li><strong>Reduces Maintenance &amp; Running Cost:</strong> Prevents premature failure of expensive bearings, shafts, and gears.</li>
        <li><strong>Acts as a Mechanical Seal:</strong> Forms an airtight oil seal between piston rings and cylinder walls in IC engines, preventing high-pressure combustion gas blow-by.</li>
        <li><strong>Prevents Corrosion &amp; Washes Contaminants:</strong> Coats metal surfaces against moisture/acids and flushes out wear debris and carbon soot.</li>
      </ol>

      <h3>3. Complete Classification Based on Physical State</h3>
      <h4>A. Solid Lubricants (Used at Extreme Temperatures, Heavy Loads &amp; Vacuum)</h4>
      <p>Used where liquid oils squeeze out, decompose, or contaminate products (railway tracks, kiln bearings, space equipment):</p>
      <ul>
        <li><strong>Graphite (Most Common):</strong> Flat hexagonal sheets of sp<sup>2</sup>-hybridized carbon atoms held strongly by covalent C–C bonds (1.42 &Aring;) within each layer, while adjacent layers are separated by <strong>3.35 &Aring;</strong> and held by <strong>weak van der Waals forces</strong> (Fig. 4.1). Under tangential shear, parallel sheets glide effortlessly over each other. Usable up to ~370 &deg;C in air (used dry or suspended in oil as <em>Oildag</em> or in water as <em>Aquadag</em>).</li>
        <li><strong>Molybdenum Disulphide (MoS<sub>2</sub>):</strong> Sandwich structure where a sheet of Mo atoms lies between two sheets of S atoms; weak S–S van der Waals forces allow ultra-low friction even in <strong>high vacuum</strong> (aerospace/satellites) up to 400 &deg;C.</li>
        <li><strong>Others:</strong> Talc, Mica, Soapstone, Boron Nitride, PTFE powder.</li>
      </ul>

      <h4>B. Semi-Solid Lubricants (Greases &amp; Vaselines)</h4>
      <p>Prepared by dispersing a <strong>metallic soap thickener</strong> (7–18%) inside a petroleum lubricating oil (80–90%) via saponification. Used in slow-speed heavy bearings, open gears, vertical shafts where liquid oil would drip out, and dusty environments (to seal out dirt):</p>
      <ul>
        <li><strong>Calcium-Soap (Cup) Grease:</strong> Water-insoluble and cheap; used in water pumps and tractors (max temp ~80 &deg;C).</li>
        <li><strong>Sodium-Soap Grease:</strong> Handles higher temperatures (up to 175 &deg;C) for ball/roller bearings, but dissolves in water.</li>
        <li><strong>Lithium-Soap Grease:</strong> All-purpose, water-resistant, and stable from &minus;20 &deg;C to 150 &deg;C (automotive chassis &amp; wheel bearings).</li>
        <li><strong>Aluminium-Soap Grease:</strong> Transparent, highly adhesive (used in chains and oscillating gears).</li>
      </ul>

      <h4>C. Liquid Lubricants (Lubricating Oils)</h4>
      <p>Most widely used class because they lubricate, cool, and seal simultaneously. Subdivided into five groups:</p>
      <table>
        <tr><th>Subtype</th><th>Source &amp; Examples</th><th>Key Properties &amp; Uses</th></tr>
        <tr><td><strong>1. Vegetable Oils</strong></td><td>Castor oil, Olive oil, Palm oil, Rapeseed oil</td><td>High <strong>oiliness</strong> (polar fatty acid esters), but oxidize/gum quickly; used as blending additives.</td></tr>
        <tr><td><strong>2. Animal Oils</strong></td><td>Whale oil, Tallow oil, Lard oil, Neat’s foot oil</td><td>Excellent oiliness; costly and rancidify easily; used mainly for blending.</td></tr>
        <tr><td><strong>3. Mineral / Petroleum Oils</strong></td><td>Crude oil distillation residue (C<sub>17</sub>–C<sub>30</sub> hydrocarbons)</td><td>Cheap, abundant, chemically stable; lower oiliness on their own.</td></tr>
        <tr><td><strong>4. Blended Oils</strong></td><td>Mineral oil + specialized chemical additives</td><td><strong>Modern engine oils:</strong> Add VI improvers (polyisobutylene), antioxidants (phenols), oiliness carriers (fatty acids), &amp; pour-point depressants.</td></tr>
        <tr><td><strong>5. Synthetic Oils</strong></td><td>Silicones, Polyglycols, Diesters, Chlorofluorocarbons</td><td>Extreme thermal/chemical stability (&minus;50 &deg;C to 300 &deg;C); jet engines &amp; submarines.</td></tr>
      </table>

      <h3>4. Essential Lubricating Oil Additives (Used in Blended Oils)</h3>
      <p>Because pure mineral oil cannot meet severe modern engine conditions alone, blended oils incorporate specific chemical additives:</p>
      <ul>
        <li><strong>Oiliness Carriers:</strong> Polar fatty acids (oleic/stearic acid) or vegetable esters that improve metal-surface adsorption under boundary loads.</li>
        <li><strong>Viscosity Index (VI) Improvers:</strong> High-molecular-weight polymers (polyisobutylene, polymethacrylates) that coil up when cold and uncoil when hot to prevent oil thinning.</li>
        <li><strong>Antioxidants (Inhibitors):</strong> Aromatic amines or hindered phenols that prevent sludge, varnish, and corrosive acid formation at elevated engine temperatures.</li>
        <li><strong>Detergents &amp; Dispersants:</strong> Metal sulphonates/phenates that keep carbon soot suspended cleanly rather than depositing onto piston rings.</li>
        <li><strong>Pour-Point Depressants &amp; Antifoam Agents:</strong> Wax-crystal modifiers (alkylated naphthalenes) for cold winter flow and trace silicones to burst air foam bubbles.</li>
      </ul>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("6 Functions = W-C-E-M-S-C | 3 Classes = S-S-L"):</strong><br>
    <b>Functions:</b> <b>W</b>ear reduction, <b>C</b>oolant, <b>E</b>fficiency, <b>M</b>aintenance drop, <b>S</b>eal (piston), <b>C</b>orrosion guard.<br>
    <b>Solid:</b> Graphite &amp; MoS<sub>2</sub> (weak van der Waals layers slide!) | <b>Semi-Solid:</b> Greases (Ca/Na/Li/Al soaps)<br>
    <b>Liquid (V-A-M-B-S):</b> <b>V</b>egetable, <b>A</b>nimal, <b>M</b>ineral, <b>B</b>lended (+additives), <b>S</b>ynthetic.`
  },
  {
    id: 21,
    unit: 'Unit 4',
    code: 'U4-Q21',
    title: 'Mechanisms of Lubrication: Hydrodynamic, Boundary & Extreme Pressure (EP)',
    keywords: 'mechanisms of lubrication hydrodynamic thick film boundary thin film oiliness extreme pressure EP additives Cl S P FeCl2 FeS',
    cap: 'Fig. 4.2: Tribological Comparison of Hydrodynamic, Boundary & Extreme Pressure Lubrication Mechanisms (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q21-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="q21-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q21-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.3"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">THREE MECHANISMS OF LUBRICATION (TRIBOLOGY CROSS-SECTIONS)</text>

      <!-- PANEL 1: HYDRODYNAMIC (THICK FILM) -->
      <rect x="20" y="38" width="228" height="366" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="134" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">1. HYDRODYNAMIC</text>
      <text x="134" y="74" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">(Thick / Fluid Film &ge; 1000 &Aring;)</text>

      <!-- Motion arrow top -->
      <line x1="74" y1="95" x2="184" y2="95" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q21-blue)"/>
      <text x="134" y="90" text-anchor="middle" font-size="9" font-weight="700" fill="#1e3a8a">High Speed, Light Load</text>

      <!-- Top Metal Block with wavy asperities -->
      <path d="M 42 104 L 226 104 L 226 140 Q 204 148 182 138 T 134 140 T 86 138 T 42 140 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Thick Flowing Fluid Oil Film -->
      <rect x="42" y="146" width="184" height="72" fill="#bfdbfe" fill-opacity="0.7" stroke="none"/>
      <line x1="65" y1="164" x2="205" y2="164" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q21-blue)"/>
      <line x1="65" y1="184" x2="175" y2="184" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q21-blue)"/>
      <line x1="65" y1="204" x2="135" y2="204" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#q21-blue)"/>
      <!-- Bottom Metal Block with wavy asperities -->
      <path d="M 42 222 Q 64 214 86 224 T 134 222 T 182 224 T 226 222 L 226 258 L 42 258 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>

      <rect x="34" y="276" width="200" height="112" rx="5" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>
      <text x="134" y="295" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Key Physics:</text>
      <text x="134" y="313" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Film thickness &ge; 1000 &Aring;</text>
      <text x="134" y="329" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Zero metal-to-metal contact</text>
      <text x="134" y="345" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Friction = Internal fluid viscosity</text>
      <text x="134" y="361" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Uses: Watches, clocks, spindles</text>
      <text x="134" y="377" text-anchor="middle" font-size="9.3" font-weight="700" fill="#1d4ed8">&bull; Oil: Blended Mineral Oils</text>

      <!-- PANEL 2: BOUNDARY (THIN FILM) -->
      <rect x="266" y="38" width="228" height="366" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="380" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#854d0e">2. BOUNDARY</text>
      <text x="380" y="74" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">(Thin Film &lt; 100 &Aring; / Oiliness)</text>

      <!-- High Load Arrow -->
      <line x1="380" y1="82" x2="380" y2="108" stroke="#dc2626" stroke-width="2.6" marker-end="url(#q21-red)"/>
      <text x="380" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626" dx="46">High Load</text>

      <!-- Top Metal Block closer -->
      <path d="M 288 112 L 472 112 L 472 146 Q 450 156 428 144 T 380 146 T 332 144 T 288 146 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <!-- Oriented Polar Surfactant Monolayers (Circles on metal + Zigzag tails) -->
      <g stroke="#854d0e" stroke-width="1.3">
        <circle cx="310" cy="152" r="4" fill="#ca8a04"/><polyline points="310,156 306,164 313,172 308,180" fill="none"/>
        <circle cx="342" cy="152" r="4" fill="#ca8a04"/><polyline points="342,156 338,164 345,172 340,180" fill="none"/>
        <circle cx="374" cy="152" r="4" fill="#ca8a04"/><polyline points="374,156 370,164 377,172 372,180" fill="none"/>
        <circle cx="406" cy="152" r="4" fill="#ca8a04"/><polyline points="406,156 402,164 409,172 404,180" fill="none"/>
        <circle cx="438" cy="152" r="4" fill="#ca8a04"/><polyline points="438,156 434,164 441,172 436,180" fill="none"/>

        <circle cx="310" cy="212" r="4" fill="#ca8a04"/><polyline points="310,208 314,200 307,192 312,184" fill="none"/>
        <circle cx="342" cy="212" r="4" fill="#ca8a04"/><polyline points="342,208 346,200 339,192 344,184" fill="none"/>
        <circle cx="374" cy="212" r="4" fill="#ca8a04"/><polyline points="374,208 378,200 371,192 376,184" fill="none"/>
        <circle cx="406" cy="212" r="4" fill="#ca8a04"/><polyline points="406,208 410,200 403,192 408,184" fill="none"/>
        <circle cx="438" cy="212" r="4" fill="#ca8a04"/><polyline points="438,208 442,200 435,192 440,184" fill="none"/>
      </g>
      <!-- Bottom Metal Block -->
      <path d="M 288 218 Q 310 210 332 220 T 380 218 T 428 220 T 472 218 L 472 258 L 288 258 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>

      <rect x="280" y="276" width="200" height="112" rx="5" fill="#ffffff" stroke="#fde047" stroke-width="1.2"/>
      <text x="380" y="295" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">Key Mechanism:</text>
      <text x="380" y="313" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; High load / Low speed / Start-stop</text>
      <text x="380" y="329" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Polar heads adsorb strongly on metal</text>
      <text x="380" y="345" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Depends on <b>Oiliness</b> (not viscosity)</text>
      <text x="380" y="361" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Uses: Gears, tractors, bearings</text>
      <text x="380" y="377" text-anchor="middle" font-size="9.3" font-weight="700" fill="#854d0e">&bull; Oil: Veg/Animal oils + Fatty acids</text>

      <!-- PANEL 3: EXTREME PRESSURE (EP) -->
      <rect x="512" y="38" width="228" height="366" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="626" y="59" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">3. EXTREME PRESSURE (EP)</text>
      <text x="626" y="74" text-anchor="middle" font-size="9.8" font-weight="600" fill="#475569">(Chemically Reacted Solid Film)</text>

      <!-- Very High Load & Temp Arrow -->
      <line x1="626" y1="82" x2="626" y2="112" stroke="#dc2626" stroke-width="3" marker-end="url(#q21-red)"/>
      <text x="626" y="102" text-anchor="middle" font-size="8.8" font-weight="700" fill="#991b1b" dx="56">Extreme Load</text>

      <!-- Top Metal Block with dark EP protective solid film -->
      <path d="M 534 116 L 718 116 L 718 156 Q 696 168 674 156 T 626 158 T 578 156 T 534 158 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>
      <path d="M 534 158 Q 556 164 578 156 T 626 158 T 674 156 T 718 156" fill="none" stroke="#991b1b" stroke-width="4.5"/>

      <!-- EP Solid Film Label inside thin gap -->
      <rect x="546" y="172" width="160" height="26" rx="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.2"/>
      <text x="626" y="189" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Solid FeCl₂ / FeS / Phosphide</text>

      <!-- Bottom Metal Block with dark EP film -->
      <path d="M 534 212 Q 556 204 578 214 T 626 212 T 674 214 T 718 212" fill="none" stroke="#991b1b" stroke-width="4.5"/>
      <path d="M 534 212 Q 556 204 578 214 T 626 212 T 674 214 T 718 212 L 718 258 L 534 258 Z" fill="url(#q21-hatch)" stroke="#0f172a" stroke-width="1.6"/>

      <rect x="526" y="276" width="200" height="112" rx="5" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
      <text x="626" y="295" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Key Chemical Reaction:</text>
      <text x="626" y="313" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Extreme load + heat vaporizes oils</text>
      <text x="626" y="329" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Active <b>Cl, S, P</b> additives react</text>
      <text x="626" y="345" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Forms high-MP solid salt barrier</text>
      <text x="626" y="361" text-anchor="middle" font-size="9.3" fill="#0f172a">&bull; Uses: Hypoid gears, wire drawing</text>
      <text x="626" y="377" text-anchor="middle" font-size="9.3" font-weight="700" fill="#dc2626">&bull; Zero metal welding / seizure!</text>
    </svg>`,
    body: `
      <h3>1. Introduction to Lubrication Mechanisms</h3>
      <p>Depending on machine load, sliding speed, oil viscosity, and operating temperature, lubrication occurs through three distinct tribological mechanisms (Fig. 4.2).</p>

      <h3>2. Mechanism 1: Hydrodynamic (Fluid Film / Thick Film) Lubrication</h3>
      <p><strong>Operating Conditions:</strong> High sliding speed, light to moderate load, and continuous supply of sufficiently viscous oil.</p>
      <p><strong>Mechanism:</strong> A continuous liquid lubricant wedge at least <strong>1,000 &Aring;</strong> thick completely separates the two moving metallic surfaces so their microscopic surface irregularities (asperities) never touch. Resistance to motion arises purely from internal viscous friction of the moving oil layers rather than solid-on-solid rubbing (coefficient of friction <code>&mu; = 0.001–0.03</code>). Viscosity is the governing property.</p>
      <p><strong>Lubricants Used:</strong> Light blended mineral oils (often with antioxidants and VI improvers).<br>
      <strong>Applications:</strong> Precision instruments, watches, clocks, sewing machines, light turbine bearings, and high-speed spindles.</p>

      <h3>3. Mechanism 2: Boundary (Thin Film) Lubrication</h3>
      <p><strong>Operating Conditions:</strong> Very high load, slow sliding speed, low oil viscosity, or during machine start-up and shutdown—where a thick fluid film gets squeezed out completely.</p>
      <p><strong>Mechanism:</strong> When bulk oil drains out, asperities come within <strong>&lt;100 &Aring;</strong> of each other. Seizure is prevented by a 1–2 molecule thick (monolayer) film of polar surfactant molecules (fatty acids or vegetable/animal oil esters) adsorbed tightly onto the metal surface via physical van der Waals or chemical metallic soap bonds (Fig. 4.2, Panel 2). Their long non-polar hydrocarbon tails stick outward, gliding over one another smoothly (<code>&mu; = 0.05–0.15</code>). This ability of an oil to stick tenaciously to metal surfaces under extreme pressure is called <strong>Oiliness</strong>.</p>
      <p><strong>Lubricants Used:</strong> Vegetable/animal oils (castor, lard), mineral oils blended with polar fatty acids (oleic/stearic acid), or solid graphite/MoS<sub>2</sub>.<br>
      <strong>Applications:</strong> Heavy slow-speed rollers, tractor gears, lathe slides, and starting/stopping piston rings.</p>

      <h3>4. Mechanism 3: Extreme Pressure (EP) Lubrication</h3>
      <p><strong>Operating Conditions:</strong> Ultra-high loads combined with high rubbing speeds generating intense local flash temperatures (&gt;300–500 &deg;C), where ordinary mineral oils and even boundary fatty-acid films decompose, burn, or vaporize off metal peaks.</p>
      <p><strong>Mechanism:</strong> Specialized organic <strong>Extreme Pressure (EP) additives</strong> containing reactive elements—<strong>Chlorine (Cl), Sulphur (S), or Phosphorus (P)</strong> (such as chlorinated esters, sulphurized oils, and tricresyl phosphate)—are blended into the base oil. At extreme local hotspot temperatures, these additives react chemically with the hot steel asperities to form durable, high-melting-point inorganic surface films of <strong>metallic chlorides (FeCl<sub>2</sub>), metallic sulphides (FeS), or metallic phosphides</strong>:</p>
      <div class="eq">
        Fe (Hot asperity) + EP–Cl &rarr; <strong>FeCl<sub>2</sub></strong> (Solid protective film, m.p. 677 &deg;C)<br>
        Fe (Hot asperity) + EP–S &rarr; <strong>FeS</strong> (Solid protective film, m.p. 1190 &deg;C)
      </div>
      <p>These sacrificial solid salt films possess low shear strength, smoothly wearing away and reforming continuously instead of letting bare steel weld together. <em>Engineering Precaution:</em> Active sulphur/chlorine EP additives must be carefully inhibited when lubricating copper, bronze, or brass bushings, as active sulphur reacts with copper to form black corrosive copper sulphide stains. <strong>Applications:</strong> Automotive hypoid differential gears, wire drawing, metal cutting, and cold rolling mills.</p>

      <h3>5. Stribeck Transition &amp; Mechanism Selection Summary</h3>
      <p>In real rotating machinery, a journal bearing passes through all three regimes depending on the Stribeck parameter (<code>&eta;N / P</code>, where &eta; = viscosity, N = speed, P = load): at initial cold start-up (low N, high P), the shaft rides in <strong>Boundary lubrication</strong>; as speed rises, oil is dragged into the converging wedge establishing full <strong>Hydrodynamic</strong> lift; and under sudden shock loads on gear teeth, <strong>Extreme Pressure</strong> solid films protect the metal peaks.</p>
      <table>
        <tr><th>Parameter</th><th>Hydrodynamic (Thick Film)</th><th>Boundary (Thin Film)</th><th>Extreme Pressure (EP)</th></tr>
        <tr><td><strong>Film Thickness</strong></td><td>&ge; 1,000 &Aring; (Bulk fluid)</td><td>&lt; 100 &Aring; (Monolayer/bilayer)</td><td>Micro-thin reacted solid salt film</td></tr>
        <tr><td><strong>Load &amp; Speed</strong></td><td>Light load, High speed</td><td>High load, Low speed / start-stop</td><td>Extreme load &amp; extreme temp</td></tr>
        <tr><td><strong>Governing Property</strong></td><td><strong>Viscosity</strong></td><td><strong>Oiliness</strong> (polar adsorption)</td><td><strong>Chemical reactivity</strong> (Cl, S, P)</td></tr>
        <tr><td><strong>Friction Coeff. (&mu;)</strong></td><td>0.001 – 0.03</td><td>0.05 – 0.15</td><td>0.05 – 0.12 (no metal welding)</td></tr>
        <tr><td><strong>Typical Uses</strong></td><td>Watches, clocks, turbines</td><td>Slow heavy bearings, gears</td><td>Hypoid gears, wire drawing, cutting</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Thick &rarr; Thin &rarr; Solid Film"):</strong><br>
    <b>Hydrodynamic:</b> Thick (&ge;1000 &Aring;) oil wedge = <b>Viscosity</b> rules (Watches/Turbines).<br>
    <b>Boundary:</b> Thin polar tail layer = <b>Oiliness</b> rules (Start/stop, heavy slow gears).<br>
    <b>Extreme Pressure:</b> Normal oil burns! Active <b>Cl, S, P</b> additives react to form <b>FeCl<sub>2</sub> / FeS solid barrier</b>!`
  },
  {
    id: 22,
    unit: 'Unit 4',
    code: 'U4-Q22',
    title: 'Properties of Lubricating Oils & Greases (Flash/Fire, Cloud/Pour, Viscosity Index & Carbon Residue)',
    keywords: 'flash point fire point abel apparatus cloud point pour point viscosity index VI redwood viscometer carbon residue conradson grease drop point consistency',
    cap: 'Fig. 4.3: (A) Abel’s Flash Point Apparatus; (B) Cloud & Pour Point Cooling Bath Apparatus (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 430" width="760" height="430" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q22-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
        <pattern id="q22-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.2"/>
        </pattern>
      </defs>
      <rect width="760" height="430" fill="#ffffff"/>
      <line x1="382" y1="18" x2="382" y2="412" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

      <!-- PANEL A: ABEL'S FLASH POINT APPARATUS -->
      <text x="190" y="23" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">(A) ABEL'S FLASH POINT APPARATUS</text>

      <!-- Outer Copper Water Bath -->
      <rect x="86" y="138" width="208" height="156" fill="#eff6ff" stroke="#0f172a" stroke-width="2"/>
      <path d="M 88 158 Q 108 153 128 158 T 168 158 T 208 158 T 248 158 T 292 158" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
      <!-- Water outlet tap right -->
      <line x1="294" y1="258" x2="322" y2="258" stroke="#0f172a" stroke-width="2"/>
      <line x1="322" y1="252" x2="322" y2="264" stroke="#0f172a" stroke-width="2"/>

      <!-- Inner Brass Oil Cup -->
      <rect x="132" y="148" width="116" height="106" fill="#fefce8" stroke="#0f172a" stroke-width="2"/>
      <path d="M 134 186 Q 156 182 178 186 T 222 186 T 246 186" fill="none" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="190" y="222" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Oil Sample</text>

      <!-- Lid + Sliding Shutter + Test Flame -->
      <rect x="128" y="140" width="124" height="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
      <rect x="164" y="134" width="40" height="6" fill="#334155"/>
      <!-- Test flame jet -->
      <polygon points="184,114 179,129 189,129" fill="#f97316" stroke="#dc2626" stroke-width="1"/>

      <!-- Thermometer Left -->
      <rect x="148" y="64" width="7" height="145" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <circle cx="151.5" cy="212" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="1"/>
      <line x1="151.5" y1="90" x2="151.5" y2="208" stroke="#dc2626" stroke-width="2"/>

      <!-- Vertical Crank Stirrer Right -->
      <line x1="224" y1="76" x2="224" y2="236" stroke="#0f172a" stroke-width="1.8"/>
      <polyline points="224,76 238,76 238,66" fill="none" stroke="#0f172a" stroke-width="1.8"/>
      <ellipse cx="216" cy="236" rx="8" ry="3" fill="#64748b"/>
      <ellipse cx="232" cy="236" rx="8" ry="3" fill="#64748b"/>

      <!-- Tripod Stand & Burner Flame -->
      <line x1="78" y1="294" x2="302" y2="294" stroke="#0f172a" stroke-width="3"/>
      <line x1="94" y1="294" x2="72" y2="380" stroke="#0f172a" stroke-width="2.5"/>
      <line x1="286" y1="294" x2="308" y2="380" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="182" y="346" width="16" height="34" fill="#64748b" stroke="#0f172a" stroke-width="1.2"/>
      <path d="M 183 344 Q 190 314 197 344 Z" fill="#f97316" stroke="#dc2626" stroke-width="1.2"/>
      <text x="190" y="398" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Burner (1 &deg;C/min)</text>

      <!-- Leader Lines Panel A -->
      <line x1="148" y1="90" x2="90" y2="75" stroke="#475569" stroke-width="1"/>
      <text x="86" y="73" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">Thermometer</text>
      <line x1="184" y1="120" x2="112" y2="108" stroke="#475569" stroke-width="1"/>
      <text x="108" y="109" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">Test Flame</text>
      <line x1="238" y1="70" x2="275" y2="70" stroke="#475569" stroke-width="1"/>
      <text x="278" y="73" font-size="10" font-weight="700" fill="#0f172a">Stirrer</text>
      <line x1="294" y1="196" x2="322" y2="196" stroke="#475569" stroke-width="1"/>
      <text x="325" y="193" font-size="9.8" font-weight="700" fill="#1e3a8a">Copper</text>
      <text x="325" y="205" font-size="9.8" font-weight="700" fill="#1e3a8a">Water Bath</text>

      <!-- PANEL B: CLOUD & POUR POINT APPARATUS -->
      <text x="572" y="23" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="12.5" font-weight="700" fill="#0f172a">(B) CLOUD &amp; POUR POINT APPARATUS</text>

      <!-- Insulated Cooling Bath -->
      <rect x="444" y="128" width="246" height="228" rx="8" fill="url(#q22-hatch)" stroke="#0f172a" stroke-width="2"/>
      <rect x="458" y="138" width="218" height="206" fill="#eff6ff" stroke="#0f172a" stroke-width="1.5"/>

      <!-- Ice + Salt Cubes inside bath -->
      <rect x="468" y="200" width="22" height="22" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>
      <rect x="472" y="264" width="24" height="24" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>
      <rect x="636" y="195" width="24" height="24" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>
      <rect x="638" y="274" width="22" height="22" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>
      <rect x="520" y="310" width="22" height="22" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>
      <rect x="595" y="312" width="22" height="22" rx="3" fill="#ffffff" stroke="#1d4ed8" stroke-width="1.2"/>

      <!-- Outer Bath Thermometer -->
      <rect x="480" y="76" width="7" height="118" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>
      <circle cx="483.5" cy="196" r="4.5" fill="#1d4ed8" stroke="#0f172a" stroke-width="1"/>
      <line x1="483.5" y1="100" x2="483.5" y2="192" stroke="#1d4ed8" stroke-width="2"/>

      <!-- Air Jacket Cylinder -->
      <rect x="518" y="138" width="98" height="162" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      <text x="567" y="290" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Air Jacket</text>

      <!-- Inner Flat-Bottom Glass Test Tube with Cork & Oil Sample -->
      <rect x="538" y="114" width="58" height="156" fill="#fefce8" stroke="#0f172a" stroke-width="1.8"/>
      <!-- Cork -->
      <polygon points="536,104 598,104 593,124 541,124" fill="#d97706" fill-opacity="0.45" stroke="#0f172a" stroke-width="1.4"/>
      <path d="M 540 166 Q 554 162 567 166 T 594 166" fill="none" stroke="#ca8a04" stroke-width="1.5"/>
      <text x="567" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">Oil</text>
      <text x="567" y="233" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">Sample</text>

      <!-- Inner Cloud/Pour Thermometer -->
      <rect x="563.5" y="48" width="7" height="152" rx="3" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
      <circle cx="567" cy="202" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="1"/>
      <line x1="567" y1="80" x2="567" y2="198" stroke="#dc2626" stroke-width="2"/>

      <!-- Labels Panel B -->
      <line x1="570" y1="62" x2="625" y2="54" stroke="#475569" stroke-width="1"/>
      <text x="628" y="57" font-size="10" font-weight="700" fill="#dc2626">Cloud/Pour Therm.</text>

      <line x1="596" y1="112" x2="640" y2="96" stroke="#475569" stroke-width="1"/>
      <text x="644" y="99" font-size="10" font-weight="700" fill="#0f172a">Cork Stopper</text>

      <line x1="658" y1="240" x2="700" y2="240" stroke="#475569" stroke-width="1"/>
      <text x="698" y="228" font-size="10" font-weight="700" fill="#1e3a8a">Ice + Salt</text>
      <text x="698" y="242" font-size="9.5" fill="#475569">Freezing</text>
      <text x="698" y="255" font-size="9.5" fill="#475569">Mixture</text>

      <text x="567" y="376" text-anchor="middle" font-size="10.2" font-weight="700" fill="#0f172a">Cloud Point: Wax Haze | Pour Point: Stops Flowing (5 s)</text>
      <text x="567" y="394" text-anchor="middle" font-size="9.5" fill="#166534">Good Oil: High Flash/Fire, High VI, Low Cloud/Pour, Low Carbon</text>
    </svg>`,
    body: `
      <h3>1. Flash Point &amp; Fire Point</h3>
      <ul>
        <li><strong>Flash Point:</strong> The lowest temperature at which a lubricating oil gives off enough flammable vapours to ignite momentarily (producing a brief blue flash) when a standard small test flame is brought near it.</li>
        <li><strong>Fire Point:</strong> The lowest temperature at which oil vapours burn continuously for <strong>at least 5 seconds</strong> upon ignition by a test flame (typically 5–40 &deg;C above the flash point).</li>
        <li><strong>Engineering Significance:</strong> Ensures operational fire safety—an oil’s Flash Point must always be substantially <strong>higher</strong> than the maximum working temperature of the machine.</li>
        <li><strong>Determination — Abel’s Apparatus (Fig. 4.3A):</strong> Consists of a brass oil cup fitted inside a copper water bath on a tripod stand with levelling screws, a burner, cranked stirrer, thermometer, and sliding shutter cover carrying a tiny test flame jet. Oil is filled to the mark, heated uniformly at <strong>1 &deg;C/min</strong> while stirring, and the shutter is opened every 1 &deg;C rise to introduce the test flame until a distinct flash appears across the cup. (Pensky–Martens closed cup is used for high-flash oils &gt;50 &deg;C).</li>
      </ul>

      <h3>2. Cloud Point &amp; Pour Point</h3>
      <ul>
        <li><strong>Cloud Point:</strong> The temperature at which a lubricating oil becomes cloudy or hazy upon slow cooling due to crystallization of dissolved paraffin wax.</li>
        <li><strong>Pour Point:</strong> The lowest temperature at which the cooled oil <strong>just ceases to flow or pour</strong> when tilted horizontally for <strong>5 seconds</strong>.</li>
        <li><strong>Engineering Significance:</strong> Dictates low-temperature suitability—machinery operating in sub-zero winter climates or refrigerators needs oil with a <strong>very low Pour Point</strong> (lowered using pour-point depressants) so wax never solidifies and chokes oil pumps.</li>
        <li><strong>Determination — Cloud &amp; Pour Point Apparatus (Fig. 4.3B):</strong> Oil is poured into a flat-bottom glass test tube sealed with a cork carrying an inner thermometer, placed inside an insulating <strong>air jacket cylinder</strong> (for slow uniform cooling) submerged in an ice–salt freezing bath (<code>&minus;10</code> to <code>&minus;30 &deg;C</code>). At every 1 &deg;C drop, the tube is inspected for cloudiness (Cloud Point) and tilted horizontally for 5 seconds until zero movement occurs (Pour Point).</li>
      </ul>

      <h3>3. Viscosity &amp; Viscosity Index (VI)</h3>
      <ul>
        <li><strong>Viscosity:</strong> Internal resistance of a liquid to flow (shearing between adjacent fluid layers). Measured experimentally via time (in seconds) taken by 50 mL oil to drain through a calibrated orifice in a <strong>Redwood Viscometer</strong> (No. 1 for thin oils, No. 2 for thick oils). Light loads/high speeds require low viscosity; heavy loads/slow speeds require high viscosity.</li>
        <li><strong>Viscosity Index (VI):</strong> An empirical scale measuring the rate of change of an oil’s viscosity with temperature. A <strong>high VI</strong> (e.g., 95–130, boosted by polyisobutylene additives) means viscosity changes very little between cold winter start-up and hot engine running—essential for automotive multi-grade oils (e.g., 5W-30).</li>
      </ul>

      <h3>4. Carbon Residue (Conradson’s Apparatus)</h3>
      <p><strong>Definition:</strong> The percentage of solid carbonaceous coke left behind when an oil sample is destructively distilled out of contact with air. High carbon residue inside IC engines fouls spark plugs, gums piston rings, and triggers engine knocking/detonation.</p>
      <p><strong>Determination:</strong> A weighed oil sample (<code>W</code> g) in a porcelain crucible nested inside nested Skidmore and sheet-iron crucibles with a chimney hood is heated intensely in <strong>Conradson’s apparatus</strong> on a fixed <strong>10 + 5 + 15 minute</strong> schedule (pre-heat 10 min &rarr; burn vapours 5 min &rarr; strong red heat 15 min), cooled in a desiccator, and weighed:</p>
      <div class="eq">% Carbon Residue = (Weight of carbonaceous residue / Weight of oil taken) &times; 100</div>

      <h3>5. Grease Properties: Drop Point &amp; Consistency</h3>
      <ul>
        <li><strong>Drop Point of Grease:</strong> The temperature at which a grease passes from a semi-solid state to a liquid state and drops through a standard orifice—defines the <strong>maximum safe service temperature</strong> of the grease.</li>
        <li><strong>Consistency (Penetration Number):</strong> Measured by an ASTM Cone Penetrometer as the depth (in tenths of a mm) a standard weighted metal cone sinks into grease at 25 &deg;C in 5 seconds; classifies greases from soft (NLGI 0) to stiff block grease (NLGI 6).</li>
      </ul>

      <h3>6. Desirable Profile Summary</h3>
      <table>
        <tr><th>Property</th><th>Ideal Value for Good Oil</th><th>Test Apparatus</th></tr>
        <tr><td>Flash &amp; Fire Point</td><td><strong>High</strong> (well above working temp)</td><td>Abel’s / Pensky–Martens Apparatus</td></tr>
        <tr><td>Cloud &amp; Pour Point</td><td><strong>Very Low</strong> (prevents freezing)</td><td>Ice–Salt Air Jacket Bath</td></tr>
        <tr><td>Viscosity Index (VI)</td><td><strong>High</strong> (stable across temps)</td><td>Redwood / Saybolt Viscometer</td></tr>
        <tr><td>Carbon Residue</td><td><strong>Very Low</strong> (clean burning)</td><td>Conradson’s Carbon Residue Apparatus</td></tr>
      </table>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("F-C-V-C"):</strong><br>
    <b>F</b>lash/Fire = <b>High</b> (Abel's 1 &deg;C/min; Fire burns 5 s) | <b>C</b>loud/Pour = <b>Low</b> (Haze vs. Stops 5 s in Ice+Salt)<br>
    <b>V</b>iscosity Index = <b>High</b> (Redwood Viscometer) | <b>C</b>arbon Residue = <b>Low</b> (Conradson 10+5+15 min).`
  }
);
