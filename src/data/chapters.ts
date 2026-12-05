import { ChapterId } from './questions';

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
  id: ChapterId;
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
  {
    id: 3,
    numberLabel: 'Chapter 03',
    title: 'Solving Problems by Searching',
    shortTitle: 'Ch. 3: Search',
    subtitle:
      'Problem & goal formulation, problem types, state-space puzzles, uninformed & informed search (BFS, DFS, UCS, IDS, Greedy, A*, IDA*, SMA*), local search, GAs, and Minimax with α-β pruning.',
    instructorNote: 'Chapter Three • Solving Problems by Searching',
    estimatedReadMinutes: 22,
    sections: [
      {
        id: 'problem-solving-agents-formulation',
        title: '3.1 Problem-Solving Agents & Formulation',
        summary:
          'Which agents use search, how problems and goals are formulated, the Formulate–Search–Execute cycle, and well-defined vs. ill-defined problems.',
        blocks: [
          {
            heading: 'Agents That Solve Problems by Searching',
            points: [
              'Search is NOT used by simple reflex or model-based reflex agents because those lack an explicit target.',
              'Problem-solving agents can be Goal-based, Utility-based, or Learning agents.',
              'The agent knows that achieving a goal requires sequential changes to the environment state directed toward that goal.',
            ],
          },
          {
            heading: 'Problem Formulation vs. Goal Formulation',
            points: [
              'Goal Formulation: Understanding the agent’s objective based on the state description of the final environment (e.g., Vacuum world goal: [Clean, Clean, Agent at any block]).',
              'Problem Formulation: Involves (1) abstracting the real environment configuration into state information using a preferred data structure, (2) describing the initial state (e.g., [Dirty, Dirty, A]), (3) deciding the set of all possible actions (e.g., Suck, MoveRight, MoveLeft), (4) determining valid actions at a specific state, and (5) specifying the cost of each action.',
              'Solution: A sequence of world states whose final state satisfies the goal, OR an action sequence whose final action leads to the goal state.',
              'Formulate–Search–Execute Algorithm: First formulate goal & problem, search for an action sequence (offline simulation), then execute actions one by one.',
            ],
          },
          {
            heading: 'Well-Defined Problems (4 Components) vs. Ill-Defined Problems',
            points: [
              'A well-defined problem knows in advance: (1) Initial state (e.g., "at Awasa"), (2) Successor function S(x) = set of <action, next-state> pairs (e.g., S(Awasa) = {<Awasa→Addis Ababa, Addis Ababa>, <Awasa→Nazarez, Nazarez>}), (3) Goal test — either explicit (x = "at Gondar") or implicit (CheckGoal(x)), and (4) Constraints & additive Path Cost where step cost c(x, a, y) ≥ 0 and invalid actions (that do not change state) are avoided.',
              'Ill-defined problems cannot have their goals or rules precisely formulated in advance (e.g., cooking dinner, writing a term paper). This course focuses on well-defined problems.',
              'Selecting a State Space: Real-world problems are absurdly complex, so states, actions, and solutions must be abstracted (e.g., "Awasa → Addis Ababa" abstracts away detours, speed, and rest stops).',
            ],
          },
        ],
        codeSnippet: {
          title: 'Simple Problem-Solving Agent (Formulate–Search–Execute)',
          code: `function SIMPLE-PROBLEM-SOLVING-AGENT(percept) returns an action
  static: seq, an action sequence, initially empty
          state, some description of the current world state
          goal, a goal, initially null
          problem, a problem formulation

  state <- UPDATE-STATE(state, percept)
  if seq is empty then do
    goal    <- FORMULATE-GOAL(state)
    problem <- FORMULATE-PROBLEM(state, goal)
    seq     <- SEARCH(problem, goal)
  action <- FIRST(seq)
  seq    <- REST(seq)
  return action`,
        },
        keyTakeaways: [
          'Search agents are Goal-based, Utility-based, or Learning agents—never simple reflex.',
          'Well-defined problem = Initial state + Successor function S(x) + Goal test + Path cost/constraints (step cost c(x,a,y) ≥ 0).',
          'Cycle: Formulate Goal → Formulate Problem → Search → Execute.',
        ],
      },
      {
        id: 'problem-types-and-examples',
        title: '3.2 Problem Types & Classic Search Benchmarks',
        summary:
          'Single-state, sensorless, contingency, and exploration problems in the Vacuum World, plus the Ethiopia Road Map and classic AI puzzles.',
        blocks: [
          {
            heading: 'Four Types of Problems (Based on Environment)',
            points: [
              '1. Single-State Problem: Deterministic and fully observable. Agent knows exact initial state and exact effect of each action; solution is a fixed action sequence. Example: Vacuum starts in #5 → Solution: [Right, Suck].',
              '2. Sensorless (Conformant / Multi-State) Problem: Non-observable. Agent has no sensors and may not know its current state (belief state = {1,2,3,4,5,6,7,8}), yet can still find a guaranteed action sequence: [Right, Suck, Left, Suck].',
              '3. Contingency Problem: Nondeterministic and/or partially observable. Action effects are uncertain (e.g., Suck might dirty a clean carpet) and percepts provide runtime information. Solution is a branching tree/plan: [Right, if dirt then Suck] (e.g., percept [L, Clean] means #5 or #7).',
              '4. Exploration Problem: Partially observable with an unknown state space (no map). Agent must explore to discover states and reach the goal (e.g., finding an unknown city without a map).',
            ],
          },
          {
            heading: 'Classic Search Problems from Lecture',
            points: [
              'Vacuum World (8 states): States = dirt in A/B + robot in L/R (8 configurations); Actions = Left, Right, Suck; Goal = no dirt in either square; Path cost = 1 per action.',
              '8-Puzzle: States = tile positions (3×3 grid); Actions = move blank Left, Right, Up, Down; Goal test = matches target configuration; Path cost = 1 per move. Optimal solution of the n-puzzle family is NP-hard.',
              'Robotic Assembly: States = real-valued joint angles and part coordinates; Actions = continuous joint motions; Goal = complete assembly; Path cost = execution time.',
              '3 Cats & 3 Mice (and 3 Cannibals & 3 Missionaries): State = [#cats_L, #mice_L, boat_loc, #cats_R, #mice_R], Initial = [3,3,Left,0,0], Goal = [0,0,Right,3,3]. Boat holds 1 or 2; constraint: cats cannot outnumber mice (or missionaries cannot outnumber cannibals) on either bank. Optimal crossing takes 11 boat trips: Move-2c-lr, Move-1c-rl, Move-2c-lr, Move-1c-rl, Move-2m-lr, Move-1m1c-rl, Move-2m-lr, Move-1c-rl, Move-2c-lr, Move-1c-rl, Move-2c-lr.',
              'Water Jug Problem (5L & 3L jugs): State = [amount_in_5L, amount_in_3L] (or [3L, 5L] as written in slide trace: [0,0] → F3 → [3,0] → P3→5 → [0,3] → F3 → [3,3] → P_part3→5 → [1,5] to reach goal [1, ANY] or [ANY, 1] in 4 actions).',
              'Colored Block World (Red & Green boxes): Two containers, each holding one box width-wise (can stack). State = [Left_Bottom, Left_Top, Robot_Loc, Right_Bottom, Right_Top]. Actions: Flip (inverts stacked boxes), Hold, Drop, Move Left, Move Right.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Ethiopia Road Map — Road Distances (Step Costs in km) & Straight-Line Distance hSLD to Gondar',
            headers: ['City', 'hSLD to Gondar (km)', 'Direct Road Connections (Distance in km)'],
            rows: [
              ['Gondar (Goal)', '0', 'Bahr Dar (110), Lalibela (180), Mekele (200), Dessie (250)'],
              ['Bahr Dar', '90', 'Gondar (110), Debre Markos (170)'],
              ['Aksum', '100', 'Mekele (100)'],
              ['Lalibela', '110', 'Mekele (80), Dessie (150), Gondar (180)'],
              ['Mekele', '150', 'Aksum (100), Lalibela (80), Gondar (200)'],
              ['Debre Markos', '170', 'Bahr Dar (170), Addis Ababa (230)'],
              ['Dessie', '210', 'Lalibela (150), Gondar (250), Addis Ababa (330)'],
              ['Jima', '300', 'Addis Ababa (330)'],
              ['Addis Ababa', '321', 'Nazarez (100), Debre Markos (230), Awasa (320), Dessie (330), Jima (330), Nekemt (370), Dire Dawa (400), Gambela (430)'],
              ['Nazarez', '340', 'Addis Ababa (100), Awasa (230)'],
              ['Dire Dawa', '350', 'Addis Ababa (400)'],
              ['Gambela', '410', 'Addis Ababa (430)'],
              ['Nekemt', '420', 'Addis Ababa (370)'],
              ['Awasa (Start)', '500', 'Nazarez (230), Addis Ababa (320)'],
            ],
          },
        ],
        keyTakeaways: [
          'Single-state = deterministic + fully observable; Sensorless = non-observable; Contingency = nondeterministic/partial; Exploration = unknown state space.',
          'Water Jug (5L, 3L) reaches 1 liter in 4 actions: F3 → P3→5 → F3 → P_part3→5.',
          '3 Missionaries & 3 Cannibals (or 3 Cats & 3 Mice) requires 11 boat crossings while preserving safety constraints.',
        ],
      },
      {
        id: 'uninformed-search',
        title: '3.3 Tree Search & Uninformed (Blind) Search Strategies',
        summary:
          'States vs. search tree nodes, general tree/graph search, evaluation criteria (b, d, m), and all 6 uninformed strategies (BFS, UCS, DFS, DLS, IDS, Bidirectional).',
        blocks: [
          {
            heading: 'States vs. Nodes & Tree vs. Graph Search',
            points: [
              'State: Representation of a physical world configuration.',
              'Node: A search-tree data structure containing 5 components: (1) State, (2) Parent node, (3) Action applied, (4) Depth, and (5) Path/evaluation cost(s) such as g(n), h(n), f(n).',
              'Tree Search uses Successor-Fn and Expand to explore paths via a Fringe (open list). Failure to detect repeated states can turn a linear problem into an exponential one!',
              'Graph Search adds a Closed list (explored set) so states already expanded are not re-expanded.',
              'Complexity Parameters: b = maximum branching factor; d = depth of the least-cost (shallowest) solution; m = maximum depth of the state space (may be ∞).',
              'Four Evaluation Dimensions: Completeness (always finds a solution if one exists?), Time complexity (nodes generated), Space complexity (max nodes in memory), Optimality (always finds least-cost solution?).',
            ],
          },
          {
            heading: 'Uninformed (Blind) Search Strategies',
            points: [
              'Uninformed search uses ONLY information in the problem definition—no heuristic estimate of distance or cost to the goal.',
              '1. Breadth-First Search (BFS): Expands shallowest unexpanded node using a FIFO queue (new successors appended to end). Complete if b is finite; Time = 1 + b + b² + ... + b^d = O(b^(d+1)); Space = O(b^d) / O(b^(d+1)) (keeps all frontier nodes in memory—space is the main bottleneck); Optimal if step cost is constant.',
              '2. Uniform-Cost Search (UCS): Expands node with lowest path cost g(n) (fringe ordered by path cost). Equivalent to BFS when all step costs are equal. Complete and Optimal if step costs ≥ ε > 0 (g(successor(n)) ≥ g(n)). Worst-case Time & Space = O(b^⌈C*/ε⌉) where C* is optimal cost and ε is min step cost. Slide example S→G: S→A(1), S→B(5), S→C(15), A→G(10), B→G(5), C→G(5); UCS expands S, A(1), B(5), then G via B with cost 10 (beating S→A→G = 11).',
              '3. Depth-First Search (DFS): Expands deepest unexpanded node using a LIFO stack (new successors placed at front). Incomplete in infinite-depth spaces or spaces with loops (complete only in finite spaces with cycle checking); Time = O(b^m); Space = O(bm) linear!; Not optimal.',
              '4. Depth-Limited Search (DLS): DFS with depth cutoff limit l (nodes at depth l have no successors). Returns solution, "cutoff" (if l < m and limit reached), or "failure". Incomplete if all solutions are deeper than l; Time = O(b^l); Space = O(bl); Not optimal.',
              '5. Iterative Deepening Search (IDS): Repeatedly runs DLS with increasing limits l = 0, 1, 2, 3, ... Combines BFS completeness/optimality with DFS linear memory! Complete; Optimal (if step cost = 1); Space = O(bd); Time = (d+1)b⁰ + d·b¹ + (d-1)b² + ... + b^d = O(b^d).',
              '6. Bidirectional Search: Searches simultaneously forward from initial state and backward from goal state, stopping when the two frontiers intersect in the middle. Efficient when there are only one or two goal states.',
            ],
          },
        ],
        codeSnippet: {
          title: 'General Tree Search vs. Graph Search & IDS Prototype',
          code: `function TREE-SEARCH(problem, fringe) returns a solution, or failure
  fringe <- INSERT(MAKE-NODE(INITIAL-STATE[problem]), fringe)
  loop do
    if fringe is empty then return failure
    node <- REMOVE-FRONT(fringe)
    if GOAL-TEST[problem](STATE[node]) then return SOLUTION(node)
    fringe <- INSERT-ALL(EXPAND(node, problem), fringe)

function GRAPH-SEARCH(problem, fringe) returns a solution, or failure
  closed <- an empty set
  fringe <- INSERT(MAKE-NODE(INITIAL-STATE[problem]), fringe)
  loop do
    if fringe is empty then return failure
    node <- REMOVE-FRONT(fringe)
    if GOAL-TEST[problem](STATE[node]) then return SOLUTION(node)
    if STATE[node] is not in closed then
      add STATE[node] to closed
      fringe <- INSERT-ALL(EXPAND(node, problem), fringe)

function ITERATIVE-DEEPENING-SEARCH(problem) returns a solution, or failure
  for depth <- 0 to infinity do
    result <- DEPTH-LIMITED-SEARCH(problem, depth)
    if result != cutoff then return result`,
        },
        tables: [
          {
            caption: 'Summary Comparison of Uninformed Search Algorithms (From Slide 65)',
            headers: ['Criterion', 'Breadth-First (BFS)', 'Uniform-Cost (UCS)', 'Depth-First (DFS)', 'Depth-Limited (DLS)', 'Iterative Deepening (IDS)'],
            rows: [
              ['Data Structure (Fringe)', 'FIFO Queue', 'Priority Queue (by g(n))', 'LIFO Stack', 'LIFO / Recursive (limit l)', 'Repeated DLS (l = 0, 1, ...)'],
              ['Complete?', 'Yes (if b finite)', 'Yes (step cost ≥ ε > 0)', 'No (infinite/loops)', 'No (if solution depth > l)', 'Yes (if b finite)'],
              ['Time Complexity', 'O(b^(d+1))', 'O(b^⌈C*/ε⌉)', 'O(b^m)', 'O(b^l)', 'O(b^d)'],
              ['Space Complexity', 'O(b^d) / O(b^(d+1))', 'O(b^⌈C*/ε⌉)', 'O(bm)', 'O(bl)', 'O(bd)'],
              ['Optimal?', 'Yes (constant step cost)', 'Yes', 'No', 'No', 'Yes (if step cost = 1)'],
            ],
          },
        ],
        keyTakeaways: [
          'BFS uses FIFO and O(b^d) memory (memory is its biggest drawback); DFS uses LIFO and only O(bm) linear memory.',
          'IDS gives the best of both worlds: Complete & Optimal like BFS, with O(bd) linear space like DFS.',
          'UCS expands lowest g(n) and is optimal whenever step costs ≥ ε > 0.',
        ],
      },
      {
        id: 'informed-heuristic-search',
        title: '3.4 Informed (Heuristic) Search: Greedy, A*, IDA* & SMA*',
        summary:
          'Evaluation function f(n), Greedy Best-First vs. A* worked traces, admissibility & dominance, 8-puzzle heuristics, and memory-bounded IDA* and SMA*.',
        blocks: [
          {
            heading: 'Best-First & Greedy Best-First Search',
            points: [
              'Informed search uses heuristic information h(n) estimating the cost from node n to a goal.',
              'Best-First Search orders the fringe by an evaluation function f(n) (expanding the most desirable / lowest-f node first).',
              'Greedy Best-First Search sets f(n) = h(n), expanding whichever node appears closest to the goal.',
              'Properties of Greedy Best-First: Complete only if repetition is controlled (otherwise loops); Time = O(b^m); Space = O(b^m); NOT optimal.',
              'Ethiopia Map (Awasa → Gondar) with Greedy: Awasa (h=500) → Addis Ababa (h=321, beats Nazarez 340) → Debre Markos (h=170, beats Dessie 210) → Bahr Dar (h=90) → Gondar (h=0), cost = 830 km.',
              'Example Two Tree (Greedy trace): Root R(h=100) → Open [A(60), C(70), B(80)] → expands A → Open [E(40), D(65), C(70), B(80)] → expands E(leaf) → expands D → Open [I(20), C(70), B(80)] → expands I(leaf) → expands C → Open [G2(0), H(10), B(80)] → expands G2! Path: R → C → G2 (cost 115).',
            ],
          },
          {
            heading: 'A* Search, Admissibility, Dominance & Proof of Optimality',
            points: [
              'A* Evaluation Function: f(n) = g(n) + h(n), where g(n) = actual path cost from start to n, h(n) = estimated cost from n to goal, and f(n) = estimated total cost through n.',
              'Admissible Heuristic: h(n) ≤ h*(n) for every node n, where h*(n) is the true minimum cost from n to goal (optimistic—never overestimates, e.g., straight-line distance hSLD). Theorem: If h(n) is admissible, A* TREE-SEARCH is optimal.',
              'Optimality Proof Sketch: Suppose suboptimal goal G2 (g(G2) > f*) is in the fringe and n is on an optimal path to G. Since h is admissible, f(n) = g(n) + h(n) ≤ g(n) + h*(n) = f* < g(G2) = f(G2) (since h(G2)=0). Thus f(n) < f(G2), so A* always expands n before G2.',
              '8-Puzzle Heuristics (pic_22 Start vs Goal): h1(n) = number of misplaced tiles → h1(S) = 8. h2(n) = Manhattan (city-block) distance = sum of horizontal + vertical tile distances → h2(S) = 3+1+2+2+2+3+3+2 = 18.',
              'Dominance: If h2(n) ≥ h1(n) for all n and both are admissible, h2 dominates h1 and is strictly better (expands fewer or equal nodes). Here h2 (18) dominates h1 (8).',
              'Properties of A*: Complete (unless infinitely many nodes with f ≤ f(G)); Optimal (with admissible h); Best-case Time = O(d) when h = h*; Worst-case Time = O(b^⌈C*/ε⌉); Space = O(b^m) exponential (keeps all nodes in memory).',
            ],
          },
          {
            heading: 'Memory-Bounded Heuristic Search: IDA* & SMA*',
            points: [
              'Iterative Deepening A* (IDA*): Applies iterative deepening using an f-cost threshold (initialized to f(root)) instead of depth limit. Each iteration cuts off nodes with f(node) > f-limit and sets the next threshold to the minimum f-value that exceeded the previous limit. Complete & optimal like A* with linear space, but if each new f-contour adds only 1 node and A* expands N nodes, IDA* expands 1 + 2 + ... + N = O(N²) nodes.',
              'Simplified Memory-Bounded A* (SMA*): Uses all available memory. Expands the deepest least f-cost node; if memory is full, deletes the shallowest highest f-cost node and backs up its f-value to its parent so the best forgotten path is remembered. Optimal if enough memory exists to store the shallowest optimal solution path.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Example Two Tree (Slide 72 & 75) — Greedy vs. A* Comparison',
            headers: ['Algorithm', 'Evaluation Function', 'Node Expansion Order (Closed List)', 'Goal Found & Cost'],
            rows: [
              ['Greedy Best-First', 'f(n) = h(n)', 'R, A, E, D, I, C, G2', 'G2 via R → C → G2 (cost = 115)'],
              ['A* Search', 'f(n) = g(n) + h(n)', 'R(100), E(85) after A(95), B(120), G1(102)', 'G1 via R → B → G1 (cost = 102; note F had f=103)'],
            ],
          },
        ],
        keyTakeaways: [
          'Greedy uses f(n) = h(n) (fast, not optimal); A* uses f(n) = g(n) + h(n) (optimal if h is admissible: h(n) ≤ h*(n)).',
          'For the slide 8-puzzle: misplaced tiles h1(S) = 8, Manhattan distance h2(S) = 18; h2 dominates h1.',
          'A* space is exponential O(b^m); IDA* (f-contour) and SMA* (bounded memory queue) solve A*’s memory bottleneck.',
        ],
      },
      {
        id: 'local-search-and-ga',
        title: '3.5 Local Search & Genetic Algorithms',
        summary:
          'Iterative improvement when the path is irrelevant: Hill-Climbing, Simulated Annealing, Local Beam Search, and Genetic Algorithms (Selection, Crossover, Mutation).',
        blocks: [
          {
            heading: 'Iterative Improvement (Local Search)',
            points: [
              'Used in optimization problems where the path to the goal is irrelevant and the goal state itself is the solution (e.g., n-queens: place n queens on an n×n board with no two attacking by row, column, or diagonal).',
              'Maintains only a single "current" state and moves to neighboring states—minimal memory.',
              'Hill-Climbing (Gradient Descent if minimizing cost): Continually moves in the direction of increasing value until no neighbor is better ("climbing Everest in thick fog with amnesia").',
              'Three Hill-Climbing Pitfalls: (1) Local Maxima (peaks lower than the global maximum), (2) Plateaux / "flat" local maxima & shoulders (evaluation is flat, causing random walk), and (3) Ridges (sloped sequence of local maxima causing oscillation from side to side).',
              '8-Queens Hill-Climbing Example: h = number of attacking pairs of queens (slide shows h = 17 initially dropping to a local minimum with h = 1). Improvement: Random-Restart Hill-Climbing (run N random restarts and save the best state).',
            ],
          },
          {
            heading: 'Simulated Annealing & Local Beam Search',
            points: [
              'Simulated Annealing: Escapes local maxima by allowing some "bad" (downhill) moves with probability e^(ΔE / T), where ΔE = Value(next) − Value(current) < 0 and T is a temperature schedule that gradually decreases to 0.',
              'Property: If T decreases slowly enough, simulated annealing finds a global optimum with probability approaching 1. Widely used in VLSI layout and airline scheduling.',
              'Local Beam Search: Keeps track of k states (not just one), starting with k random states. At each step, generates all successors of all k states; if any is a goal, stops, otherwise selects the k best successors and repeats.',
            ],
          },
          {
            heading: 'Genetic Algorithms (GAs)',
            points: [
              'Invented by John Holland in the early 1970s based on Charles Darwin’s "survival of the fittest" and natural genetics.',
              'Terminology: Population = collection of n candidate solutions; Chromosome = string/vector representing one individual (often binary {0,1}); Gene = individual variable/position; Fitness Score = objective quality of the chromosome.',
              'Three Core Operators: (1) Selection — prefers higher-fitness individuals for reproduction (e.g., 8-queens fitness = non-attacking pairs, max = 8×7/2 = 28; probabilities 24/(24+23+20+11) = 31%, 23/78 = 29%, 20/78 = 26%, 11/78 = 14%), (2) Crossover — exchanges segments of two selected parent bit-strings at a random crossover site (e.g., S1=000000, S2=111111 with site 2 → S1′=110000, S2′=001111), and (3) Mutation — flips bits with low probability to maintain diversity and prevent premature convergence.',
              'Mutation + Selection without crossover acts like a parallel, noise-tolerant hill-climber; Crossover is the primary distinguishing factor of GAs.',
            ],
          },
        ],
        codeSnippet: {
          title: 'Hill-Climbing & Simulated Annealing Pseudocode',
          code: `function HILL-CLIMBING(problem) returns a state that is a local maximum
  current <- MAKE-NODE(INITIAL-STATE[problem])
  loop do
    neighbor <- a highest-valued successor of current
    if VALUE[neighbor] <= VALUE[current] then return STATE[current]
    current <- neighbor

function SIMULATED-ANNEALING(problem, schedule) returns a solution state
  current <- MAKE-NODE(INITIAL-STATE[problem])
  for t <- 1 to infinity do
    T <- schedule[t]
    if T = 0 then return current
    next <- a randomly selected successor of current
    deltaE <- VALUE[next] - VALUE[current]
    if deltaE > 0 then current <- next
    else current <- next only with probability exp(deltaE / T)`,
        },
        keyTakeaways: [
          'Hill-climbing gets stuck in Local Maxima, Plateaux, and Ridges; solved by Random-Restart or Simulated Annealing.',
          'Simulated Annealing accepts worse moves with probability exp(ΔE / T) and converges as T cools slowly.',
          'GA operators: Selection (fitness-based), Crossover (recombination), Mutation (diversity). 8-queens max fitness = 28.',
        ],
      },
      {
        id: 'game-playing-minimax-alpha-beta',
        title: '3.6 Game Playing (Adversarial Search): Minimax & α-β Pruning',
        summary:
          'Two-player deterministic zero-sum games, the 5-step Minimax algorithm, and Alpha-Beta pruning rules, complexity, and worked tree trace.',
        blocks: [
          {
            heading: 'Adversarial Search & Game Components',
            points: [
              'In two-player games (e.g., Tic-Tac-Toe, Chess), Player 1 (MAX) tries to maximize the objective/utility function while Player 2 (MIN, the opponent) tries to minimize it.',
              'An opponent introduces uncertainty because MAX cannot control MIN’s move, and games typically have huge branching factors (Chess b ≈ 35; 5 moves each = 10 plies → 35¹⁰ nodes, taking years even at 100,000 nodes/sec).',
              'Four Game Components: (1) Initial state (board + whose turn), (2) Operators (legal moves), (3) Terminal test (game-over check), and (4) Utility / Payoff function (e.g., −1, 0, +1).',
            ],
          },
          {
            heading: 'Minimax Algorithm (5 Steps)',
            points: [
              'Step 1: Generate the whole game tree down to terminal states.',
              'Step 2: Apply the utility function to each terminal state.',
              'Step 3: Determine upper node utilities from children (MIN chooses minimum; MAX chooses maximum).',
              'Step 4: Propagate values upward until the root is reached.',
              'Step 5: MAX chooses the action leading to the child with the highest Minimax value.',
              'Properties of Minimax: Complete (if tree is finite); Optimal (against an optimal opponent); Time = O(b^m); Space = O(bm) via depth-first exploration.',
            ],
          },
          {
            heading: 'Alpha-Beta (α-β) Pruning',
            points: [
              'Alpha (α): Minimum score that player MAX is already guaranteed to attain along the path (best highest choice for MAX).',
              'Beta (β): Maximum score that player MIN will allow—best (lowest) choice found so far for MIN along the path.',
              'Case 1 (Pruning inside MIN-VALUE): If MIN finds a child with value v ≤ α (where α is guaranteed to an ancestor MAX), MIN stops exploring remaining children because MAX will never choose this branch.',
              'Case 2 (Pruning inside MAX-VALUE): If MAX finds a child with value v ≥ β (where β is guaranteed to an ancestor MIN), MAX stops exploring remaining children because MIN will never allow play to reach this node.',
              'Worked Slide Tree (Root MAX, 3 MIN children): Left MIN(3, 4) = 3 → Root α = 3. Middle MIN has 2 MAX children: first MAX(7, 6) = 7 → Middle MIN β = 7; second MAX sees 9 ≥ β(7) → prunes 25! Middle MIN = 7 → Root α = 7. Right MIN sees first leaf 4 → β = 4 ≤ α(7) → prunes remaining two subtrees (30, 12 and −10, 0)! Right MIN = 4. Final Root MAX = max(3, 7, 4) = 7.',
              'Properties of α-β: Pruning NEVER changes the final Minimax value; good move ordering improves pruning—with perfect move ordering, time complexity drops from O(b^m) to O(b^(m/2)), doubling the searchable depth!',
            ],
          },
        ],
        codeSnippet: {
          title: 'Minimax & Alpha-Beta Search Algorithms',
          code: `function MINIMAX-DECISION(state) returns an action
  v <- MAX-VALUE(state)
  return the action in SUCCESSORS(state) with value v

function ALPHA-BETA-SEARCH(state) returns an action
  v <- MAX-VALUE(state, -infinity, +infinity)
  return the action in SUCCESSORS(state) with value v

function MAX-VALUE(state, alpha, beta) returns a utility value
  if TERMINAL-TEST(state) then return UTILITY(state)
  v <- -infinity
  for a, s in SUCCESSORS(state) do
    v <- MAX(v, MIN-VALUE(s, alpha, beta))
    if v >= beta then return v
    alpha <- MAX(alpha, v)
  return v

function MIN-VALUE(state, alpha, beta) returns a utility value
  if TERMINAL-TEST(state) then return UTILITY(state)
  v <- +infinity
  for a, s in SUCCESSORS(state) do
    v <- MIN(v, MAX-VALUE(s, alpha, beta))
    if v <= alpha then return v
    beta <- MIN(beta, v)
  return v`,
        },
        keyTakeaways: [
          'Minimax is Complete and Optimal (vs. optimal opponent) with Time O(b^m) and Space O(bm).',
          'α = best value for MAX so far; β = best value for MIN so far. Prune when v ≤ α (in MIN) or v ≥ β (in MAX).',
          'α-β pruning never changes the result, and with perfect ordering reduces time from O(b^m) to O(b^(m/2)).',
        ],
      },
    ],
  },
];
