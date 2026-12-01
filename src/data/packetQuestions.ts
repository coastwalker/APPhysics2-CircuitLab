import { MCQQuestion } from '../types'

/**
 * All 19 problems from the College Board AP Physics 2
 * "Simple Circuits Topic Questions" Test Booklet packet.
 */
export const PACKET_MCQS: MCQQuestion[] = [
  {
    id: 'pkt-q1',
    packetNumber: 1,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'Core',
    title: 'Packet #1: Cause of Charge Motion in a Current-Carrying Wire',
    prompt:
      'Which of the following best describes what causes charged particles to move through a current-carrying wire?',
    options: [
      {
        id: 'A',
        text: 'An external source of emf produces an electric field in the wire.',
        trapExplanation:
          'Correct! A battery or external emf maintains a potential difference across the wire, establishing an internal electric field $\\vec{E}$ that exerts $\\vec{F} = q\\vec{E}$ on mobile charge carriers.',
      },
      {
        id: 'B',
        text: 'Each charged particle produces an electric field in the wire.',
        trapExplanation:
          'AP Trap: While individual charges have fields, symmetric mutual interactions inside a neutral wire cancel out and produce zero net drift without an external source of emf.',
      },
      {
        id: 'C',
        text: 'Electrons moving in one direction cause the motion of protons in the opposite direction.',
        trapExplanation:
          'AP Trap: Protons are bound inside atomic nuclei fixed in the solid metallic lattice—protons do NOT flow through a solid metal wire!',
      },
      {
        id: 'D',
        text: 'One section of the wire has an excess of charged particles, which then move to spread evenly throughout the wire.',
        trapExplanation:
          'AP Trap: That describes a brief electrostatic discharge, not a steady current in a neutral circuit loop.',
      },
    ],
    correctAnswers: ['A'],
    hint: 'What creates a sustained electric force $\\vec{F} = q\\vec{E}$ throughout a closed conducting loop?',
    solutionSummary:
      'An external source of emf (such as a battery) establishes an electric potential gradient—and therefore an electric field $\\vec{E}$—throughout the wire, driving mobile electrons into a steady net drift.',
  },
  {
    id: 'pkt-q2',
    packetNumber: 2,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #2: Comparing Total Charge Across Two Time Intervals',
    prompt:
      'Starting at time $t = 0$, a section of wire has an electric current, always directed toward the right in the wire section. The current is $2\\text{ A}$ during the time interval $0 \\le t < 3\\text{ s}$ and $3\\text{ A}$ during the time interval $3\\text{ s} \\le t < 4\\text{ s}$. During which time interval does more charge pass through a cross section of the wire, and why is the charge greater for that interval?',
    options: [
      {
        id: 'A',
        text: '$0 \\le t < 3\\text{ s}$, because this is the longer of the two time intervals.',
        trapExplanation:
          'AP Trap: Right interval, incomplete physics reasoning! A longer time interval alone does not guarantee more charge if the current were much smaller; it is specifically the PRODUCT $\\Delta Q = I\\Delta t$ that determines charge.',
      },
      {
        id: 'B',
        text: '$0 \\le t < 3\\text{ s}$, because the product of the current and the time interval is greater.',
        trapExplanation:
          'Correct! Since $\\Delta Q = I \\Delta t$: for $0 \\le t < 3\\text{ s}$, $\\Delta Q_1 = (2\\text{ A})(3\\text{ s}) = 6\\text{ C}$; for $3 \\le t < 4\\text{ s}$, $\\Delta Q_2 = (3\\text{ A})(1\\text{ s}) = 3\\text{ C}$. Because $6\\text{ C} > 3\\text{ C}$, the first interval transfers more charge.',
      },
      {
        id: 'C',
        text: '$3\\text{ s} \\le t < 4\\text{ s}$, because this is the later of the two time intervals.',
        trapExplanation:
          'AP Trap: The question asks how much charge passes DURING each interval ($\\Delta Q$), not cumulative charge since $t = 0$.',
      },
      {
        id: 'D',
        text: '$3\\text{ s} \\le t < 4\\text{ s}$, because the current is greater in this time interval.',
        trapExplanation:
          'AP Trap: Higher rate ($3\\text{ A}$) for only $1\\text{ s}$ gives $3\\text{ C}$, which is less than $2\\text{ A}$ sustained for $3\\text{ s}$ ($6\\text{ C}$).',
      },
    ],
    correctAnswers: ['B'],
    hint: 'Use $\\Delta Q = I \\Delta t$ to calculate the exact coulombs transferred in each interval.',
    solutionSummary:
      'From $I = \\Delta Q / \\Delta t$, transferred charge equals the product $\\Delta Q = I \\Delta t$. The first interval transfers $(2\\text{ A})(3\\text{ s}) = 6\\text{ C}$, exceeding the second interval\'s $(3\\text{ A})(1\\text{ s}) = 3\\text{ C}$.',
  },
  {
    id: 'pkt-q3',
    packetNumber: 3,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #3: Current Direction from Electric Potentials (−1 V, 0 V, +1 V)',
    prompt:
      'A long cylindrical object is made from a material in which charge carriers can move. The figure shows a section of the object, along with three labeled points along the object\'s length and the electric potential at each labeled point ($R$ at $-1\\text{ V}$, $S$ at $0\\text{ V}$, and $T$ at $+1\\text{ V}$). Which of the following gives the correct directions for the current in the regions between points R, S, and T?',
    circuitId: 'pkt-q3-cylinder-rst',
    options: [
      {
        id: 'A',
        text: 'The current is directed inward toward point S from points R and T.',
        trapExplanation:
          'AP Trap: Treating $0\\text{ V}$ as the lowest potential! Electric potential is a signed scalar: $0\\text{ V}$ is HIGHER than $-1\\text{ V}$, so current flows from S ($0\\text{ V}$) toward R ($-1\\text{ V}$), not from R to S!',
      },
      {
        id: 'B',
        text: 'The current is directed outward from point S toward points R and T.',
        trapExplanation:
          'AP Trap: Between S ($0\\text{ V}$) and T ($+1\\text{ V}$), T is at higher potential, so current flows from T toward S, not S toward T.',
      },
      {
        id: 'C',
        text: 'The current is directed toward the right, from point R toward point S as well as from point S toward point T.',
        trapExplanation:
          'AP Trap: That points from lower potential to higher potential (the direction negative electrons drift, opposite to conventional current!).',
      },
      {
        id: 'D',
        text: 'The current is directed toward the left, from point T toward point S as well as from point S toward point R.',
        trapExplanation:
          'Correct! Conventional current always flows from higher potential to lower potential: $+1\\text{ V} \\to 0\\text{ V}$ (T to S, left) and $0\\text{ V} \\to -1\\text{ V}$ (S to R, left).',
      },
    ],
    correctAnswers: ['D'],
    hint: 'Order the potentials from highest to lowest: $+1\\text{ V} > 0\\text{ V} > -1\\text{ V}$. Conventional current always points downhill in potential!',
    solutionSummary:
      'Because $V_T (+1\\text{ V}) > V_S (0\\text{ V}) > V_R (-1\\text{ V})$, the electric field and conventional current point continuously to the left: from T toward S and from S toward R.',
  },
  {
    id: 'pkt-q4',
    packetNumber: 4,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'Core',
    title: 'Packet #4: Net Motion of Charge Carriers in a Wire',
    prompt:
      'A section of wire in a circuit has a current directed to the right. Which of the following statements correctly describes the motion of charged particles in the wire and the reason for that motion?',
    options: [
      {
        id: 'A',
        text: 'Electrons have a net motion to the left due to an electric potential difference.',
        trapExplanation:
          'Correct! In a metal wire, only negatively charged conduction electrons are free to move. Conventional current to the right corresponds to electrons drifting to the left, driven by the electric potential difference.',
      },
      {
        id: 'B',
        text: 'Electrons have a net motion to the right due to an electric potential difference.',
        trapExplanation:
          'AP Trap: Because electrons have negative charge ($-e$), their net drift is OPPOSITE to the conventional current direction.',
      },
      {
        id: 'C',
        text: 'Electrons have a net motion to the left due to the attraction from protons with a net motion to the right.',
        trapExplanation:
          'AP Trap: Protons are fixed in the solid crystal lattice of the metal wire and have zero net motion.',
      },
      {
        id: 'D',
        text: 'Electrons have a net motion to the right due to the attraction from protons with a net motion to the left.',
        trapExplanation:
          'AP Trap: Both the electron direction and the moving-proton claim are false.',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Ask two questions: (1) Do protons move in a solid wire? (2) Do negative electrons drift with or opposite to conventional current?',
    solutionSummary:
      'Conventional current to the right means higher potential is on the left. Mobile negative electrons are pulled toward higher potential (to the left) while lattice protons remain fixed.',
  },
  {
    id: 'pkt-q5',
    packetNumber: 5,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #5: Microscopic Particle Velocities When Current Is Zero',
    prompt:
      'The figure shows close-up views of a portion of a long, thin, horizontal wire. If the current in the wire is **zero**, which diagram best represents the motion of individual charge carrier particles within the wire? The arrows represent instantaneous particle velocities, and a dot with no arrow indicates a particle at rest.',
    circuitId: 'pkt-q5-wire-particles',
    options: [
      {
        id: 'A',
        text: 'Diagram (A) — All charge carriers are completely stationary.',
        trapExplanation:
          'AP Trap: Zero macroscopic current ($\\vec{v}_d = 0$) does NOT mean zero instantaneous speed! At any nonzero temperature, conduction electrons move rapidly due to thermal energy.',
      },
      {
        id: 'B',
        text: 'Diagram (B) — Charge carriers move strictly horizontally back and forth parallel to the wire.',
        trapExplanation:
          'AP Trap: Random thermal motion in a conductor occurs in ALL three-dimensional directions, not solely along the horizontal axis of the wire.',
      },
      {
        id: 'C',
        text: 'Diagram (C) — Charge carriers move uniformly to the right.',
        trapExplanation:
          'AP Trap: Uniform motion in one direction gives a large nonzero net current!',
      },
      {
        id: 'D',
        text: 'Diagram (D) — Charge carriers move in random directions with an average net velocity of zero.',
        trapExplanation:
          'Correct! With $I = 0$, conduction electrons undergo rapid, random thermal motion in all directions such that the vector sum (average drift velocity) is zero.',
      },
    ],
    correctAnswers: ['D'],
    hint: 'Even at $I = 0$, thermal agitation sends free electrons bouncing off lattice atoms in random 2D/3D directions.',
    solutionSummary:
      'When $I = 0$, individual conduction electrons still move at high thermal speeds in completely random directions (Diagram D), canceling out to zero net drift.',
  },
  {
    id: 'pkt-q8',
    packetNumber: 8,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #8: Cumulative Charge Graph for Wire X and Wire Y',
    prompt:
      'The graph shows the cumulative amount of charge moving past a cross section in each of two wires, Wire X and Wire Y, as a function of time. The currents $I_X$ and $I_Y$ in wires X and Y, respectively, are both constant during the time interval indicated in the graph, although they may or may not be constant outside of this time interval. Which of the following relations is correct for $I_X$ and $I_Y$?',
    graphId: 'pkt-q8-wire-xy-charge',
    options: [
      {
        id: 'A',
        text: '$I_X > (I_Y = 0)$',
        trapExplanation:
          'AP Trap: Confused a flat line ($Q_X = 3\\text{ C}$) with nonzero current, or read the y-value at $t = 10\\text{ s}$ instead of the slope!',
      },
      {
        id: 'B',
        text: '$I_X > I_Y > 0$',
        trapExplanation:
          'AP Trap: Wire X\'s cumulative charge stays stuck at $3\\text{ C}$ from $t = 10\\text{ s}$ to $14\\text{ s}$, meaning NO new charge is passing the cross section ($I_X = 0$).',
      },
      {
        id: 'C',
        text: '$I_Y > (I_X = 0)$',
        trapExplanation:
          'Correct! Current is the SLOPE $I = \\Delta Q / \\Delta t$. Wire X has slope $\\frac{3 - 3}{14 - 10} = 0\\text{ A}$, while Wire Y has slope $\\frac{4 - 0}{14 - 10} = 1.0\\text{ A} > 0$. Thus $I_Y > (I_X = 0)$.',
      },
      {
        id: 'D',
        text: '$I_Y > I_X > 0$',
        trapExplanation:
          'AP Trap: Thought $I_X > 0$ because $Q_X = 3\\text{ C} > 0$. Those $3\\text{ C}$ passed BEFORE $t = 10\\text{ s}$; during $10\\text{ s} \\le t \\le 14\\text{ s}$, $I_X = 0$!',
      },
    ],
    correctAnswers: ['C'],
    hint: 'Current is the SLOPE $\\Delta Q / \\Delta t$ of the cumulative charge graph, NOT the height $Q$!',
    solutionSummary:
      'During $10\\text{ s} \\le t \\le 14\\text{ s}$, Wire X has zero slope ($I_X = 0\\text{ A}$) while Wire Y has constant positive slope $I_Y = 4\\text{ C} / 4\\text{ s} = 1.0\\text{ A}$, giving $I_Y > (I_X = 0)$.',
  },
  {
    id: 'pkt-q9',
    packetNumber: 9,
    packetTopic: 'current',
    moduleId: 1,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #9: 9V Battery Terminal Polarity & Resistor Current',
    prompt:
      'A resistor is connected by wires to a battery, as shown in the figure (note that the **Negative Terminal** is connected to the left end of the resistor and the **Positive Terminal** is connected to the right end). What are the directions of the current and the net motion of electrons in the resistor?',
    circuitId: 'pkt-q9-9v-battery-resistor',
    options: [
      {
        id: 'A',
        text: 'The current is to the left and the net electron motion is to the right.',
        trapExplanation:
          'Correct! The right end of the resistor connects to the Positive Terminal ($+$) and the left end connects to the Negative Terminal ($-$). Conventional current flows through the resistor from $+$ to $-$ (**to the left**), while negative electrons move from $-$ to $+$ (**to the right**).',
      },
      {
        id: 'B',
        text: 'The current is to the right and the net electron motion is to the left.',
        trapExplanation:
          'AP Trap: Assumed the positive terminal was on the left without checking the labels on the battery!',
      },
      {
        id: 'C',
        text: 'Both the current and the net electron motion are to the left.',
        trapExplanation:
          'AP Trap: Conventional current and electron drift are ALWAYS in opposite directions.',
      },
      {
        id: 'D',
        text: 'Both the current and the net electron motion are to the right.',
        trapExplanation:
          'AP Trap: Conventional current and electron drift are ALWAYS in opposite directions.',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Trace which side of the resistor is wired to the Positive (+) terminal and which side is wired to the Negative (−) terminal!',
    solutionSummary:
      'Outside the battery, conventional current flows from the Positive Terminal (right side of resistor) to the Negative Terminal (left side of resistor)—so current in the resistor is to the left, and electron motion is to the right.',
  },
  {
    id: 'pkt-q10',
    packetNumber: 10,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'Core',
    title: "Packet #10: Direct Application of Ohm's Law",
    prompt:
      'What is the current in a $2.0\\,\\Omega$ resistor when a potential difference of $5.0\\text{ V}$ is applied across the resistor?',
    options: [
      {
        id: 'A',
        text: '$0.10\\text{ A}$',
        trapExplanation:
          'AP Trap: Arithmetic error; check $I = \\Delta V / R$.',
      },
      {
        id: 'B',
        text: '$0.40\\text{ A}$',
        trapExplanation:
          'AP Trap: Inverted Ohm\'s Law ($R / \\Delta V = 2.0 / 5.0 = 0.40$ instead of $\\Delta V / R$).',
      },
      {
        id: 'C',
        text: '$2.5\\text{ A}$',
        trapExplanation:
          'Correct! $I = \\frac{\\Delta V}{R} = \\frac{5.0\\text{ V}}{2.0\\,\\Omega} = 2.5\\text{ A}$.',
      },
      {
        id: 'D',
        text: '$10\\text{ A}$',
        trapExplanation:
          'AP Trap: Multiplied $\\Delta V \\cdot R = (5.0)(2.0) = 10$ instead of dividing $\\Delta V / R$.',
      },
    ],
    correctAnswers: ['C'],
    hint: 'Use $I = \\frac{\\Delta V}{R}$.',
    solutionSummary:
      'By Ohm\'s Law, $I = \\Delta V / R = 5.0\\text{ V} / 2.0\\,\\Omega = 2.5\\text{ A}$.',
  },
  {
    id: 'pkt-q12',
    packetNumber: 12,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'Core',
    title: 'Packet #12: Proportional Reasoning with Resistance and Voltage',
    prompt:
      'A resistor has a current $I$ when it is connected to a battery. A second resistor with **three times the resistance** of the first resistor is connected to a second battery that has **half the potential difference** of the first battery. What is the current in the second resistor?',
    options: [
      {
        id: 'A',
        text: '$\\frac{1}{6}I$',
        trapExplanation:
          'Correct! $I_2 = \\frac{\\Delta V_2}{R_2} = \\frac{\\frac{1}{2}\\Delta V_1}{3 R_1} = \\frac{1}{6}\\left(\\frac{\\Delta V_1}{R_1}\\right) = \\frac{1}{6}I$.',
      },
      {
        id: 'B',
        text: '$\\frac{2}{3}I$',
        trapExplanation:
          'AP Trap: Put the factor of $1/2$ in the denominator instead of the numerator.',
      },
      {
        id: 'C',
        text: '$\\frac{3}{2}I$',
        trapExplanation:
          'AP Trap: Used $R / \\Delta V$ instead of $\\Delta V / R$. Both halving $\\Delta V$ and tripling $R$ REDUCE current!',
      },
      {
        id: 'D',
        text: '$6I$',
        trapExplanation:
          'AP Trap: Inverted the entire ratio ($I_1 / I_2$ instead of $I_2$ in terms of $I$).',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Both changes—smaller voltage ($\\times \\frac{1}{2}$) and larger resistance ($\\div 3$)—decrease the current.',
    solutionSummary:
      'Substituting $\\Delta V_2 = \\frac{1}{2}\\Delta V_1$ and $R_2 = 3R_1$ into $I_2 = \\Delta V_2 / R_2$ gives $I_2 = \\frac{1/2}{3}I = \\frac{1}{6}I$.',
  },
  {
    id: 'pkt-q13',
    packetNumber: 13,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #13: Current in a Cylinder from Resistivity and Geometry',
    prompt:
      'A long cylinder with a length of $2.0\\text{ m}$ and a cross-sectional area of $0.020\\text{ m}^2$ is made from a material of resistivity $2.5\\,\\Omega\\cdot\\text{m}$. What is the current in the cylinder when a potential difference of $0.60\\text{ V}$ is applied across its ends?',
    options: [
      {
        id: 'A',
        text: '$0.0024\\text{ A}$',
        trapExplanation:
          'Correct! First find resistance: $R = \\frac{\\rho L}{A} = \\frac{(2.5)(2.0)}{0.020} = 250\\,\\Omega$. Then $I = \\frac{\\Delta V}{R} = \\frac{0.60\\text{ V}}{250\\,\\Omega} = 0.0024\\text{ A}$.',
      },
      {
        id: 'B',
        text: '$0.015\\text{ A}$',
        trapExplanation:
          'AP Trap: Miscomputed $R = 40\\,\\Omega$ by multiplying instead of dividing by $L$ or $\\rho$.',
      },
      {
        id: 'C',
        text: '$24\\text{ A}$',
        trapExplanation:
          'AP Trap: Decimal-place slip of $10^4$ when dividing by $0.020$.',
      },
      {
        id: 'D',
        text: '$150\\text{ A}$',
        trapExplanation:
          'AP Trap: Multiplied $R \\cdot \\Delta V = (250)(0.60) = 150$ instead of dividing $\\Delta V / R$!',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Step 1: Compute $R = \\frac{\\rho L}{A}$. Step 2: Compute $I = \\frac{\\Delta V}{R}$.',
    solutionSummary:
      '$R = \\frac{(2.5\\,\\Omega\\cdot\\text{m})(2.0\\text{ m})}{0.020\\text{ m}^2} = 250\\,\\Omega$. Then $I = \\frac{0.60\\text{ V}}{250\\,\\Omega} = 0.0024\\text{ A}$.',
  },
  {
    id: 'pkt-q14',
    packetNumber: 14,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'Core',
    title: 'Packet #14: Doubling Cross-Sectional Area (Area vs. Radius Check)',
    prompt:
      'A wire connected to a battery carries a current $I$. A second wire of the same length and **twice the cross-sectional area** of the first wire is made from the same material. What is the current in the second wire when it is connected to the same battery?',
    options: [
      {
        id: 'A',
        text: '$\\frac{I}{2}$',
        trapExplanation:
          'AP Trap: Thicker wire has LOWER resistance, which INCREASES current rather than halving it.',
      },
      {
        id: 'B',
        text: '$I$',
        trapExplanation:
          'AP Trap: Cross-sectional area directly affects resistance ($R = \\rho L / A$).',
      },
      {
        id: 'C',
        text: '$2I$',
        trapExplanation:
          'Correct! Because cross-sectional AREA $A$ itself is doubled ($A_2 = 2A_1$), $R_2 = \\frac{\\rho L}{2A_1} = \\frac{1}{2}R_1$, doubling the current to $2I$.',
      },
      {
        id: 'D',
        text: '$4I$',
        trapExplanation:
          'AP Trap: Squared the factor of $2$! You only square when RADIUS or DIAMETER is doubled—here AREA itself was already given as $2A$!',
      },
    ],
    correctAnswers: ['C'],
    hint: 'Read carefully: the problem doubles the **cross-sectional area** $A$ directly, NOT the radius!',
    solutionSummary:
      'Doubling $A$ halves $R = \\rho L / A$. Connected across the same battery $\\Delta V$, halving $R$ doubles the current to $2I$.',
  },
  {
    id: 'pkt-q15',
    packetNumber: 15,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #15: Current Ratio $I_2 : I_1$ When Doubling Both Radius and Length',
    prompt:
      'Two wires, Wire 1 and Wire 2, have circular cross sections and are made from the same material. Wire 1 has a cross-sectional radius $r$ and length $L$, and Wire 2 has a cross-sectional radius $2r$ and length $2L$. Wires 1 and 2 are connected to identical batteries and have currents $I_1$ and $I_2$, respectively. What is the ratio $I_2 : I_1$?',
    options: [
      {
        id: 'A',
        text: '$1 : 2$',
        trapExplanation:
          'AP Trap: That is the resistance ratio $R_2 : R_1 = 1 : 2$! Because $I = \\Delta V / R$, current ratio is the inverse: $I_2 : I_1 = 2 : 1$.',
      },
      {
        id: 'B',
        text: '$2 : 1$',
        trapExplanation:
          'Correct! $R_2 = \\frac{\\rho (2L)}{\\pi (2r)^2} = \\frac{2}{4}R_1 = \\frac{1}{2}R_1$. Connected to identical batteries, $I_2 / I_1 = R_1 / R_2 = 2 : 1$.',
      },
      {
        id: 'C',
        text: '$1 : 4$',
        trapExplanation:
          'AP Trap: Ignored the doubled length AND inverted the current/resistance relationship.',
      },
      {
        id: 'D',
        text: '$4 : 1$',
        trapExplanation:
          'AP Trap: Accounted for $(2r)^2 = 4r^2$ in area, but forgot that Wire 2 also has twice the length ($2L$).',
      },
    ],
    correctAnswers: ['B'],
    hint: 'Find $R_2$ in terms of $R_1$ using $A = \\pi r^2$, then invert to get $I_2 : I_1$.',
    solutionSummary:
      'Doubling radius quadruples area ($4A_1$) while doubling length gives $R_2 = \\frac{2}{4}R_1 = \\frac{1}{2}R_1$. With equal $\\Delta V$, half the resistance carries twice the current: $I_2 : I_1 = 2 : 1$.',
  },
  {
    id: 'pkt-q16',
    packetNumber: 16,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #16: Calculating Material Resistivity (Millimeter Unit Trap)',
    prompt:
      'A long wire has a length of $1.5\\text{ m}$, a circular cross-section of radius $1.0\\text{ mm}$, and a resistance of $0.10\\,\\Omega$. What is the resistivity of the wire material?',
    options: [
      {
        id: 'A',
        text: '$2.1 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}$',
        trapExplanation:
          'Correct! Convert $r = 1.0\\text{ mm} = 1.0 \\times 10^{-3}\\text{ m}$. Then $A = \\pi r^2 = 3.14 \\times 10^{-6}\\text{ m}^2$, and $\\rho = \\frac{R A}{L} = \\frac{(0.10)(3.14 \\times 10^{-6})}{1.5} = 2.1 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}$.',
      },
      {
        id: 'B',
        text: '$6.7 \\times 10^{-5}\\,\\Omega\\cdot\\text{m}$',
        trapExplanation:
          'AP Trap: Substituted radius $r = 1.0 \\times 10^{-3}$ directly in place of area $A = \\pi r^2$ ($0.10 \\times 10^{-3} / 1.5 = 6.7 \\times 10^{-5}$)!',
      },
      {
        id: 'C',
        text: '$1.5 \\times 10^{2}\\,\\Omega\\cdot\\text{m}$',
        trapExplanation:
          'AP Trap: Rearranged $R = \\rho L / A$ incorrectly and forgot the millimeter-to-meter conversion.',
      },
      {
        id: 'D',
        text: '$4.8 \\times 10^{4}\\,\\Omega\\cdot\\text{m}$',
        trapExplanation:
          'AP Trap: Computed the reciprocal $1 / \\rho = \\frac{L}{RA} = 4.8 \\times 10^6$ (or with unit slip $4.8 \\times 10^4$).',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Convert $1.0\\text{ mm} = 1.0 \\times 10^{-3}\\text{ m}$ BEFORE squaring in $A = \\pi r^2$, then use $\\rho = \\frac{RA}{L}$.',
    solutionSummary:
      'With $A = \\pi (1.0 \\times 10^{-3}\\text{ m})^2 = 3.14 \\times 10^{-6}\\text{ m}^2$, $\\rho = \\frac{RA}{L} = \\frac{(0.10\\,\\Omega)(3.14 \\times 10^{-6}\\text{ m}^2)}{1.5\\text{ m}} = 2.1 \\times 10^{-7}\\,\\Omega\\cdot\\text{m}$.',
  },
  {
    id: 'pkt-q17',
    packetNumber: 17,
    packetTopic: 'resistivity',
    moduleId: 2,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #17: Balancing Length, Radius, and Resistivity for Equal Resistance',
    prompt:
      'Two cylindrical rods, Rod 1 and Rod 2, have resistances of $R_1$ and $R_2$, respectively. Rod 1 has length $L_1$, cross-sectional radius $r_1$, and is made from a material with resistivity $\\rho_1$. For which of the following combinations of length, cross-sectional radius, and resistivity for Rod 2 is it possible for $R_2$ to be equal to $R_1$?',
    tableData: {
      headers: ['Choice', 'Length', 'Cross-sectional Radius', 'Resistivity'],
      rows: [
        ['A', 'Greater than $L_1$', 'Greater than $r_1$', 'Equal to $\\rho_1$'],
        ['B', 'Greater than $L_1$', 'Less than $r_1$', 'Greater than $\\rho_1$'],
        ['C', 'Equal to $L_1$', 'Greater than $r_1$', 'Less than $\\rho_1$'],
        ['D', 'Less than $L_1$', 'Greater than $r_1$', 'Equal to $\\rho_1$'],
      ],
    },
    options: [
      {
        id: 'A',
        text: 'Choice A (Length $> L_1$, Radius $> r_1$, Resistivity $= \\rho_1$)',
        trapExplanation:
          'Correct! Since $R = \\frac{\\rho L}{\\pi r^2}$, increasing $L$ tends to increase $R_2$ while increasing $r$ tends to decrease $R_2$. Those two opposing effects cancel whenever $\\frac{L_2}{r_2^2} = \\frac{L_1}{r_1^2}$ (for example, $L_2 = 4L_1$ and $r_2 = 2r_1$).',
      },
      {
        id: 'B',
        text: 'Choice B (Length $> L_1$, Radius $< r_1$, Resistivity $> \\rho_1$)',
        trapExplanation:
          'AP Trap: Every single change in B (longer $L$, thinner $r$, higher $\\rho$) INCREASES resistance, forcing $R_2 > R_1$ always.',
      },
      {
        id: 'C',
        text: 'Choice C (Length $= L_1$, Radius $> r_1$, Resistivity $< \\rho_1$)',
        trapExplanation:
          'AP Trap: Larger radius AND lower resistivity both DECREASE resistance, forcing $R_2 < R_1$ always.',
      },
      {
        id: 'D',
        text: 'Choice D (Length $< L_1$, Radius $> r_1$, Resistivity $= \\rho_1$)',
        trapExplanation:
          'AP Trap: Shorter length AND larger radius both DECREASE resistance, forcing $R_2 < R_1$ always.',
      },
    ],
    correctAnswers: ['A'],
    hint: 'In $R = \\frac{\\rho L}{\\pi r^2}$, to keep $R_2 = R_1$ you need at least one factor pushing $R_2$ UP and one factor pushing $R_2$ DOWN!',
    solutionSummary:
      'Only Choice A has compensating changes: $L_2 > L_1$ increases the numerator while $r_2 > r_1$ increases the denominator, allowing $R_2 = R_1$ whenever $L_2 / L_1 = (r_2 / r_1)^2$.',
  },
  {
    id: 'pkt-q19',
    packetNumber: 19,
    packetTopic: 'switches',
    moduleId: 4,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #19: Four-Switch Logic Table — Lighting Only One Bulb',
    prompt:
      'In the circuit shown in the figure, switches $S_1, S_2, S_3,$ and $S_4$ are used to control light bulbs X, Y, and Z. Which of the following switch settings results in **only one** of the three bulbs having charge flow through it and lighting up?',
    circuitId: 'pkt-q19-four-switches',
    tableData: {
      headers: ['Choice', '$S_1$', '$S_2$', '$S_3$', '$S_4$'],
      rows: [
        ['A', 'Closed', 'Open', 'Open', 'Closed'],
        ['B', 'Closed', 'Closed', 'Open', 'Closed'],
        ['C', 'Open', 'Closed', 'Open', 'Closed'],
        ['D', 'Open', 'Open', 'Closed', 'Open'],
      ],
    },
    options: [
      {
        id: 'A',
        text: 'Choice A ($S_1$ Closed, $S_2$ Open, $S_3$ Open, $S_4$ Closed)',
        trapExplanation:
          'Correct! Closing $S_1$ and $S_4$ completes the upper-left loop (Battery $\\to S_1 \\to \\text{Bulb X} \\to S_4 \\to$ Battery), lighting Bulb X. Because $S_2$ is open, no current can reach Bulb Y or return through Bulb Z—so ONLY Bulb X lights!',
      },
      {
        id: 'B',
        text: 'Choice B ($S_1$ Closed, $S_2$ Closed, $S_3$ Open, $S_4$ Closed)',
        trapExplanation:
          'AP Trap: With $S_2$ also closed, current flows through BOTH the Bulb X loop AND the outer loop containing Bulb Y and Bulb Z—lighting ALL THREE bulbs!',
      },
      {
        id: 'C',
        text: 'Choice C ($S_1$ Open, $S_2$ Closed, $S_3$ Open, $S_4$ Closed)',
        trapExplanation:
          'AP Trap: Because $S_1$ is directly in series with the positive terminal of the battery, leaving $S_1$ open prevents ANY bulb from lighting ($0$ bulbs)!',
      },
      {
        id: 'D',
        text: 'Choice D ($S_1$ Open, $S_2$ Open, $S_3$ Closed, $S_4$ Open)',
        trapExplanation:
          'AP Trap: $S_1$ is open, completely isolating the battery ($0$ bulbs light).',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Notice where Bulb Z sits (on the bottom rail) vs. where $S_4$ returns to the battery wire (above Bulb Z)!',
    solutionSummary:
      '$S_1$ must be closed for any current to leave the battery. With $S_1$ and $S_4$ closed while $S_2$ is open, current circulates solely through the upper-left loop containing Bulb X, bypassing Bulb Y and Bulb Z completely.',
  },
  {
    id: 'pkt-q20',
    packetNumber: 20,
    packetTopic: 'switches',
    moduleId: 4,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #20: Closed Loops That Include the Battery',
    prompt:
      'A circuit consists of a battery, two switches, and three resistors $R_1, R_2,$ and $R_3$, connected as shown in the figure. Which resistor(s) have a current when **both switches are closed**, and what reasoning supports the claim?',
    circuitId: 'pkt-q20-two-switches-three-resistors',
    options: [
      {
        id: 'A',
        text: 'Only $R_1$ has a current. $R_1$ is the closest resistor to the battery.',
        trapExplanation:
          'AP Trap: Physical proximity to the battery does not cut off parallel branches! Because $R_1 > 0$, the middle branch does NOT short out the outer branch.',
      },
      {
        id: 'B',
        text: 'Only $R_1$ has a current. Electrons from the battery\'s negative terminal can flow through $R_1$ without passing through any other circuit element.',
        trapExplanation:
          'AP Trap: Current splits at a parallel junction! Having a path through $R_1$ does not stop current from also taking the parallel path through $R_2$ and $R_3$.',
      },
      {
        id: 'C',
        text: 'All three resistors have a current. There is a closed electrical loop that includes all three resistors.',
        trapExplanation:
          'AP Trap (Subtle!): A closed loop containing ONLY resistors (like the right-hand loop $R_1$-$R_2$-$R_3$ by itself) does NOT guarantee current—if the battery were disconnected, that resistor-only loop would still be closed with ZERO current! Each resistor must be in a closed loop **that includes the battery**.',
      },
      {
        id: 'D',
        text: 'All three resistors have a current. Each resistor is in a closed electrical loop that includes the battery.',
        trapExplanation:
          'Correct! With both switches closed, $R_1$ forms a closed loop with the battery ($\\Delta V_{R_1} = \\varepsilon$), and $(R_2 + R_3)$ forms a parallel closed loop with the battery ($\\Delta V_{23} = \\varepsilon$). Therefore all three resistors carry current.',
      },
    ],
    correctAnswers: ['D'],
    hint: 'Compare (C) and (D) carefully: can a closed loop of resistors carry steady current if that loop doesn\'t include a source of emf?',
    solutionSummary:
      'Closing both switches connects $R_1$ in parallel with the series pair $(R_2 + R_3)$ across the battery. Because each branch forms a complete closed loop containing the battery (and no zero-resistance short exists across the battery), all three resistors carry current.',
  },
  {
    id: 'pkt-q23',
    packetNumber: 23,
    packetTopic: 'switches',
    moduleId: 4,
    questionType: 'single',
    difficulty: 'AP Standard',
    title: 'Packet #23: Six Bulbs & Three Switches — Isolating Bulb X',
    prompt:
      'A circuit consists of a battery, six identical light bulbs, and three switches labeled A, B, and C, as shown in the figure. One of the bulbs is labeled "Bulb X." Initially, all three switches are closed and all six bulbs are lit. A student wants to turn off Bulb X by opening **only one** switch. Opening which switch, if any, will cause Bulb X to turn off?',
    circuitId: 'pkt-q23-six-bulbs',
    options: [
      {
        id: 'A',
        text: 'Switch A',
        trapExplanation:
          'Correct! Switch A is in the main series trunk directly feeding Bulb X (and the entire circuit). Opening Switch A breaks every closed conducting path through Bulb X, turning Bulb X off immediately.',
      },
      {
        id: 'B',
        text: 'Switch B',
        trapExplanation:
          'AP Trap: Switch B only controls its own parallel middle branch; opening Switch B leaves closed loops through Switch A, Bulb X, Branch C, and the outer branch intact!',
      },
      {
        id: 'C',
        text: 'Switch C',
        trapExplanation:
          'AP Trap: Switch C only disconnects its single parallel branch while Bulb X continues to carry current via Branch B and the outer loop.',
      },
      {
        id: 'D',
        text: 'No switch, when opened by itself, will cause Bulb X to go out.',
        trapExplanation:
          'AP Trap: That would be true for the rightmost outer bulb if A remained closed and B/C were opened one at a time, NOT for Bulb X which sits in series with Switch A!',
      },
    ],
    correctAnswers: ['A'],
    hint: 'Trace whether any complete loop from Battery $+$ through Bulb X to Battery $-$ remains if you open A vs. B vs. C.',
    solutionSummary:
      'Switch A sits directly in series with Bulb X on the main battery trunk. Opening Switch A breaks all closed loops through the battery and turns Bulb X off, whereas Switches B and C only control downstream parallel branches.',
  },
  {
    id: 'pkt-q24',
    packetNumber: 24,
    packetTopic: 'switches',
    moduleId: 4,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #24: Toggling a Branch Switch — Bulbs X, Y, and Z',
    prompt:
      'A circuit consists of a battery, three identical lightbulbs X, Y, and Z, and a switch, as shown in the figure. When the switch is closed, all three bulbs are lit. Which of the following correctly describes the behavior of each bulb as the switch is **opened and closed several times**?',
    circuitId: 'pkt-q24-xyz-switch',
    tableData: {
      headers: ['Choice', 'Bulb X', 'Bulb Y', 'Bulb Z'],
      rows: [
        ['A', 'Always On', 'Always On', 'Always On'],
        ['B', 'Off and On', 'Always On', 'Always On'],
        ['C', 'Off and On', 'Always On', 'Off and On'],
        ['D', 'Off and On', 'Off and On', 'Off and On'],
      ],
    },
    options: [
      {
        id: 'A',
        text: 'Choice A (X: Always On, Y: Always On, Z: Always On)',
        trapExplanation:
          'AP Trap: When the bottom-left switch is open, the left branch containing Bulb X is an open dead-end and cannot carry current.',
      },
      {
        id: 'B',
        text: 'Choice B (X: Off and On, Y: Always On, Z: Always On)',
        trapExplanation:
          'Correct! Look where the battery is (on the right!). When the switch is open, the right-hand loop (Battery $\\to$ Bulb Y $\\to$ Bulb Z $\\to$ Battery) is STILL completely closed, so Bulbs Y and Z stay ON! Closing and opening the switch only toggles Bulb X off and on (while slightly changing Y and Z\'s brightness, never turning them off).',
      },
      {
        id: 'C',
        text: 'Choice C (X: Off and On, Y: Always On, Z: Off and On)',
        trapExplanation:
          'AP Trap: Assumed Bulb Z is in the switched left branch! Bulb Z is in the right-hand main return path between Bulb Y and the battery, so current from Bulb Y ALWAYS flows through Bulb Z.',
      },
      {
        id: 'D',
        text: 'Choice D (X: Off and On, Y: Off and On, Z: Off and On)',
        trapExplanation:
          'AP Trap: Mistook the left vertical branch (Bulb X) for the battery! The battery is on the RIGHT, so the switch is only in Branch X, not in the main battery line.',
      },
    ],
    correctAnswers: ['B'],
    hint: 'Locate the BATTERY first (far right vertical branch)! Trace the right-hand loop when the switch on the bottom-left is OPEN.',
    solutionSummary:
      'Because the battery is on the right, Bulb Y and Bulb Z form an uninterrupted closed loop with the battery even when the switch is open (so Y and Z are Always On). Toggling the switch only connects and disconnects the left branch containing Bulb X (Off and On).',
  },
  {
    id: 'pkt-q27',
    packetNumber: 27,
    packetTopic: 'switches',
    moduleId: 4,
    questionType: 'single',
    difficulty: 'High-Trap',
    title: 'Packet #27: Counting Active Resistors Across Switch Combinations ($S_X, S_Y$)',
    prompt:
      'The figure shows a circuit comprised of two switches ($S_X$ and $S_Y$), four identical resistors ($R_1, R_2, R_3,$ and $R_4$), and a battery. Consider the following two combinations of switch positions:\n• **Combination 1:** $S_X$ is closed and $S_Y$ is open. There are $n_1$ resistors in the circuit that have a nonzero current.\n• **Combination 2:** $S_X$ is open and $S_Y$ is closed. There are $n_2$ resistors in the circuit that have a nonzero current.\n\nWhich of the following is a correct relation for $n_1$ and $n_2$?',
    circuitId: 'pkt-q27-sx-sy-four-resistors',
    options: [
      {
        id: 'A',
        text: '$n_1 > (n_2 = 0)$',
        trapExplanation:
          'AP Trap: Swapped the roles of $S_X$ and $S_Y$! Look at the battery on the far right: $S_Y$ is directly in series with the battery, NOT $S_X$!',
      },
      {
        id: 'B',
        text: '$n_1 > n_2 > 0$',
        trapExplanation:
          'AP Trap: In Combination 1, $S_Y$ is OPEN right next to the battery, so ZERO resistors get current ($n_1 = 0$), even though $S_X$ connects $R_1, R_2, R_3$ to each other!',
      },
      {
        id: 'C',
        text: '$n_2 > (n_1 = 0)$',
        trapExplanation:
          'Correct! In Combination 1 ($S_Y$ open), the battery is completely disconnected at $S_Y$, so $n_1 = 0$. In Combination 2 ($S_Y$ closed, $S_X$ open), current flows around the right-most loop through $R_3$ and $R_4$ (while $R_1, R_2$ are cut off by open $S_X$), giving $n_2 = 2$. Thus $n_2 > (n_1 = 0)$!',
      },
      {
        id: 'D',
        text: '$n_2 > n_1 > 0$',
        trapExplanation:
          'AP Trap: Correctly saw $n_2 > n_1$, but missed that $n_1$ is strictly ZERO because open switch $S_Y$ breaks the main battery branch.',
      },
    ],
    correctAnswers: ['C'],
    hint: 'Find the battery first (far right)! Which switch sits directly in series with the battery\'s top terminal?',
    solutionSummary:
      'Switch $S_Y$ is in the main line adjacent to the battery. When $S_Y$ is open (Combination 1), no closed loop includes the battery, so $n_1 = 0$. When $S_Y$ is closed and $S_X$ is open (Combination 2), current flows through $R_3$ and $R_4$, giving $n_2 = 2$ and $n_2 > (n_1 = 0)$.',
  },
]
