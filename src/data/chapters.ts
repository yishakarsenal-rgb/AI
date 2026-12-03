export interface ChapterTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface TimelineItem {
  period: string;
  title: string;
  detail: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  summary: string;
  blocks: {
    heading?: string;
    points: string[];
  }[];
  tables?: ChapterTable[];
  timeline?: TimelineItem[];
  codeSnippet?: {
    title: string;
    code: string;
  };
  keyTakeaways: string[];
}

export interface ChapterContent {
  id: 1 | 2;
  numberLabel: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  instructorNote: string;
  estimatedReadMinutes: number;
  sections: ChapterSection[];
}

export const chapters: ChapterContent[] = [
  {
    id: 1,
    numberLabel: 'Chapter 01',
    title: 'Introduction to Artificial Intelligence',
    shortTitle: 'Ch. 1: Intro to AI',
    subtitle:
      'Foundations, history, AI advocators, four approaches, types of AI, applications, and the shift from Expert Systems to Machine Learning.',
    instructorNote: 'Unity University • Dept. of Computer Science • Intro to AI (Zebiba Yesuf)',
    estimatedReadMinutes: 14,
    sections: [
      {
        id: 'intelligence-and-ai',
        title: '1.1 Intelligence vs. Artificial Intelligence',
        summary:
          'Understanding what human intelligence entails, how AI is defined, why we study AI, and what qualifies as intelligent behavior.',
        blocks: [
          {
            heading: 'What is Intelligence?',
            points: [
              'Intelligence is the ability to acquire and apply knowledge and skills.',
              'Dictionary definition: "The ability to comprehend; to understand and profit from experience."',
              'Formula view: Intelligence = Knowledge + ability to perceive, feel, comprehend, process, communicate, judge, and learn.',
              'Core elements of intelligence: understanding, reasoning, problem solving, learning, common sense, generalizing, inference, analogy, recall, intuition, emotion, and self-awareness.',
            ],
          },
          {
            heading: 'What is Artificial Intelligence (AI)?',
            points: [
              'AI is an interdisciplinary field aiming at developing techniques and tools for solving problems that humans are good at.',
              'Digital computer / robot performing tasks commonly associated with intelligent beings.',
              'Simulation of human intelligence processes by machines—specifically learning, reasoning, and self-correction.',
              'Study of ideas that enable computers to be intelligent (decision making, object detection, complex problem solving).',
              'Bottom line: "How close or how well a computer can imitate or go beyond, when compared to a human being."',
            ],
          },
          {
            heading: 'What is Intelligent Behavior?',
            points: [
              'Learn from experience and apply "learnt" or "programmed" knowledge to solve problems.',
              'Respond flexibly in situations that are: (1) new or unanticipated, (2) ambiguous (not clearly defined), or (3) specified by contradictory information.',
              'Use reasoning in solving problems, understand and infer facts and rules.',
              'Recognize the relative importance of different elements in a situation.',
            ],
          },
          {
            heading: 'Why Study AI & What is AI Concerned With?',
            points: [
              'Emerging technology powering smart cities, healthcare, transport, logistics, trade, and security.',
              'Makes computers more useful; turning theory into working programs forces us to work out details; computers act as experimental subjects.',
              'AI is concerned with two basic ideas: (1) studying human thought processes to understand intelligence, and (2) representing thought processes using computers to test theories of intelligence.',
            ],
          },
        ],
        keyTakeaways: [
          'Intelligence combines knowledge with cognitive abilities (perceive, reason, learn, judge).',
          'AI processes center on learning, reasoning, and self-correction.',
          'Intelligent behavior requires flexibility in novel, ambiguous, or contradictory situations.',
        ],
      },
      {
        id: 'history-and-foundations',
        title: '1.2 Foundations & History of AI',
        summary:
          'Academic disciplines that shaped AI and the milestone timeline from McCulloch & Pitts (1943) to Intelligent Agents (1995).',
        blocks: [
          {
            heading: 'Foundations of AI (Interdisciplinary Roots)',
            points: [
              'Philosophy: 450 BC — Socrates asked for an algorithm to distinguish pious from non-pious individuals; Aristotle developed formal laws for reasoning.',
              'Economics: 1776 — Adam Smith viewed economies as consisting of agents maximizing their own well-being (payoff).',
              'Mathematics: 1847 — George Boole introduced a formal language for making logical inference (algorithms, computation, probability).',
              'Neuroscience / Neurology: 1861 — Study of how brains process information, memory, and learning.',
              'Psychology: 1879 — Cognitive psychology initiated; theories of mind and experiments with human/animal intelligence.',
              'Linguistics: 1957 — B.F. Skinner studied the behaviorist approach to language learning (syntax & semantics).',
              'Computer Science & Engineering: Algorithms, data representations, and engineering platforms to build and test intelligent systems.',
            ],
          },
        ],
        timeline: [
          {
            period: '1943',
            title: 'McCulloch & Pitts',
            detail: 'Proposed the Boolean circuit model of the brain (first mathematical model of a neural network).',
          },
          {
            period: '1950',
            title: 'Alan Turing',
            detail: 'Published "Computing Machinery and Intelligence," introducing the Turing Test.',
          },
          {
            period: '1956',
            title: 'Dartmouth Conference',
            detail: 'The term "Artificial Intelligence" was officially coined and adopted as a field.',
          },
          {
            period: '1950s',
            title: 'Early AI Programs',
            detail: "Arthur Samuel's Checkers program, Newell & Simon's Logic Theorist, and Gelernter's Geometry Engine.",
          },
          {
            period: '1965',
            title: "Robinson's Resolution Algorithm",
            detail: 'Complete algorithm for logical reasoning.',
          },
          {
            period: '1966–1973',
            title: 'First AI Winter & Complexity Discovery',
            detail: 'AI discovered computational complexity; neural network research nearly disappeared; early knowledge-based systems began.',
          },
          {
            period: '1969–1979',
            title: 'Knowledge-Based Systems Era',
            detail: 'Growth and early development of expert and knowledge-based systems.',
          },
          {
            period: '1980',
            title: 'AI Becomes an Industry',
            detail: 'Commercial adoption of expert systems in corporations.',
          },
          {
            period: '1986',
            title: 'Neural Networks Return',
            detail: 'Backpropagation revived neural network popularity.',
          },
          {
            period: '1987',
            title: 'AI Becomes a Science',
            detail: 'Shift toward rigorous mathematical, probabilistic, and empirical methodology.',
          },
          {
            period: '1995',
            title: 'Emergence of Intelligent Agents',
            detail: 'Focus moved toward integrated rational agents acting in environments.',
          },
        ],
        keyTakeaways: [
          '1956 Dartmouth meeting = official birth of the name "Artificial Intelligence".',
          '1943 McCulloch & Pitts = Boolean brain model; 1950 Turing = Turing Test.',
          '1966–1973 saw computational complexity hurdles and neural network decline; 1986 brought neural networks back.',
        ],
      },
      {
        id: 'natural-vs-ai',
        title: '1.3 Natural Intelligence vs. Artificial Intelligence',
        summary:
          'Direct exam-ready comparison of the advantages and disadvantages of Natural (human) Intelligence versus Artificial Intelligence.',
        blocks: [
          {
            heading: 'Core Distinction',
            points: [
              'Natural Intelligence (NI) is biological, creative, sensory-driven, and contextually broad—but perishable, expensive, and hard to document.',
              'Artificial Intelligence (AI) is permanent, consistent, easily duplicated, and less expensive commercially once built—but lacks intrinsic creativity and operates within programmed/symbolic limits.',
            ],
          },
        ],
        tables: [
          {
            caption: 'AI Advantages vs. Natural Intelligence Disadvantages',
            headers: ['AI Advantages', 'Natural Intelligence Disadvantages'],
            rows: [
              [
                'Ease of duplication and dissemination of knowledge',
                'Duplication and transfer of expertise requires long apprenticeship',
              ],
              [
                'More permanent storage of knowledge',
                'Perishable — people forget or become inaccessible',
              ],
              [
                'Consistent, thorough, and formal (computer technology)',
                'Can be erratic, as most people are',
              ],
              [
                'Easily documented and introspected (decisions can be traced)',
                'Difficult to document — people do things but cannot explain how',
              ],
              [
                'Less expensive commercially (bought once, used frequently)',
                'Domain experts are expensive to hire and retain',
              ],
            ],
          },
          {
            caption: 'Natural Intelligence Advantages vs. AI Disadvantages',
            headers: ['Natural Intelligence Advantages', 'AI Disadvantages'],
            rows: [
              [
                'Creative — ability to acquire knowledge is inherent in humans',
                'Static knowledge — traditional AI works only with programmed knowledge',
              ],
              [
                'Works directly with rich sensory experience',
                'Often limited to symbolic input (in classical AI systems)',
              ],
              [
                'Natural ability to reason across a wide context of experience',
                'Very limited scope; reasons only within the implemented mechanism',
              ],
            ],
          },
        ],
        keyTakeaways: [
          'AI wins on permanence, consistency, documentation, duplication, and long-term cost.',
          'Natural Intelligence wins on creativity, sensory richness, and broad contextual reasoning.',
        ],
      },
      {
        id: 'advocators-goals-approaches',
        title: '1.4 AI Advocators, Goals & Four Approaches',
        summary:
          'Strong vs. Weak AI advocators, core goals of AI, and the 2×2 framework of AI approaches (Humanistic vs. Rationalist).',
        blocks: [
          {
            heading: 'AI Advocators: Strong AI vs. Weak AI',
            points: [
              'Strong AI Advocators: Believe technologists will eventually build computers with all cognitive, memory, and emotional capabilities of the human brain, becoming more intelligent than humans.',
              'Weak AI Advocators: Believe if people want a computer that thinks, they would need to replace circuits with proteins; realistically, AI builds robust computer systems mainly for decision support and decision making.',
            ],
          },
          {
            heading: 'Goals of Artificial Intelligence',
            points: [
              'Replicate human intelligence and solve knowledge-intensive tasks.',
              'Establish an intelligent connection between perception and action.',
              'Build machines performing tasks requiring human intelligence: proving theorems, playing chess, planning surgical operations, driving a car in traffic.',
              'Create systems that exhibit intelligent behavior, learn new things by themselves, demonstrate, explain, and advise users.',
            ],
          },
          {
            heading: 'The Two Main Approaches (Four Dimensions)',
            points: [
              'Humanistic-Centered Approach (Empirical science — centered on humans):',
              '  1. Thinking Humanly (Cognitive Modeling): Programs that reason like humans do (e.g., chess program mimicking human thought mistakes/patterns, not just optimal play); requires understanding internal brain activity.',
              '  2. Acting Humanly (The Turing Test): Operational test for intelligent behavior — achieving human-level performance when interacting with people. Major components required: Knowledge representation, Reasoning, Language understanding (NLP), and Learning.',
              'Rationalist Approach (Centered on rationality / ideal performance):',
              '  3. Thinking Rationally (Laws of Thought): Correct reasoning via logic from correct premises (Aristotle syllogism: "Abebe is a man; all men are mortal; therefore Abebe is mortal"). Initiated the field of formal logic.',
              '  4. Acting Rationally (The Rational Agent): Doing the right thing to achieve goals given beliefs. AI is the study and construction of rational agents that perceive, represent knowledge, reason, learn, and act.',
            ],
          },
        ],
        tables: [
          {
            caption: 'The 4 Approaches of AI Matrix',
            headers: ['Dimension', 'Human-Centered (Empirical)', 'Rationality-Centered (Ideal)'],
            rows: [
              [
                'Thought Process (Thinking)',
                'Thinking Humanly — Cognitive Modeling',
                'Thinking Rationally — Laws of Thought (Logic)',
              ],
              [
                'Behavior (Acting)',
                'Acting Humanly — The Turing Test',
                'Acting Rationally — Rational Agent Approach',
              ],
            ],
          },
        ],
        keyTakeaways: [
          'Strong AI = full human-like cognition & emotions; Weak AI = robust decision-support systems.',
          'Acting Humanly = Turing Test; Thinking Humanly = Cognitive Modeling.',
          'Thinking Rationally = Laws of Thought (Aristotle); Acting Rationally = Rational Agent.',
        ],
      },
      {
        id: 'types-of-ai',
        title: '1.5 Types of Artificial Intelligence',
        summary:
          'Classification of AI into 4 Functionality types and 3 Capability types—a guaranteed midterm topic.',
        blocks: [
          {
            heading: 'Category A: Based on Functionality (4 Types)',
            points: [
              '1. Reactive Machines: Most basic AI; do NOT store memories or past experiences; focus strictly on current scenarios and react with the best possible action. Examples: IBM Deep Blue, Google AlphaGo.',
              '2. Limited Memory: Can store past experiences/data for a short period of time to make decisions. Example: Self-driving cars (tracking recent speed and distance of nearby cars, speed limits).',
              '3. Theory of Mind: Should understand human emotions, people, beliefs, and interact socially like humans. Still NOT developed (under active research).',
              '4. Self-Awareness: Future/hypothetical AI; super intelligent with its own consciousness, sentiments, and self-awareness; smarter than the human mind. Does NOT exist in reality.',
            ],
          },
          {
            heading: 'Category B: Based on Capabilities (3 Types)',
            points: [
              '1. Weak AI / Narrow AI (ANI): Performs a dedicated task with intelligence; cannot perform beyond its trained field/limitations and fails unpredictably outside its scope. Most common and ONLY currently existing AI. Examples: Apple Siri, IBM Watson (Expert system + ML + NLP), chess, e-commerce recommendations, self-driving cars, speech/image recognition.',
              '2. General AI (AGI): Could perform ANY intellectual task with human-level efficiency, thinking and reasoning like a human on its own. Currently does NOT exist (major research focus).',
              '3. Super AI (ASI): Surpasses human intelligence and performs any task better than humans with cognitive properties (thinking, reasoning, solving puzzles, judging, planning, learning, communicating). Hypothetical outcome of General AI.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Summary of AI Types',
            headers: ['Classification', 'Type', 'Memory / Scope', 'Status & Examples'],
            rows: [
              ['Functionality', 'Reactive Machines', 'No memory; current state only', 'Exists — IBM Deep Blue, AlphaGo'],
              ['Functionality', 'Limited Memory', 'Short-term memory of recent data', 'Exists — Self-driving cars'],
              ['Functionality', 'Theory of Mind', 'Understands emotions & beliefs', 'Not yet developed'],
              ['Functionality', 'Self-Awareness', 'Consciousness & sentiments', 'Hypothetical future concept'],
              ['Capabilities', 'Weak / Narrow AI (ANI)', 'Single dedicated task', 'Current AI — Siri, IBM Watson'],
              ['Capabilities', 'General AI (AGI)', 'Any human intellectual task', 'Not yet developed'],
              ['Capabilities', 'Super AI (ASI)', 'Surpasses human intelligence', 'Hypothetical concept'],
            ],
          },
        ],
        keyTakeaways: [
          'IBM Deep Blue and AlphaGo are textbook examples of Reactive Machines.',
          'Self-driving cars are Limited Memory (by functionality) and Narrow AI (by capability).',
          'All real-world AI today—including Siri and IBM Watson—is Weak / Narrow AI.',
        ],
      },
      {
        id: 'areas-and-applications',
        title: '1.6 Main Areas & Applications of AI',
        summary:
          'Core subfields of AI and real-world industry applications across healthcare, finance, transport, and manufacturing.',
        blocks: [
          {
            heading: 'Main Areas of AI',
            points: [
              'Knowledge Representation (including formal logic) & Expert Systems',
              'Search (especially heuristic search for puzzles and games) & Constraint Satisfaction',
              'Planning, Reasoning (including reasoning under uncertainty / probabilistic reasoning)',
              'Machine Learning & Natural Language Processing (NLP)',
              'Agent Architectures, Robotics, Perception & Computer Vision',
            ],
          },
          {
            heading: 'Diverse Real-World Applications',
            points: [
              'Healthcare & Medicine: Diagnosis assistance (X-rays, MRIs), drug discovery, personalized medicine, predicting patient outcomes, lymphatic system diagnosis.',
              'Finance & Banking: Algorithmic trading, fraud detection (unusual transaction patterns), credit risk assessment, personalized financial advisory chatbots.',
              'Transportation & Logistics: Self-driving cars, supply chain route optimization, warehouse automation, air traffic control, intelligent vehicle highway negotiation.',
              'Manufacturing & Robotics: Quality control via computer vision, predictive maintenance, assembly line robotics, billiards & juggling robots.',
              'Notable Systems & Growth: Caterpillar truck manual translation (20 languages), shuttle packing, military planning (Desert Storm), Mars rover, sky survey galaxy data analysis. AI investment jumped 3-fold to $40 Billion as of 2017.',
            ],
          },
        ],
        keyTakeaways: [
          'AI includes symbolic areas (logic, planning, expert systems) and sub-symbolic/perceptual areas (ML, vision, NLP).',
          'Global AI investment tripled to $40B by 2017, led by tech giants and startups.',
        ],
      },
      {
        id: 'expert-systems-vs-ml',
        title: '1.7 Expert Systems vs. Machine Learning',
        summary:
          'Comparing rule-based Expert Systems, traditional software, and modern data-driven Machine Learning + its 3 driving forces.',
        blocks: [
          {
            heading: 'Expert Systems (Symbolic / Rule-Based) vs. Machine Learning (Sub-Symbolic / Data-Driven)',
            points: [
              'Expert Systems: Emulate human expert decision-making using explicit IF-THEN rules and a Knowledge Base + Inference Engine. Knowledge is Declarative. Excellent for stable, well-defined domains, but brittle outside narrow scope, costly to maintain, and cannot learn from experience. Main bottleneck: Knowledge Elicitation.',
              'Machine Learning Systems: Derive knowledge (the model) automatically from large datasets by finding patterns and building implicit rules. Knowledge is Procedural. Adaptive, scales with data volume, and improves with more data exposure. Excels in fluid domains like computer vision and NLP.',
            ],
          },
          {
            heading: 'Three Driving Forces of Modern AI',
            points: [
              '1. Big Data Availability: Exabytes of images, text, and transactions daily provide fuel for deep learning models to generalize.',
              '2. Computational Power (GPUs): Graphics Processing Units provide parallel processing capacity to train large neural networks in reasonable timeframes.',
              '3. Advanced Algorithms: Innovations such as Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs), and Transformer models.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Expert Systems vs. Traditional Software Systems',
            headers: ['Aspect', 'Expert Systems (AI)', 'Other / Traditional Systems'],
            rows: [
              ['Primary Purpose', 'Advice, diagnosis, complex rule-based problem solving', 'Data processing, numerical calculations, predefined steps'],
              ['Knowledge Representation', 'Symbolic knowledge, heuristic rules, facts (Knowledge Base)', 'Data files, tables, relational databases'],
              ['How Decisions Are Made', 'Inference engine uses IF-THEN rules & chaining logic', 'Sequential execution of algorithms and code'],
              ['Handling Ambiguity', 'Handles uncertainty, fuzzy logic; provides explanations', 'Requires precise input & deterministic logic; struggles with ambiguity'],
              ['Development Challenge', 'Acquiring & encoding expert knowledge (Knowledge Elicitation)', 'Defining and coding step-by-step procedures'],
            ],
          },
        ],
        keyTakeaways: [
          'Expert Systems use Declarative knowledge (explicit IF-THEN rules) and suffer from brittleness and Knowledge Elicitation challenges.',
          'Machine Learning uses Procedural knowledge (implicit data patterns) and is adaptive.',
          'Modern AI explosion = Big Data + GPUs + Advanced Algorithms (CNNs, RNNs, Transformers).',
        ],
      },
    ],
  },
  {
    id: 2,
    numberLabel: 'Chapter 02',
    title: 'Intelligent Agents',
    shortTitle: 'Ch. 2: Intelligent Agents',
    subtitle:
      'Turing Test foundations, agent-environment interaction, PEAS framework, environment properties, rationality vs. bounded rationality, and all 8 agent types.',
    instructorNote: 'Chapter Two • Intelligent Agents (IA)',
    estimatedReadMinutes: 15,
    sections: [
      {
        id: 'turing-and-agent-basics',
        title: '2.1 Turing Test & What is an Intelligent Agent?',
        summary:
          'Operational definition of intelligence via the Imitation Game, core IA definition, percepts, effectors, and agent function.',
        blocks: [
          {
            heading: 'The Turing Test (Imitation Game)',
            points: [
              'Operational definition of intelligence proposed by Alan Turing (1950).',
              'To pass the Turing Test, a computer needs four core capabilities: (1) Natural Language Processing (NLP), (2) Knowledge Representation, (3) Automated Reasoning, and (4) Machine Learning.',
              'Class dialogue example: Interrogator "Lawrent" tests "ChatBot", which answers stiffly ("I am an Artificial Linguistic Entity") and fails the test.',
            ],
          },
          {
            heading: 'Definition & Core Properties of an Intelligent Agent (IA)',
            points: [
              'An Intelligent Agent is anything that can be viewed as perceiving its environment through sensors and acting upon that environment through its effectors (actuators) to maximize progress towards its goals.',
              'Percept: The set of sensory inputs at a given time. A percept sequence is the complete history of everything the agent has perceived.',
              'Action: Operations involving effectors/actuators. Goals are what the agent tries to achieve; a performance measure evaluates success.',
              'Four key properties of IAs: (1) Autonomous, (2) Interacts with other agents and the environment, (3) Reactive to the environment, (4) Goal-directed.',
              'Autonomy: The extent to which an agent makes decisions and takes actions on its own (using its own experience rather than only built-in knowledge).',
            ],
          },
          {
            heading: 'Agent Function & World Knowledge',
            points: [
              'Agent Function: Maps perception history to an action — written mathematically as f : P* → A.',
              'Ideal mapping specifies which actions an agent ought to take at any point in time (described via Look-Up-Table, Closed Form, etc.).',
              'Performance measure: Subjective criterion characterizing success (e.g., speed, power usage, accuracy, money).',
              'World Knowledge vs. Sensory Information: World knowledge can be pre-programmed or updated/inferred by sensors. Agents use knowledge of current state, previous states, and how actions change the world (e.g., Chess board state vs. opponent move).',
              'Examples of Sensors & Effectors: Human (sensors: eyes, ears, skin, taste; effectors: hands, fingers, legs, mouth) | Robot (sensors: camera, infrared; effectors: gripper, wheels, speaker) | Software agent / softbot (functions/APIs as sensors & actuators).',
            ],
          },
        ],
        keyTakeaways: [
          'Turing Test requires 4 capabilities: NLP, Knowledge Representation, Automated Reasoning, and Machine Learning.',
          'Percept = inputs at a given time; Agent function f : P* → A maps percept sequences to actions.',
          'IAs are autonomous, interactive, reactive, and goal-directed.',
        ],
      },
      {
        id: 'peas-and-applications',
        title: '2.2 Task Environment & PEAS Framework',
        summary:
          'Specifying agent design tasks using PEAS (Performance, Environment, Actuators, Sensors) across real-world examples.',
        blocks: [
          {
            heading: 'What is PEAS?',
            points: [
              'Before designing an agent, four elements must be specified — PEAS:',
              'P — Performance Measure: How success of agent behavior is evaluated.',
              'E — Environment: Where the agent operates.',
              'A — Actuators (Effectors): Mechanisms the agent uses to act on the environment.',
              'S — Sensors: Mechanisms the agent uses to perceive the environment.',
              'Automated Taxi Driver Example: P = safe, fast, legal, maximize profit | E = roads, other traffic, customers, pedestrians | A = brake, accelerator, signal, horn, steering wheel | S = camera, sonar, speedometer, GPS, odometer, engine sensors, keyboard.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Examples of Agents in Different Applications (Chapter 2 Table)',
            headers: ['Agent Type', 'Percepts', 'Actions', 'Goals', 'Environment'],
            rows: [
              [
                'Medical diagnosis system',
                "Symptoms, findings, patient's answers",
                'Questions, tests, treatments',
                'Healthy patients, minimize costs',
                'Patient, hospital',
              ],
              [
                'Satellite image analysis system',
                'Pixels of varying intensity, color',
                'Print a categorization of scene',
                'Correct categorization',
                'Images from orbiting satellite',
              ],
              [
                'Part-picking robot',
                'Pixels of varying intensity',
                'Pick up parts and sort into bins',
                'Place parts in correct bins',
                'Conveyor belts with parts',
              ],
              [
                'Refinery controller',
                'Temperature, pressure readings',
                'Open/close valves; adjust temperature',
                'Maximize purity, yield, safety',
                'Refinery',
              ],
              [
                'Interactive English tutor',
                'Typed words',
                'Print exercises, suggestions, corrections',
                "Maximize student's score on test",
                'Set of students',
              ],
            ],
          },
        ],
        keyTakeaways: [
          'PEAS stands for Performance, Environment, Actuators, Sensors.',
          'Know the PEAS components for the Automated Taxi Driver and the 5 application table examples.',
        ],
      },
      {
        id: 'environment-properties',
        title: '2.3 Properties of Task Environments',
        summary:
          'The six dimensions that characterize any task environment and dictate how complex an agent must be.',
        blocks: [
          {
            heading: 'Six Environment Dimensions',
            points: [
              '1. Accessibility (Fully vs. Partially Observable): Fully accessible if sensors give everything needed to choose actions (e.g., Chess). Partially accessible if parts are hidden and agent must guess (e.g., Poker, Taxi driver, Medical diagnosis, Image analysis).',
              '2. Determinism (Deterministic vs. Non-Deterministic / Stochastic): Deterministic if next world state depends ONLY on current state and agent action (e.g., Chess, Image analysis). Non-deterministic/stochastic if aspects are beyond agent control (e.g., Card games, Medical diagnosis, Taxi driver—someone moves a chair).',
              '3. Episodic vs. Non-Episodic (Sequential): In Episodic environments, experience is split into independent episodes where current action does NOT affect future episodes—no need to plan ahead (e.g., Image analysis). In Sequential environments, current actions affect future actions/states so agent must plan ahead (e.g., Taxi driver, Puzzle, Poker, Medical diagnosis).',
              '4. Static vs. Dynamic: Static does NOT change while the agent deliberates (e.g., Puzzle). Dynamic changes while deliberating, so the agent must re-consult the world, anticipate change, or decide very fast (e.g., Taxi driver, Medical, Image analysis).',
              '5. Discrete vs. Continuous: Discrete has a finite number of distinct states/percepts/actions (e.g., Chess); Continuous varies smoothly over time/space (e.g., Taxi driving).',
              '6. Single-Agent vs. Multi-Agent: Operating alone vs. sharing the environment with other agents (cooperative or competitive).',
            ],
          },
        ],
        tables: [
          {
            caption: 'Environment Properties Quick Reference (From Lecture Examples)',
            headers: ['Environment', 'Accessible?', 'Deterministic?', 'Episodic?', 'Static?'],
            rows: [
              ['Chess', 'Fully Accessible', 'Deterministic', 'Sequential (Non-episodic)', 'Static / Semidynamic'],
              ['Poker / Card Game', 'Partially Accessible', 'Non-Deterministic', 'Sequential', 'Dynamic / Semidynamic'],
              ['Taxi Driver', 'Partially Accessible', 'Non-Deterministic', 'Sequential', 'Dynamic'],
              ['Medical Diagnosis', 'Partially Accessible', 'Non-Deterministic', 'Sequential', 'Dynamic'],
              ['Image Analysis', 'Partially Accessible', 'Deterministic', 'Episodic', 'Dynamic (per lecture notes)'],
              ['Puzzle', 'Fully Accessible', 'Deterministic', 'Sequential', 'Static'],
            ],
          },
        ],
        keyTakeaways: [
          'Episodic = independent episodes, no lookahead needed (e.g., image analysis).',
          'Static = world freezes while agent thinks (e.g., puzzle); Dynamic = world keeps changing (e.g., taxi).',
          'Fully accessible + deterministic + episodic + static + discrete + single-agent = simplest environment.',
        ],
      },
      {
        id: 'rationality-and-structure',
        title: '2.4 Rationality, Bounded Rationality & Agent Structure',
        summary:
          'What makes an agent rational, why rationality is NOT omniscience, Simon’s Bounded Rationality, and Agent = Architecture + Program.',
        blocks: [
          {
            heading: 'Rationality vs. Perfect Rationality vs. Omniscience',
            points: [
              'A rational agent always does the right thing—the action that maximizes the expected value of its performance measure given the percept sequence to date.',
              'Perfect Rationality assumes the agent knows everything and always maximizes utility (humans do NOT satisfy perfect rationality).',
              'Rationality ≠ Omniscience: A rational agent is NOT all-knowing; it does not know actual outcomes in advance and may miss hidden environment details. It chooses the best action based on percept sequence, background knowledge, feasible actions, and expected outcomes.',
            ],
          },
          {
            heading: 'Bounded Rationality (Herbert Simon, 1957)',
            points: [
              'Proposed by Herbert Simon in 1957: an agent behaves in a manner that is nearly optimal with respect to its goals, given its resource constraints (time, memory, compute).',
              'Agents are expected to act optimally to the best of their abilities and within their resource limits.',
            ],
          },
          {
            heading: 'Structure of Intelligent Agents',
            points: [
              'Core equation: Agent = Architecture + Program.',
              'Architecture: The computing device that executes the agent program (e.g., general-purpose computer, specialized robotic hardware).',
              'Agent Program: The implementation of the agent function f : P* → A (perception-to-action mapping).',
              'Ideal Rational Agent: For every possible percept sequence, selects the action expected to maximize its performance measure given percept evidence and built-in knowledge.',
              'Physical Agents (robots with hardware effectors) vs. Software Agents (softbots operating in digital/software environments).',
            ],
          },
        ],
        keyTakeaways: [
          'Agent = Architecture + Program.',
          'Rationality maximizes EXPECTED performance given percepts—it is NOT omniscience.',
          'Bounded Rationality (Simon, 1957) = acting nearly optimally within resource constraints.',
        ],
      },
      {
        id: 'agent-types',
        title: '2.5 Eight Types of Intelligent Agents',
        summary:
          'Detailed breakdown of all 8 agent architectures covered in Chapter 2: from Table-Driven and Simple Reflex up to Multi-Agent and Hierarchical.',
        blocks: [
          {
            heading: '1. Table-Driven Agent',
            points: [
              'Uses a pre-specified lookup table indexed by the entire percept sequence.',
              'Problems: (1) Huge number of possible percepts (e.g., taxi camera) makes table astronomically large, (2) Takes too long to build, (3) Not adaptive—requires updating the entire table if the environment changes.',
            ],
          },
          {
            heading: '2. Simple Reflex Agent',
            points: [
              'Acts solely on the CURRENT percept using predefined condition–action rules (IF condition THEN action), storing NO history.',
              'Key characteristics: Reactive, limited scope, quick response, no learning.',
              'Pros/Cons: Fast and easy to implement in fully observable, stable environments; fails in dynamic or partially observable environments because it lacks memory.',
              'Example: Fixed-timing traffic light controllers, basic home automation switches.',
            ],
          },
          {
            heading: '3. Reflex Agent with Internal State (Model-Based)',
            points: [
              'Enhances simple reflex agents by maintaining an internal state (model of the world) tracking unobservable aspects.',
              'Key characteristics: Internal state, adaptive (updates model with new info), better decision-making, increased complexity (more memory/CPU).',
              'When to use: Dynamic and partially observable environments (autonomous driving, robotics, surveillance). Example: Robot vacuum cleaner mapping rooms and tracking cleaned areas.',
            ],
          },
          {
            heading: '4. Agent with Explicit Goals (Goal-Based)',
            points: [
              'Selects actions by considering future states relative to explicit goals—uses search and planning rather than pure reaction.',
              'Key characteristics: Goal-oriented, planning & search, flexible (can re-plan when conditions change), future-oriented.',
              'Example: Logistics routing agents finding optimal delivery paths; game character pathfinding.',
            ],
          },
          {
            heading: '5. Utility-Based Agent',
            points: [
              'Extends goal-based reasoning by measuring HOW valuable or desirable an outcome is using a utility function.',
              'Key characteristics: Multi-criteria decision making (cost, benefit, risk, time), handles trade-offs between competing goals, customizable/subjective, computationally intensive.',
              'Example: Financial portfolio management evaluating risk, return, and diversification.',
            ],
          },
          {
            heading: '6. Learning Agents',
            points: [
              'Improves performance over time from experience by updating internal models, strategies, or policies (via supervised, unsupervised, or reinforcement learning).',
              'Contains a Performance Element (for acting) and a Learning Element (for improving future actions).',
              'Key characteristics: Adaptive learning, balances Exploration vs. Exploitation, flexible, generalization across similar situations.',
              'Example: Customer service chatbots, fraud detection, recommendation systems, personalized healthcare.',
            ],
          },
          {
            heading: '7. Multi-Agent Systems (MAS)',
            points: [
              'Operates in shared environments with other agents—decentralized (no central control), requiring communication, negotiation, or coordination.',
              'Three types: Cooperative MAS (shared goals), Competitive MAS (conflicting individual goals), Mixed MAS (cooperate in some scenarios, compete in others).',
              'Example: Warehouse robot combining model-based navigation, goal-based task sequencing, utility-based prioritization, and learning for route optimization.',
            ],
          },
          {
            heading: '8. Hierarchical Agents',
            points: [
              'Organizes behavior into multiple abstraction layers: Strategic (top), Tactical (middle), and Operational (bottom).',
              'Higher levels set abstract decisions broken into specific subgoals for lower levels; improves scalability and skill reuse.',
              'Example: Drone delivery system (top level = fleet management; lower level = individual navigation).',
            ],
          },
        ],
        codeSnippet: {
          title: 'Table-Driven Agent Pseudocode',
          code: `function TABLE-DRIVEN-AGENT(percept) returns an action
  static: percepts, a sequence, initially empty
          table, a table of actions, indexed by percept sequences, initially fully specified

  append percept to the end of percepts
  action <- LOOKUP(percepts, table)
  return action`,
        },
        tables: [
          {
            caption: 'Comparison of the 8 Agent Types',
            headers: ['Agent Type', 'Uses History / Model?', 'Core Mechanism', 'Key Limitation / Strength'],
            rows: [
              ['1. Table-Driven', 'Full percept sequence', 'Static lookup table', 'Table size explodes; not adaptive'],
              ['2. Simple Reflex', 'No (current percept only)', 'Condition–action rules', 'Very fast; fails in partial observability'],
              ['3. Model-Based Reflex', 'Yes (internal world model)', 'State update + rules', 'Handles partial observability; higher memory'],
              ['4. Goal-Based', 'Yes + future states', 'Search & planning', 'Flexible re-planning; needs clear goals'],
              ['5. Utility-Based', 'Yes + preference scores', 'Utility function', 'Balances trade-offs; hard to design utility'],
              ['6. Learning Agent', 'Yes + feedback loop', 'Performance + Learning elements', 'Adapts & improves; exploration vs exploitation'],
              ['7. Multi-Agent (MAS)', 'Shared/decentralized', 'Cooperation / Competition', 'Scalable; emergent behavior is complex'],
              ['8. Hierarchical', 'Layered abstraction', 'Strategic / Tactical / Operational', 'Breaks big tasks down; needs clean interfaces'],
            ],
          },
        ],
        keyTakeaways: [
          'Simple reflex agents ignore history and fail in partially observable environments.',
          'Goal-based asks "Will this reach my goal?"; Utility-based asks "How happy/valuable is this outcome?"',
          'Learning agents balance exploration vs. exploitation using performance + learning elements.',
          'MAS types: Cooperative, Competitive, Mixed; Hierarchical layers: Strategic, Tactical, Operational.',
        ],
      },
    ],
  },
];
