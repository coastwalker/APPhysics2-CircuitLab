import React, { useState } from 'react'
import {
  Zap,
  AlertTriangle,
  CheckCircle2,
  Printer,
  Search,
  ShieldAlert,
  Award,
  Sparkles,
  Gauge,
} from 'lucide-react'
import { MathText } from './MathText'

type CheatCategory =
  | 'all'
  | 'checklist'
  | 'micro-resistivity'
  | 'combos-switches'
  | 'kirchhoff-meters'
  | 'power-rc'
  | 'frq'

interface KnowledgeSection {
  id: string
  category: Exclude<CheatCategory, 'all' | 'checklist' | 'frq'>
  badge: string
  title: string
  accent: 'cyan' | 'amber' | 'violet' | 'emerald' | 'rose'
  keyPoints: string[]
  watchOutTraps: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
}

const PRE_TEST_CHECKLIST = [
  {
    title: '1. Find the Battery & Main Switch FIRST',
    detail:
      'In tricky diagrams, the battery is often on the **right** or **middle**! Locate the battery terminals ($+$ long line, $-$ short thick line). If a switch directly in series with the battery is OPEN, current is **$0\\text{ A}$ everywhere** ($n = 0$).',
  },
  {
    title: '2. Ideal vs. Real (Non-Ideal) Battery?',
    detail:
      '**Ideal battery:** $\\Delta V_{\\text{term}} = \\varepsilon$ never changes. **Real battery (internal resistance $r$):** $\\Delta V_{\\text{term}} = \\varepsilon - Ir$ — when total current $I$ increases, terminal voltage **drops**!',
  },
  {
    title: '3. Read Graph Axes Before Looking at Slope!',
    detail:
      '• **$Q$ vs. $t$ (Cumulative Charge):** Current is the **SLOPE** $\\Delta Q/\\Delta t$, NOT the height! Flat horizontal line at $Q = 3\\text{ C}$ means **$I = 0$**.\n• **$I$ vs. $\\Delta V$:** Vertical is $I$, horizontal is $\\Delta V$, so $R = \\Delta V / I$ (inverse of secant slope from origin!). Flattening curve = **increasing** resistance (hot bulb).\n• **$\\frac{1}{I}$ vs. $R$:** $\\frac{1}{I} = \\left(\\frac{1}{\\varepsilon}\\right)R + \\frac{r}{\\varepsilon} \\implies \\text{slope} = \\frac{1}{\\varepsilon},\\; \\text{y-intercept} = \\frac{r}{\\varepsilon}$.',
  },
  {
    title: '4. Area ($A$) vs. Radius ($r$) / Diameter ($d$) Word Trap',
    detail:
      '• "Twice the **cross-sectional area** $A$" $\\implies R$ becomes $\\frac{1}{2}R$ (do NOT square!).\n• "Twice the **radius** $r$ (or diameter $d$)" $\\implies A = \\pi r^2$ becomes $4A \\implies R$ becomes $\\frac{1}{4}R$!\n• "**Stretched** to twice the length $2L$ (constant volume)" $\\implies L \\to 2L$ AND $A \\to A/2 \\implies R$ becomes **$4R$**!',
  },
  {
    title: '5. Unit Conversions That Cost Easy Points',
    detail:
      '• **Millimeters:** $1.0\\text{ mm} = 1.0 \\times 10^{-3}\\text{ m} \\implies r^2 = 1.0 \\times 10^{-6}\\text{ m}^2$ (don\'t forget $\\pi$ in $A = \\pi r^2$!).\n• **Minutes:** $1.0\\text{ min} = 60\\text{ s}$ when calculating thermal energy $E = P\\Delta t$.\n• **Microfarads / Kilohms:** $1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$, $1\\text{ k}\\Omega = 10^3\\,\\Omega$.',
  },
  {
    title: '6. Signed Electric Potentials & Select-Two Rules',
    detail:
      '• $+1\\text{ V} > 0\\text{ V} > -1\\text{ V}$: conventional current flows $+1\\text{ V} \\to 0\\text{ V}$ AND $0\\text{ V} \\to -1\\text{ V}$ ($0\\text{ V}$ is higher than $-1\\text{ V}$!).\n• On **Select Two** MCQs, grading is all-or-nothing — verify both choices independently.',
  },
]

const KNOWLEDGE_SECTIONS: KnowledgeSection[] = [
  {
    id: 'cs-1',
    category: 'micro-resistivity',
    badge: 'TOPIC 11.1',
    title: 'Charge, Electric Current & Microscopic Drift',
    accent: 'cyan',
    keyPoints: [
      '**What causes current:** An external source of **emf** ($\\varepsilon$, battery) creates an **electric field $\\vec{E}$** throughout the wire, exerting $\\vec{F} = q\\vec{E}$ on mobile charge carriers.',
      '**Conventional Current ($I$) vs. Electrons:** $I$ points from **high potential ($+$) to low potential ($-$)** (same direction as $\\vec{E}$). Mobile **conduction electrons** ($q = -e$) drift **opposite** to $I$ (from $-$ toward $+$).',
      '**Charge & Electron Count:** $\\Delta Q = I \\Delta t$ and $N_{\\text{electrons}} = \\dfrac{\\Delta Q}{e} = \\dfrac{I\\Delta t}{1.60 \\times 10^{-19}\\text{ C}}$.',
      '**Thick-to-Thin Series Wire ($2A \\to A$):** By conservation of charge, **$I$ is identical** in both sections ($I_1 = I_2$), while electron drift speed $v_d$ is twice as fast in the half-area section ($I = n e A v_d$).',
    ],
    watchOutTraps: [
      '**Protons NEVER move** in solid metal wires! Any choice mentioning "protons moving in the opposite direction" is an instant elimination.',
      '**Zero Current ($I = 0$) $\\neq$ Stationary Electrons!** When $I = 0$, free electrons still move at huge speeds in **random 2D/3D thermal directions** — only their *average net drift velocity* is zero.',
      '**Greater $I$ does NOT always mean greater $\\Delta Q$:** Always multiply $I \\times \\Delta t$! ($2\\text{ A}$ for $3\\text{ s} = 6\\text{ C}$ beats $3\\text{ A}$ for $1\\text{ s} = 3\\text{ C}$).',
      '**9V Battery Diagrams:** Always read which post is labeled **Positive (+)** and **Negative (−)** before picking left vs. right!',
    ],
  },
  {
    id: 'cs-2',
    category: 'micro-resistivity',
    badge: 'TOPIC 11.2 – 11.3',
    title: "Resistivity, Ohm's Law & Unlabeled Graphs",
    accent: 'violet',
    keyPoints: [
      '**Geometry Formula:** $R = \\dfrac{\\rho L}{A} = \\dfrac{\\rho L}{\\pi r^2} = \\dfrac{4\\rho L}{\\pi d^2}$.',
      '**Resistivity ($\\rho$)** is an intrinsic material property: it depends **ONLY on the material and temperature** — changing $L$ or $r$ changes $R$, NEVER $\\rho$!',
      '**Ohmic vs. Non-Ohmic:** Ohmic devices have constant $R$ (straight line through origin on $I$ vs. $\\Delta V$). **Incandescent lightbulbs are non-ohmic:** as current heats the filament, lattice vibrations increase $\\rho$, so **$R_{\\text{lit/hot}} > R_{\\text{unlit/cold}}$**.',
      '**Unlabeled Axis Linearization:**\n• Plot $R$ vs. $L \\implies$ straight line with $\\text{slope} = \\dfrac{\\rho}{A}$ (same $\\rho$, steeper slope $\\implies$ **smaller** $A$!).\n• Plot $R$ vs. $\\dfrac{1}{A} \\implies$ straight line with $\\text{slope} = \\rho L$ (same $L$, steeper slope $\\implies$ **larger** $\\rho$!).\n• Plot $R$ vs. $\\dfrac{L}{A} \\implies \\text{slope} = \\rho$ directly.',
    ],
    watchOutTraps: [
      '**Curved $I$-vs.-$\\Delta V$ Slope Trap:** Resistance at any point is $R = \\dfrac{\\Delta V}{I}$ (using the coordinates of that point), **NEVER** the tangent slope $\\Delta I / \\Delta V$! When $I$-vs.-$\\Delta V$ bends downward/flattens, $I/\\Delta V$ decreases so **$R$ is INCREASING**.',
      '**Equal Resistance Balancing ($R_2 = R_1$):** In $R = \\frac{\\rho L}{\\pi r^2}$, to keep $R$ unchanged you need opposing effects (e.g. $L_2 > L_1$ AND $r_2 > r_1$ with $\\rho_2 = \\rho_1$, such as $4L_1$ and $2r_1$).',
    ],
  },
  {
    id: 'cs-3',
    category: 'combos-switches',
    badge: 'TOPIC 11.3 & 11.7',
    title: 'Series vs. Parallel: Resistors vs. Capacitors Master Table',
    accent: 'cyan',
    keyPoints: [
      '**Opposite Combination Formulas:** Resistors add directly in **series**; Capacitors add directly in **parallel**!',
      '**Adding a Parallel Branch Rule:** Adding ANY resistor in parallel (even a $1\\,000\\,000\\,\\Omega$ resistor!) **always lowers $R_{eq}$** below the smallest branch resistor. Adding ANY capacitor in parallel **always raises $C_{eq}$**.',
      '**Symbolic Expressions Check:** Always verify units! $R_1 + \\left(\\frac{1}{R_2} + \\frac{1}{R_3}\\right)^{-1}$ has units of $\\Omega$; without the $(\\dots)^{-1}$ exponent, $\\frac{1}{R_2}$ has units of $\\Omega^{-1}$ and is wrong!',
    ],
    watchOutTraps: [
      '**Series Capacitor Charge Fact:** Capacitors in **series** store the **EXACT SAME CHARGE $Q$** on every capacitor (even if $C_1 \\neq C_2$!), and the **smaller** capacitor has the **larger** voltage ($\\Delta V = Q/C$).',
      '**Resistor Network Ranking Shortcut:** With 3 identical resistors $R$: All series $= 3R$; $R + (R \\parallel R) = \\frac{3}{2}R$; $(2R) \\parallel R = \\frac{2}{3}R$; All parallel $= \\frac{1}{3}R$. Battery current ranks in the **exact reverse order**!',
    ],
    table: {
      headers: ['Connection', 'Same Quantity', 'Splits / Adds', 'Equivalent Formula', 'Size Check'],
      rows: [
        [
          '**Resistors in Series**',
          'Current $I$',
          '$\\Delta V = \\Delta V_1 + \\Delta V_2$ ($\\propto R$)',
          '$R_{eq} = R_1 + R_2 + \\dots$',
          '$R_{eq} > R_{\\max}$',
        ],
        [
          '**Resistors in Parallel**',
          'Voltage $\\Delta V$',
          '$I = I_1 + I_2$ ($\\propto 1/R$)',
          '$R_{eq} = \\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)^{-1}$',
          '$R_{eq} < R_{\\min}$',
        ],
        [
          '**Capacitors in Series**',
          'Charge $Q$',
          '$\\Delta V = \\Delta V_1 + \\Delta V_2$ ($\\propto 1/C$)',
          '$C_{eq} = \\left(\\frac{1}{C_1} + \\frac{1}{C_2}\\right)^{-1}$',
          '$C_{eq} < C_{\\min}$',
        ],
        [
          '**Capacitors in Parallel**',
          'Voltage $\\Delta V$',
          '$Q = Q_1 + Q_2$ ($\\propto C$)',
          '$C_{eq} = C_1 + C_2 + \\dots$',
          '$C_{eq} > C_{\\max}$',
        ],
      ],
    },
  },
  {
    id: 'cs-4',
    category: 'combos-switches',
    badge: 'TOPIC 11.4',
    title: 'Switches, Short Circuits & The 4-Step Bulb Brightness Chain',
    accent: 'amber',
    keyPoints: [
      '**Closed-Loop Rule (Booklet #20):** A resistor/bulb carries current ONLY if it belongs to a complete closed conducting loop **that includes the battery** (and is not shorted out).',
      '**The #1 Tested AP Brightness Chain** — Bulb 1 in main trunk + Bulb 2 in parallel with switched Bulb 3. When switch S **closes**:\n1. Parallel path added $\\implies R_{eq}$ **decreases** ($2R \\to \\frac{3}{2}R$).\n2. Total current $I_{\\text{batt}} = \\varepsilon / R_{eq}$ **increases** $\\implies$ **Bulb 1 gets BRIGHTER** ($P_1$ jumps to $\\frac{16}{9}P_{1,\\text{old}}$!).\n3. Voltage drop across Bulb 1 ($\\Delta V_1 = I_{\\text{batt}} R$) **increases**.\n4. Loop Rule: $\\Delta V_2 = \\varepsilon - \\Delta V_1$ **decreases** $\\implies$ **Bulb 2 gets DIMMER**!',
      '**Short-Circuiting a Bulb:** Closing an ideal zero-resistance switch directly in parallel across Bulb B forces $\\Delta V_B = 0 \\implies$ **Bulb B goes completely OUT**, while any remaining series bulb gets the full $\\varepsilon$ and becomes much **brighter**.',
    ],
    watchOutTraps: [
      '**Pure Parallel Exception:** If Bulb 1 and Bulb 2 are connected in parallel **directly across an IDEAL battery** (with NO series bulb/resistor in the main trunk!), opening or closing Bulb 2\'s switch leaves Bulb 1\'s brightness **COMPLETELY UNCHANGED** ($\\Delta V_1 = \\varepsilon$).',
      '**Constant-Current Battery Myth:** An ideal battery supplies constant **VOLTAGE** $\\varepsilon$, NOT constant current! Total battery current changes whenever you flip a switch.',
      '**Dead-Short Trap:** Never close a zero-resistance switch directly across parallel branches if there is no series resistor protecting the battery — it shorts out ALL parallel branches!',
    ],
  },
  {
    id: 'cs-5',
    category: 'kirchhoff-meters',
    badge: 'TOPIC 11.6',
    title: "Kirchhoff's Rules & Potential (V) vs. Position Graphs",
    accent: 'emerald',
    keyPoints: [
      '**Junction Rule (Conservation of Charge):** $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ at any node.',
      '**Loop Rule (Conservation of Energy):** $\\sum \\Delta V_{\\text{loop}} = 0$ around any closed loop:\n• Moving **WITH** current arrow across $R \\implies \\mathbf{-I R}$ (potential drop).\n• Moving **AGAINST** current arrow across $R \\implies \\mathbf{+I R}$ (potential rise!).\n• Moving $-$ to $+$ across battery $\\implies \\mathbf{+\\varepsilon}$; moving $+$ to $-$ across battery $\\implies \\mathbf{-\\varepsilon}$.',
      '**Identifying Series Resistors from a Data Table:** Series resistors MUST carry the **exact same current $I$** (equal $\\Delta V$ alone does NOT mean series!). Parallel branches have $\\Delta V$ values that match and branch currents that sum to the main current.',
    ],
    watchOutTraps: [
      '**Counterclockwise $V$-vs.-Position Graph Trap:** Tracing a circuit *opposite* to the current direction makes electric potential **STEP UP (increase)** across resistors and **DROP** across the battery! (Your choice of path never reverses the physical current.)',
      '**Wheatstone Bridge Trap:** Equal total resistance on left and right branches ($2\\,\\Omega + 4\\,\\Omega$ vs. $4\\,\\Omega + 2\\,\\Omega$) does **NOT** mean zero bridge current! Find node potentials $V_X$ and $V_Y$ first — if $V_X > V_Y$, current flows from $X \\to Y$.',
    ],
  },
  {
    id: 'cs-6',
    category: 'kirchhoff-meters',
    badge: 'HIGH-TRAP TOPIC',
    title: 'Real Batteries & Non-Ideal Ammeters / Voltmeters',
    accent: 'rose',
    keyPoints: [
      '**Real Battery Terminal Voltage:** $\\Delta V_{\\text{term}} = \\varepsilon - I r$.\n• Open switch ($I = 0$) $\\implies$ voltmeter across battery reads exact $\\varepsilon$.\n• Closing a parallel switch increases $I \\implies Ir$ increases $\\implies \\Delta V_{\\text{term}}$ **decreases**!',
      '**Ideal Ammeter:** $R_A = 0\\,\\Omega$, wired in **SERIES** (zero voltage drop).\n**Ideal Voltmeter:** $R_V = \\infty\\,\\Omega$, wired in **PARALLEL** (draws zero current).',
      '**How to Solve ANY Non-Ideal Meter Question:** Replace a non-ideal ammeter with a small **series resistor $R_A$**, and replace a non-ideal voltmeter with a finite **parallel resistor $R_V$**!',
    ],
    watchOutTraps: [
      '**The Famous Current Ranking:**\n$$I_{\\text{nonideal Voltmeter}} > I_{\\text{all-ideal}} > I_{\\text{nonideal Battery (or nonideal Ammeter)}}$$\nWhy? A non-ideal voltmeter adds a **parallel** path ($R_{eq} \\downarrow \\implies I_{\\text{batt}} \\uparrow$), whereas internal resistance $r$ or ammeter resistance $R_A$ adds **series** resistance ($R_{eq} \\uparrow \\implies I_{\\text{batt}} \\downarrow$)!',
      '**Non-Ideal Voltmeter Reading Trap:** Across an ideal battery + ideal ammeter + $R$, a non-ideal voltmeter across $R$ still reads the **true** voltage across $R$, BUT draws extra current $I_V$ so the main-line ammeter reads **$I_A = I_R + I_V$ (too high)**, making $R_{\\text{calc}} = V/I_A$ **too small**!',
    ],
    table: {
      headers: ['Device', 'Wired In', 'Ideal Resistance', 'Non-Ideal Effect on $R_{eq}$ & $I_{\\text{batt}}$'],
      rows: [
        ['**Ammeter (A)**', 'Series', '$0\\,\\Omega$', 'Adds series $R_A \\implies R_{eq} \\uparrow,\\; I_{\\text{batt}} \\downarrow$'],
        ['**Voltmeter (V)**', 'Parallel', '$\\infty\\,\\Omega$', 'Adds parallel $R_V \\implies R_{eq} \\downarrow,\\; I_{\\text{batt}} \\uparrow$'],
        ['**Real Battery**', 'Source + series $r$', '$r = 0\\,\\Omega$', 'Internal drop $Ir \\implies \\Delta V_{\\text{term}} = \\varepsilon - Ir$'],
      ],
    },
  },
  {
    id: 'cs-7',
    category: 'power-rc',
    badge: 'TOPIC 11.5',
    title: 'Electric Power, Motors & Insulated Water Heaters',
    accent: 'amber',
    keyPoints: [
      '**Pick the Right Power Formula:**\n• Comparing **series** resistors (same $I$): use $P = I^2 R \\implies P \\propto R$ (**larger $R$ dissipates MORE power**).\n• Comparing **parallel** resistors or **same voltage source** (same $\\Delta V$): use $P = \\dfrac{\\Delta V^2}{R} \\implies P \\propto \\dfrac{1}{R}$ (**smaller $R$ dissipates MORE power**).',
      '**Thermal Energy in Terms of $Q, R, \\Delta t$:** Substitute $I = Q/\\Delta t$ into $E = I^2 R \\Delta t$ to get $E = \\dfrac{Q^2 R}{\\Delta t}$.',
      '**Ideal Motor Accelerating a Block:** $K = E_{\\text{elec}} = I \\Delta V \\Delta t$. Since $K = \\frac{1}{2}mv^2$, doubling $K$ multiplies final speed by **$\\sqrt{2}$** (not $2$!).',
    ],
    watchOutTraps: [
      '**Water Heater Boiling-Time Trap:** Connected to the same voltage $\\Delta V_0$, $P = \\Delta V_0^2 / R$. If $R_X > R_Y$, then $P_X < P_Y$, so Heater X takes **MORE TIME** to boil the water ($t_X > t_Y$)!',
      '**Series vs. Parallel Coils:** Two identical coils $R$ in parallel ($R_{eq} = R/2$) deliver **$4\\times$ the power** of the same two coils in series ($R_{eq} = 2R$), boiling water in **$\\frac{1}{4}$ the time**!',
      '**Current-Squared Brightness Trap:** If Bulb 1 carries twice the current of identical Bulb 2 ($I_1 = 2I_2$), then $P_1 = 4P_2$ (**four** times the power, not twice!).',
    ],
  },
  {
    id: 'cs-8',
    category: 'power-rc',
    badge: 'TOPIC 11.8',
    title: 'RC Circuits, Transients & Time Constant (τ = Req Ceq)',
    accent: 'violet',
    keyPoints: [
      '**Instant $t = 0$ (Uncharged Capacitor $Q = 0$):** $\\Delta V_C = Q/C = 0 \\implies$ replace $C$ with an **IDEAL WIRE**! (If $C$ is directly in parallel with Bulb 2, it **shorts out Bulb 2** at $t = 0$ so Bulb 2 starts dark!)',
      '**Steady State $t \\to \\infty$ (Fully Charged Capacitor):** $I_C = 0 \\implies$ replace $C$ with an **OPEN SWITCH**! Zero current flows in the capacitor\'s own branch (so any resistor strictly in series with $C$ has $\\Delta V_R = 0$ at $t \\to \\infty$).',
      '**Time Constant:** $\\tau = R_{eq} C_{eq}$. In one time constant $\\tau$, a charging capacitor reaches **$63.2\\%$** ($1 - e^{-1}$) of $Q_{\\max}$, and current drops to **$36.8\\%$** ($e^{-1}$) of $I_0$.',
      '**Stored Energy:** $U_C = \\dfrac{1}{2}Q\\Delta V_C = \\dfrac{1}{2}C(\\Delta V_C)^2 = \\dfrac{Q^2}{2C}$.',
    ],
    watchOutTraps: [
      '**Steady-State Voltage Divider Trap (#1 RC FRQ Trap!):** In a multi-loop circuit, steady-state $\\Delta V_C$ is **NOT** automatically $\\varepsilon$! Find the steady-state current through the active resistor loop first, then set $\\Delta V_C$ equal to $\\Delta V$ across the resistor branch **in parallel** with the capacitor!',
      '**$Q$-vs.-$t$ Graph Resistance Trap:** Final charge $Q_{\\max} = C\\varepsilon$ does **NOT** depend on $R$! Resistance $R$ only controls *how fast* the curve rises ($\\tau = RC$). Taking *longer* to reach $0.63 Q_{\\max}$ (or $0.50 Q_{\\max}$) means **LARGER $\\tau$**, so **LARGER $R$** (for equal $C$).',
      '**Doubling Stored Energy ($2U_0$):** Doubling $C$ gives $2U_0$. Doubling $\\varepsilon$ gives **$4U_0$** (you need $\\sqrt{2}\\,\\varepsilon$ to get $2U_0$!). Changing $R$ changes $\\tau$ ONLY and leaves steady-state $U_0$ unchanged.',
    ],
  },
]

const FRQ_TEMPLATES = [
  {
    title: 'Template 1: Testing Whether Unknown Resistor X Is Ohmic',
    steps: [
      '**Circuit:** Connect a variable DC power supply (or battery + variable resistor), an **ammeter in series** with X, and a **voltmeter in parallel** directly across X.',
      '**Procedure:** Adjust the power supply across at least 5–6 voltage settings; record ammeter current $I$ and voltmeter potential difference $\\Delta V_X$ at each setting.',
      '**Graph & Conclusion:** Plot $I$ vs. $\\Delta V_X$ (or $\\Delta V_X$ vs. $I$). If the data lie on a **straight line passing through the origin** (constant ratio $\\Delta V_X / I$), X is **ohmic**; if curved, X is **non-ohmic**.',
      '**Bonus Follow-Up ("What if the battery has internal resistance $r$?"):** Does **NOT** affect the result because the voltmeter and ammeter measure $\\Delta V_X$ and $I_X$ directly at Resistor X!',
    ],
  },
  {
    title: 'Template 2: Explaining Why a Bulb Dims as a Series Capacitor Charges',
    steps: [
      '**At $t = 0$:** The capacitor is uncharged ($Q = 0$), so $\\Delta V_C = Q/C = 0$. The entire battery emf drops across the bulb ($\\Delta V_{\\text{bulb}} = \\varepsilon$), giving maximum current and brightest glow.',
      '**During Charging:** Charge $Q$ accumulates on the plates, increasing $\\Delta V_C = Q/C$ which opposes the battery emf. By Kirchhoff\'s Loop Rule, $\\Delta V_{\\text{bulb}} = \\varepsilon - Q/C$ decreases, reducing current and dimming the bulb.',
      '**As $t \\to \\infty$:** $\\Delta V_C = \\varepsilon$, so $\\Delta V_{\\text{bulb}} = 0$ and $I = 0$ — the bulb goes completely dark.',
    ],
  },
  {
    title: 'Template 3: Graph Linearization Points (Guaranteed Full Credit)',
    steps: [
      '**Rearrange cleanly into $y = m x + b$:** Explicitly write "Comparing with $y = mx + b$, $\\text{slope} = \\dots$ and $\\text{y-intercept} = \\dots$".',
      '**Slope Calculation Rule:** ALWAYS pick **two widely separated points directly on the best-fit line** (circle them on the graph!) — NEVER use raw data table points unless they sit dead-on the line!',
      '**Always include SI units** on final numerical values ($\\text{V}, \\text{A}, \\Omega, \\text{W}, \\text{J}, \\text{C}, \\text{F}$).',
    ],
  },
]

const ACCENT_STYLES = {
  cyan: 'border-cyan-500/35 text-cyan-300 bg-cyan-500/12',
  amber: 'border-amber-500/35 text-amber-300 bg-amber-500/12',
  violet: 'border-violet-500/35 text-violet-300 bg-violet-500/12',
  emerald: 'border-emerald-500/35 text-emerald-300 bg-emerald-500/12',
  rose: 'border-rose-500/35 text-rose-300 bg-rose-500/12',
}

export const CheatSheet: React.FC = () => {
  const [category, setCategory] = useState<CheatCategory>('all')
  const [query, setQuery] = useState('')

  const qLower = query.trim().toLowerCase()

  const matchesQuery = (texts: string[]) => {
    if (!qLower) return true
    return texts.some((t) => t.toLowerCase().includes(qLower))
  }

  const visibleChecklist =
    (category === 'all' || category === 'checklist') &&
    PRE_TEST_CHECKLIST.some((c) => matchesQuery([c.title, c.detail]))

  const filteredSections = KNOWLEDGE_SECTIONS.filter((sec) => {
    const catOk = category === 'all' || sec.category === category
    if (!catOk) return false
    const tableStrings = sec.table
      ? [...sec.table.headers, ...sec.table.rows.flat()]
      : []
    return matchesQuery([sec.title, sec.badge, ...sec.keyPoints, ...sec.watchOutTraps, ...tableStrings])
  })

  const visibleFRQ =
    (category === 'all' || category === 'frq') &&
    FRQ_TEMPLATES.some((t) => matchesQuery([t.title, ...t.steps]))

  return (
    <div className="space-y-7">
      {/* Top Hero Header */}
      <section className="rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B1120] p-6 sm:p-7 shadow-2xl space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 text-xs font-mono font-bold text-emerald-300">
              <Zap className="h-3.5 w-3.5" />
              TEST-TOMORROW MASTER CHEAT SHEET • UNIT 11 ELECTRIC CIRCUITS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-50">
              Key Knowledge Points &amp; Exam Traps to Watch For
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Every core law, comparison table, sign convention, and high-frequency College Board /
              Eastlake HS trap condensed for night-before and morning-of review.
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="print:hidden inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-xs sm:text-sm font-bold text-cyan-200 hover:bg-cyan-500/25 transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF
          </button>
        </div>

        {/* Filter Pills + Instant Search */}
        <div className="print:hidden flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1F2937]">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: 'All Topics' },
              { id: 'checklist', label: '60-Sec Pre-Test Check' },
              { id: 'micro-resistivity', label: 'Current & Resistivity' },
              { id: 'combos-switches', label: 'Series/Parallel & Switches' },
              { id: 'kirchhoff-meters', label: 'Kirchhoff & Non-Ideal Meters' },
              { id: 'power-rc', label: 'Power & RC Circuits' },
              { id: 'frq', label: 'FRQ Writing Templates' },
            ].map((tab) => {
              const active = category === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setCategory(tab.id as CheatCategory)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200'
                      : 'border-[#1F2937] bg-[#0B1120] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search (e.g. voltmeter, RC, slope)..."
              className="w-full rounded-xl border border-[#1F2937] bg-[#090D16] py-1.5 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Section 1: 60-Second Pre-Test Checklist */}
      {visibleChecklist && (
        <section className="rounded-2xl border border-amber-500/35 bg-[#111827] p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-500/40 bg-amber-500/15 text-amber-300">
              <Gauge className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-50">
                60-Second Pre-Test Habits (Check Before Answering!)
              </h2>
              <p className="text-xs text-slate-400">
                These 6 checks prevent 90% of careless mistakes on AP Physics 2 circuit tests.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {PRE_TEST_CHECKLIST.filter((c) => matchesQuery([c.title, c.detail])).map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#1F2937] bg-[#0B1120] p-4 space-y-1.5"
              >
                <div className="text-sm font-bold text-amber-300">
                  <MathText text={item.title} />
                </div>
                <div className="text-xs sm:text-[13px] leading-relaxed text-slate-300">
                  <MathText text={item.detail} />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 2: Core Knowledge Points + Watch Out For Traps */}
      {filteredSections.map((sec) => (
        <section
          key={sec.id}
          className="rounded-2xl border border-[#1F2937] bg-[#111827] overflow-hidden shadow-xl"
        >
          {/* Card Header */}
          <div className="flex flex-wrap items-center gap-2.5 border-b border-[#1F2937] bg-[#0D1322] px-5 py-3.5">
            <span
              className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                ACCENT_STYLES[sec.accent]
              }`}
            >
              {sec.badge}
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-50">{sec.title}</h2>
          </div>

          <div className="p-5 space-y-5">
            {/* Optional Quick Reference Table */}
            {sec.table && (
              <div className="overflow-x-auto rounded-xl border border-[#1F2937] bg-[#0B1120]">
                <table className="w-full text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr className="border-b border-[#1F2937] bg-[#0F172A]">
                      {sec.table.headers.map((h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-bold text-cyan-300">
                          <MathText text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-800/30">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2.5 text-slate-200 leading-relaxed">
                            <MathText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Two-Column Split: Must-Know Rules vs. Watch Out For Traps */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {/* Left: Core Knowledge Points */}
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  Key Knowledge Points
                </div>
                <ul className="space-y-2.5">
                  {sec.keyPoints.map((kp, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-slate-200">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <div>
                        <MathText text={kp} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: What to Watch Out For */}
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/6 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-300">
                  <ShieldAlert className="h-4 w-4 text-rose-400" />
                  What to Watch Out For (Exam Traps!)
                </div>
                <ul className="space-y-2.5">
                  {sec.watchOutTraps.map((trap, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-rose-100/95">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                      <div>
                        <MathText text={trap} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Section 3: Full-Credit FRQ Writing Templates */}
      {visibleFRQ && (
        <section className="rounded-2xl border border-violet-500/35 bg-[#111827] p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/40 bg-violet-500/15 text-violet-300">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-50">
                Full-Credit FRQ Justification Templates
              </h2>
              <p className="text-xs text-slate-400">
                Exact step-by-step phrasing AP graders look for on tomorrow&rsquo;s free-response questions.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {FRQ_TEMPLATES.filter((t) => matchesQuery([t.title, ...t.steps])).map((tpl) => (
              <div
                key={tpl.title}
                className="rounded-xl border border-[#1F2937] bg-[#0B1120] p-4 space-y-3"
              >
                <div className="flex items-start gap-2 text-sm font-bold text-violet-200">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" />
                  <span>{tpl.title}</span>
                </div>
                <ol className="space-y-2">
                  {tpl.steps.map((st, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-[13px] leading-relaxed text-slate-300"
                    >
                      <MathText text={st} />
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
