import { ChapterContent } from './chapters';

export const chapters1And2: ChapterContent[] = [
  {
    id: 1,
    numberLabel: 'Chapter 01',
    title: 'Introduction to Artificial Intelligence',
    shortTitle: 'Ch. 1: Intro to AI',
    subtitle:
      'Basic concepts, intelligence vs. AI, foundations, history (1943–1995), AI advocators, four approaches, AI types, applications, and Expert Systems vs. Machine Learning.',
    instructorNote: 'Unity University • Dept. of Computer Science • By Zebiba Yesuf (Al-1 CHAPTER ONE.pdf)',
    estimatedReadMinutes: 14,
    hasCalculations: false,
    sections: [
      {
        id: 'intelligence-and-ai',
        title: '1.1 Intelligence vs. Artificial Intelligence',
        summary:
          'Definitions of intelligence and AI, core elements of intelligent behavior, why we study AI, and the two core ideas AI investigates.',
        blocks: [
          {
            heading: 'What is Intelligence?',
            points: [
              'Intelligence is the ability to acquire and apply knowledge and skills.',
              'Dictionary definition: "The ability to comprehend; to understand and profit from experience."',
              'Elements of intelligence: understanding, reasoning, problem solving, learning, common sense, generalizing, inference, analogy, recall, intuition, emotion, and self-awareness.',
              'Equation view: Intelligence = Knowledge + ability to perceive, feel, comprehend, process, communicate, judge, and learn.',
            ],
          },
          {
            heading: 'What is Artificial Intelligence (AI)?',
            points: [
              'Interdisciplinary field aiming at developing techniques and tools for solving problems that people are good at.',
              'The ability of a digital computer or computer-controlled robot to perform tasks commonly associated with intelligent beings.',
              'Simulation of human intelligence processes by machines—specifically learning, reasoning, and self-correction.',
              'The capability of a machine to imitate intelligent human behavior and perform tasks such as decision making, object detection, and solving complex problems.',
              'Core summary: "How close or how well a computer can imitate or go beyond, when compared to human being."',
            ],
          },
          {
            heading: 'What is Intelligent Behavior?',
            points: [
              'Learn from experience and apply "learnt" or "programmed" knowledge to solve problems.',
              'Respond flexibly in situations that are: (1) new or not anticipated, (2) ambiguous (not clearly defined), or (3) specified by contradictory information.',
              'Use reasoning in solving problems, understand and infer facts and rules, and recognize the relative importance of different elements in a situation.',
            ],
          },
          {
            heading: 'Why Study AI & What AI is Concerned With',
            points: [
              'Emerging technology powering smart cities, healthcare, transport, logistics, trade, safety, and security.',
              'Business trends and new opportunities; makes computers more useful; huge impact on civilization; provides a good metaphor for thinking about intelligence.',
              'Turning theory into working programs forces us to work out the details; provides results for Computer Science and other fields; computers make good experimental subjects.',
              'Two basic ideas AI is concerned with: (1) studying human thought processes to understand intelligence, and (2) representing thought processes using computers to create intelligent entities for testing theories of intelligence.',
            ],
          },
        ],
        keyTakeaways: [
          'Intelligence combines knowledge with cognitive faculties (perceive, reason, judge, learn).',
          'AI simulates human intelligence processes: learning, reasoning, and self-correction.',
          'Intelligent behavior handles new, ambiguous, and contradictory situations flexibly.',
        ],
      },
      {
        id: 'history-and-foundations',
        title: '1.2 Foundations & History of AI',
        summary:
          'Seven interdisciplinary foundations and the milestone timeline from McCulloch & Pitts (1943) to Intelligent Agents (1995).',
        blocks: [
          {
            heading: 'Foundations & Areas of Study Behind AI',
            points: [
              'Philosophy (450 BC): Socrates asked for an algorithm to distinguish pious from non-pious individuals; Aristotle developed formal laws for reasoning; studies mind/body problem and logic.',
              'Economics (1776): Adam Smith viewed economies as consisting of agents maximizing their own well-being (payoff).',
              'Mathematics (1847): George Boole introduced a formal language for logical inference; provides algorithms, neural networks, and statistical foundations.',
              'Neuroscience / Biology (1861): Studies how brains (human & animal) process information, memory, and learning.',
              'Psychology (1879): Cognitive psychology initiated; theories of mind, memory, learning, and experiments with human and animal intelligence.',
              'Linguistics (1957): B.F. Skinner studied the behaviorist approach to language learning (syntax and semantics).',
              'Computer Science & Engineering: Algorithms, data representations, programs to test theories; AI is often viewed as much as engineering as science.',
            ],
          },
        ],
        timeline: [
          {
            period: '1943',
            title: 'McCulloch & Pitts',
            detail: 'Boolean circuit model of the brain.',
          },
          {
            period: '1950',
            title: 'Alan Turing',
            detail: 'Published "Computing Machinery and Intelligence" (Turing Test).',
          },
          {
            period: '1956',
            title: 'Dartmouth Meeting',
            detail: 'The name "Artificial Intelligence" was officially adopted.',
          },
          {
            period: '1950s',
            title: 'Early AI Programs',
            detail: "Samuel's checkers program, Newell & Simon's Logic Theorist, Gelernter's Geometry Engine.",
          },
          {
            period: '1965',
            title: "Robinson's Algorithm",
            detail: 'Complete algorithm for logical reasoning (resolution).',
          },
          {
            period: '1966–1973',
            title: 'Computational Complexity & Neural Decline',
            detail: 'AI discovers computational complexity; neural network research almost disappears.',
          },
          {
            period: '1969–1979',
            title: 'Knowledge-Based Systems',
            detail: 'Early development of knowledge-based systems.',
          },
          {
            period: '1980',
            title: 'AI Becomes an Industry',
            detail: 'Commercial adoption of expert systems.',
          },
          {
            period: '1986',
            title: 'Neural Networks Return',
            detail: 'Neural networks regain popularity.',
          },
          {
            period: '1987',
            title: 'AI Becomes a Science',
            detail: 'Formalization of statistical, mathematical, and empirical AI methods.',
          },
          {
            period: '1995',
            title: 'Emergence of Intelligent Agents',
            detail: 'Shift toward rational agents perceiving and acting in environments.',
          },
        ],
        keyTakeaways: [
          '1956 Dartmouth meeting = official adoption of the term "Artificial Intelligence".',
          '1943 McCulloch & Pitts = Boolean brain model; 1950 Turing = Computing Machinery and Intelligence.',
          '1966–73 saw computational complexity challenges and neural network decline; 1986 brought neural networks back.',
        ],
      },
      {
        id: 'natural-vs-ai',
        title: '1.3 Artificial Intelligence vs. Natural Intelligence',
        summary:
          'Side-by-side advantages and disadvantages comparing Artificial Intelligence and Natural (Human) Intelligence.',
        blocks: [
          {
            heading: 'Comparative Overview',
            points: [
              'AI excels at permanence, consistency, documentation, replication, and commercial cost-effectiveness.',
              'Natural Intelligence excels at inherent creativity, rich sensory experience, and broad contextual reasoning.',
            ],
          },
        ],
        tables: [
          {
            caption: 'AI Advantages vs. Natural Intelligence Disadvantages',
            headers: ['AI Advantages', 'Natural Intelligence Disadvantages'],
            rows: [
              [
                'AI offers ease of duplication and dissemination of knowledge',
                'Knowledge duplication and transfer of expertise requires apprenticeship',
              ],
              [
                'AI offers more permanent storage of knowledge',
                'Natural Intelligence is perishable — people forget or become inaccessible',
              ],
              [
                'AI being a computer technology is consistent, thorough, and formal',
                'Natural Intelligence can be erratic as that is the way most people are',
              ],
              [
                'AI can be documented — decisions made can be easily introspected',
                'Natural Intelligence is difficult to document — people cannot explain how they did it',
              ],
              [
                'AI is commercially less expensive — bought once and used frequently',
                'Experts having knowledge of a certain domain are more expensive',
              ],
            ],
          },
          {
            caption: 'Natural Intelligence Advantages vs. AI Disadvantages',
            headers: ['Natural Intelligence Advantages', 'AI Disadvantages'],
            rows: [
              [
                'Natural Intelligence is creative — ability to acquire knowledge is inherent in humans',
                'AI systems have static knowledge; classical systems work only with programmed knowledge',
              ],
              [
                'Natural Intelligence works with sensory experience',
                'AI systems can work with only symbolic input (in classical AI)',
              ],
              [
                'Humans have the natural ability to reason across a wide context of experience',
                'AI systems have a very limited scope and reason to a limited extent',
              ],
            ],
          },
        ],
        keyTakeaways: [
          'AI is permanent, consistent, easily documented, and easy to duplicate.',
          'Natural Intelligence is creative, sensory-driven, and broad, though perishable and expensive.',
        ],
      },
      {
        id: 'advocators-goals-approaches',
        title: '1.4 AI Advocators, Goals & Four Approaches',
        summary:
          'Strong vs. Weak AI advocators, core goals of AI, and the 2×2 Humanistic vs. Rationalist approaches.',
        blocks: [
          {
            heading: 'AI Advocators: Strong AI vs. Weak AI',
            points: [
              'Strong AI Advocators: Believe technologists will someday build computers with all cognitive, memory, and emotional capabilities of the human brain—becoming more intelligent than humans.',
              'Weak AI Advocators: Argue that to make a computer truly think, circuits would have to be replaced with proteins; they focus on building robust systems that primarily provide decision support and decision making.',
            ],
          },
          {
            heading: 'Goals of Artificial Intelligence',
            points: [
              'Replicate human intelligence and solve knowledge-intensive tasks.',
              'Build an intelligent connection of perception and action.',
              'Perform tasks requiring human intelligence: proving theorems, playing chess, planning surgical operations, driving a car in traffic.',
              'Create systems that exhibit intelligent behavior, learn new things by themselves, demonstrate, explain, and advise users.',
            ],
          },
          {
            heading: 'Approaches of AI (Humanistic vs. Rationalist)',
            points: [
              'Humanistic-Centered Approach (Empirical science — Thinking & Acting Humanly):',
              '1. Thinking Humanly (Cognitive Modeling): Programs that reason and behave like humans (e.g., playing chess like people do rather than just finding the best move); requires understanding internal brain activities.',
              '2. Acting Humanly (The Turing Test): Operational test for human-level performance. Suggested major components: Knowledge, Reasoning, Language Understanding, and Learning.',
              'Rationalist Approach (Centered on rationality):',
              '3. Thinking Rationally (Laws of Thought): Correct reasoning from correct premises (Aristotle: "Abebe is a man, all men are mortal: therefore Abebe is mortal"); initiated the field of logic.',
              '4. Acting Rationally (The Rational Agent): Doing the right thing to achieve one’s goal given one’s beliefs; AI as the study and construction of rational agents that perceive, represent knowledge, reason, learn, and act.',
            ],
          },
        ],
        tables: [
          {
            caption: 'The Four Approaches of AI',
            headers: ['Focus', 'Human-Centered (Humanistic)', 'Rationality-Centered (Rationalist)'],
            rows: [
              ['Thinking (Thought)', 'Thinking Humanly — Cognitive Modeling', 'Thinking Rationally — Laws of Thought'],
              ['Acting (Behavior)', 'Acting Humanly — The Turing Test', 'Acting Rationally — The Rational Agent'],
            ],
          },
        ],
        keyTakeaways: [
          'Strong AI predicts human-level/superhuman cognition & emotion; Weak AI focuses on decision-support systems.',
          'Turing Test (Acting Humanly) requires knowledge, reasoning, language understanding, and learning.',
          'Modern AI centers on Acting Rationally (constructing rational agents).',
        ],
      },
      {
        id: 'types-of-ai',
        title: '1.5 Types of Artificial Intelligence',
        summary:
          'Classification based on Functionality (4 types) and based on Capabilities (3 types).',
        blocks: [
          {
            heading: 'Type 1: Based on Functionality',
            points: [
              '1. Reactive Machines: Most basic AI; do not store memories or past experiences; focus only on current scenarios and react with the best possible action. Examples: IBM Deep Blue, Google AlphaGo.',
              '2. Limited Memory: Store past experiences or data for a short period of time. Example: Self-driving cars storing recent speed, distance of nearby cars, and speed limits.',
              '3. Theory of Mind: Should understand human emotions, people, beliefs, and interact socially like humans. Not yet developed.',
              '4. Self-Awareness: Future hypothetical super-intelligent AI with consciousness, sentiments, and self-awareness; smarter than the human mind. Does not exist in reality.',
            ],
          },
          {
            heading: 'Type 2: Based on Capabilities',
            points: [
              '1. Weak AI or Narrow AI (ANI): Performs a dedicated task with intelligence; most common and ONLY currently available AI. Cannot perform beyond its limits and fails unpredictably outside its scope. Examples: Apple Siri, IBM Watson (Expert system + ML + NLP), chess, e-commerce suggestions, self-driving cars, speech/image recognition.',
              '2. General AI (AGI): Could perform any intellectual task with efficiency like a human and think on its own. Currently does not exist (under active research).',
              '3. Super AI (ASI): Surpasses human intelligence and performs any task better than humans with cognitive properties (thinking, reasoning, solving puzzles, judging, planning, learning, communicating). Hypothetical outcome of General AI.',
            ],
          },
        ],
        tables: [
          {
            caption: 'AI Classifications Matrix',
            headers: ['Dimension', 'Type', 'Core Trait', 'Status / Examples'],
            rows: [
              ['Functionality', 'Reactive Machines', 'No memory; current state only', 'Exists — IBM Deep Blue, AlphaGo'],
              ['Functionality', 'Limited Memory', 'Short-term memory of recent data', 'Exists — Self-driving cars'],
              ['Functionality', 'Theory of Mind', 'Understands emotions & social beliefs', 'Not yet developed'],
              ['Functionality', 'Self-Awareness', 'Own consciousness & sentiments', 'Hypothetical'],
              ['Capabilities', 'Weak / Narrow AI (ANI)', 'Trained for one dedicated task', 'Current AI — Siri, IBM Watson'],
              ['Capabilities', 'General AI (AGI)', 'Human-level across all tasks', 'Under research (not existing)'],
              ['Capabilities', 'Super AI (ASI)', 'Surpasses human intelligence', 'Hypothetical outcome of AGI'],
            ],
          },
        ],
        keyTakeaways: [
          'Deep Blue & AlphaGo = Reactive Machines; Self-driving cars = Limited Memory.',
          'All existing real-world AI (including Siri and IBM Watson) is Weak / Narrow AI (ANI).',
        ],
      },
      {
        id: 'areas-applications-es-ml',
        title: '1.6 Areas, Applications & Shift from Expert Systems to ML',
        summary:
          'Main AI subfields, industry applications, Expert Systems vs. traditional software, Machine Learning, and the 3 driving forces of modern AI.',
        blocks: [
          {
            heading: 'Main Areas & Notable AI Systems',
            points: [
              'Areas: Knowledge Representation (formal logic), Heuristic Search (puzzles, games), Planning, Reasoning under uncertainty (probabilistic reasoning), Constraint Satisfaction, Machine Learning, Agent Architectures, Robotics & Perception, Computer Vision, Natural Language Processing, Expert Systems.',
              'Applications: Healthcare (X-rays, MRIs, drug discovery, personalized medicine, lymphatic diagnosis), Finance (algorithmic trading, fraud detection, credit risk, advisory chatbots), Transportation & Logistics (self-driving cars, supply chain, warehouse automation, air traffic control), Manufacturing & Robotics (vision quality control, predictive maintenance, assembly robotics).',
              'Classic examples & growth: Caterpillar truck manual translation (20 languages), shuttle packing, Desert Storm military planning, Mars rover, sky survey galaxy analysis, billiards & juggling robots. AI investment increased 3-fold to $40 Billion as of 2017.',
            ],
          },
          {
            heading: 'The Shift to Machine Learning & Three Driving Forces',
            points: [
              'Expert Systems (Rule-Based / Symbolic): Knowledge is Declarative (stated IF-THEN rules and facts in a Knowledge Base), executed by an inference engine; brittle outside narrow scope; requires constant human oversight; Knowledge Elicitation is the main development challenge.',
              'Machine Learning Systems (Data-Driven / Sub-Symbolic): Knowledge is Procedural (implicit patterns learned automatically from datasets); adaptive, scales with data volume, and improves with more data exposure.',
              'Three Driving Forces of Modern AI: (1) Big Data Availability (exabytes of images, text, transactions daily), (2) Computational Power (GPUs enabling parallel training), and (3) Advanced Algorithms (CNNs, RNNs, Transformer models).',
              'Open AI Questions & Next Chapter Link: Can we make something as intelligent as a human or a bee, self-improving and autonomous? Reading assignment leads directly into Environment Properties (Chapter 2).',
            ],
          },
        ],
        tables: [
          {
            caption: 'Expert Systems vs. Other (Traditional) Systems',
            headers: ['Dimension', 'Expert Systems (AI)', 'Other / Traditional Systems'],
            rows: [
              ['Primary Purpose', 'Advice, diagnosis, rule-based complex problem solving', 'Data processing, numerical calculations, predefined steps'],
              ['Knowledge Representation', 'Symbolic knowledge, heuristic rules, facts (Knowledge Base)', 'Data files, tables, relational databases'],
              ['How Decisions Are Made', 'Inference engine uses IF-THEN rules & chaining logic', 'Sequential execution of algorithms and code'],
              ['Handling Ambiguity', 'Handles uncertainty, fuzzy logic; provides explanations', 'Requires precise input & deterministic logic'],
              ['Development Challenge', 'Acquiring & encoding human expert knowledge (Knowledge Elicitation)', 'Defining and coding step-by-step procedures'],
            ],
          },
        ],
        keyTakeaways: [
          'Expert Systems = Declarative, brittle, bottlenecked by Knowledge Elicitation.',
          'Machine Learning = Procedural, adaptive, scales with Big Data + GPUs + CNNs/RNNs/Transformers.',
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
      'Turing Test operational view, agent-environment architecture, PEAS specification, six environment properties, rationality vs. bounded rationality, and all 8 agent types.',
    instructorNote: 'Chapter Two • 02-AI-Intelligent Agents (IA) updated.pdf',
    estimatedReadMinutes: 15,
    hasCalculations: false,
    sections: [
      {
        id: 'turing-and-agent-basics',
        title: '2.1 Turing Test & Intelligent Agent Fundamentals',
        summary:
          'Operational definition of intelligence, core definition of an Intelligent Agent, percepts, effectors, agent function, and world knowledge.',
        blocks: [
          {
            heading: 'The Turing Test (The Imitation Game)',
            points: [
              'Operational definition of intelligence. A computer needs four capabilities: (1) Natural Language Processing, (2) Knowledge Representation, (3) Automated Reasoning, and (4) Machine Learning.',
              'Sample dialogue from slides: Interrogator "Lawrent" chats with "ChatBot", which replies "I am an Artificial Linguistic Entity" and fails the Turing Test.',
              'Personal View of AI: Building a robot to clean the house, cook, wash clothes, cut hair, and take meeting notes.',
            ],
          },
          {
            heading: 'What is an Intelligent Agent (IA)?',
            points: [
              'Anything that can be viewed as perceiving its environment through sensors and acting upon that environment through its effectors to maximize progress towards its goals.',
              'Percept: The set of inputs at a given time. A percept sequence influences the action (operations involving effectors).',
              'Four key properties: Autonomous, Interacts with other agents plus the environment, Reactive to the environment, Goal-directed.',
              'Agent Function: Perception sequence to Action mapping f : P* → A (implemented via Look-Up-Table, Closed Form, etc.).',
              'Performance Measure: Subjective measure characterizing agent success (speed, power usage, accuracy, money). Autonomy: extent to which an agent decides and acts on its own.',
            ],
          },
          {
            heading: 'World Knowledge & Agent Examples',
            points: [
              'World knowledge differs from immediate sensory input: it can be pre-programmed or updated/inferred by sensory information.',
              'Chess agent example: World knowledge = board state (all pieces); Sensory information = opponent’s move; agent’s moves also update the board state.',
              'Human: Sensors (eyes, ears, skin, taste); Effectors (hands, fingers, legs, mouth).',
              'Robot: Sensors (camera, infrared, ...); Effectors (gripper, wheel, speaker, ...).',
              'Software Agent (Softbot): Software functions act as both sensors and actuators.',
            ],
          },
        ],
        keyTakeaways: [
          'Turing Test requires NLP, Knowledge Representation, Automated Reasoning, and Machine Learning.',
          'Agent function f : P* → A maps percept sequences to actions.',
          'Sensors perceive; effectors/actuators act.',
        ],
      },
      {
        id: 'peas-and-applications',
        title: '2.2 Task Environment & PEAS Specification',
        summary:
          'Designing an agent requires specifying Performance, Environment, Actuators, and Sensors (PEAS).',
        blocks: [
          {
            heading: 'PEAS Framework & Automated Taxi Example',
            points: [
              'P — Performance: Measure the success of an agent’s behavior (Taxi: safe, fast, legal, maximize profit).',
              'E — Environment: Where an agent operates (Taxi: road, other traffic, customer, pedestrian).',
              'A — Actuators: How the agent acts within its environment (Taxi: brake, accelerator, signal, horn, steering wheel).',
              'S — Sensors: How the agent senses its environment (Taxi: camera, sonar, speedometer, GPS, odometer, engine sensor, keyboard).',
            ],
          },
        ],
        tables: [
          {
            caption: 'Examples of Agents in Different Applications',
            headers: ['Agent Type', 'Percepts', 'Actions', 'Goals', 'Environment'],
            rows: [
              ['Medical diagnosis system', "Symptoms, findings, patient's answers", 'Questions, tests, treatments', 'Healthy patients, minimize costs', 'Patient, hospital'],
              ['Satellite image analysis system', 'Pixels of varying intensity, color', 'Print a categorization of scene', 'Correct categorization', 'Images from orbiting satellite'],
              ['Part-picking robot', 'Pixels of varying intensity', 'Pick up parts and sort into bins', 'Place parts in correct bins', 'Conveyor belts with parts'],
              ['Refinery controller', 'Temperature, pressure readings', 'Open, close valves; adjust temperature', 'Maximize purity, yield, safety', 'Refinery'],
              ['Interactive English tutor', 'Typed words', 'Print exercises, suggestions, corrections', "Maximize student's score on test", 'Set of students'],
            ],
          },
        ],
        keyTakeaways: [
          'PEAS = Performance, Environment, Actuators, Sensors.',
          'Memorize the 5 application agent rows (Medical, Satellite, Part-picking, Refinery, English Tutor).',
        ],
      },
      {
        id: 'environment-properties',
        title: '2.3 Properties of Environments',
        summary:
          'Accessibility, Determinism, Episodic vs. Sequential, Static vs. Dynamic, Discrete vs. Continuous, and Single vs. Multi-Agent.',
        blocks: [
          {
            heading: 'Key Environment Dimensions',
            points: [
              'Accessibility: Fully accessible if everything needed to choose actions is available via sensors (e.g., Chess). Partially accessible if parts are hidden and the agent must make informed guesses (e.g., Poker, taxi driver, medical, image analysis).',
              'Determinism: Deterministic if state changes depend ONLY on current state and agent action (e.g., Chess, image analysis). Non-deterministic if outside factors exist beyond agent control (e.g., Card game, medical diagnosis, taxi-driver—people move chairs).',
              'Episodic vs. Non-Episodic (Sequential): Episodic splits experience into independent perceive-act episodes with no need to think ahead (e.g., image analysis). Sequential requires planning ahead because current choices affect future actions (e.g., Taxi driver, puzzle, poker, medical).',
              'Static vs. Dynamic: Static environments do not change while the agent deliberates (e.g., puzzle). Dynamic environments change while deliberating, so the agent must re-consult the world, anticipate change, or decide very fast (e.g., Taxi driver, medical, image analysis).',
              'Discrete vs. Continuous & Single-Agent vs. Multi-Agent: Finite distinct states vs. smooth continuous values; single agent vs. multiple interacting agents.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Environment Classifications from Lecture Slides',
            headers: ['Task Environment', 'Accessibility', 'Determinism', 'Episodic / Sequential', 'Static / Dynamic'],
            rows: [
              ['Chess', 'Fully accessible', 'Deterministic', 'Sequential', 'Static'],
              ['Poker / Card Game', 'Partially accessible', 'Non-deterministic', 'Sequential', 'Dynamic'],
              ['Taxi Driver', 'Partially accessible', 'Non-deterministic', 'Sequential', 'Dynamic'],
              ['Medical Diagnosis', 'Partially accessible', 'Non-deterministic', 'Sequential', 'Dynamic'],
              ['Image Analysis', 'Partially accessible', 'Deterministic', 'Episodic', 'Dynamic'],
              ['Puzzle', 'Fully accessible', 'Deterministic', 'Sequential', 'Static'],
            ],
          },
        ],
        keyTakeaways: [
          'Episodic (e.g., image analysis) = no lookahead needed; Sequential = must plan ahead.',
          'Static (e.g., puzzle) = unchanged while thinking; Dynamic (e.g., taxi) = changes during deliberation.',
        ],
      },
      {
        id: 'rationality-and-structure',
        title: '2.4 Rationality, Bounded Rationality & Agent Structure',
        summary:
          'Expected utility maximization, why rational agents are not omniscient, Simon (1957) Bounded Rationality, and agent = architecture + program.',
        blocks: [
          {
            heading: 'Rationality & Bounded Rationality',
            points: [
              'An Intelligent Agent must sense, act, be autonomous (to some extent), and be rational ("always does the right thing").',
              'Perfect Rationality assumes knowing all and maximizing utility (humans do NOT satisfy this).',
              'Rational Action: Maximizes the expected value of the performance measure given the percept sequence to date.',
              'Rationality ≠ Omniscience: A rational agent does not know actual outcomes or hidden aspects of the world; it picks the best action using percept sequence, background knowledge, feasible actions, and expected outcomes.',
              'Bounded Rationality (Simon, 1957): Property of an agent that behaves nearly optimally with respect to its goals as its resource constraints will allow.',
            ],
          },
          {
            heading: 'Structure of Intelligent Agents',
            points: [
              'agent = architecture + program.',
              'Architecture: A device that can execute the agent program (general-purpose computer, specialized device).',
              'Agent Program: Implementation of f : P* → A (perception-action mapping).',
              'Ideal Rational Agent: For each possible percept sequence, performs whatever action is expected to maximize its performance measure based on percept evidence and built-in knowledge.',
              'Physical agents vs. Software agents (softbots).',
            ],
          },
        ],
        keyTakeaways: [
          'Rationality maximizes EXPECTED performance—it is NOT omniscience.',
          'Bounded Rationality (Simon, 1957) accounts for limited time/compute resources.',
          'agent = architecture + program.',
        ],
      },
      {
        id: 'agent-types',
        title: '2.5 Eight Types of Agents',
        summary:
          'Complete guide to Table-Driven, Simple Reflex, Model-Based Reflex, Goal-Based, Utility-Based, Learning, Multi-Agent Systems, and Hierarchical Agents.',
        blocks: [
          {
            heading: '1. Table-Driven Agent & 2. Simple Reflex Agent',
            points: [
              '1. Table-Driven Agent: Uses a prespecified lookup table indexed by percept sequences. Problems: huge table for rich sensors (like taxi camera), takes long to build, not adaptive to environment changes.',
              '2. Simple Reflex Agent: Acts solely on current percept using condition–action rules without history. Characteristics: Reactive, limited scope, quick response, no learning. Fails in dynamic or partially observable worlds. Example: Fixed-timing traffic light control, basic home automation switches.',
            ],
          },
          {
            heading: '3. Model-Based Reflex & 4. Goal-Based Agents',
            points: [
              '3. Reflex Agent with Internal State (Model-Based): Maintains an internal world model tracking unobservable aspects. Characteristics: Internal state, adaptive, better decision-making, increased memory/CPU complexity. Example: Robot vacuum cleaner mapping rooms and tracking cleaned areas; autonomous driving.',
              '4. Agent with Explicit Goals (Goal-Based): Evaluates future states against explicit goals using planning and search. Characteristics: Goal-oriented, planning & search, flexible (can re-plan), future-oriented. Example: Logistics routing agents, robotics pathfinding, game AI.',
            ],
          },
          {
            heading: '5. Utility-Based & 6. Learning Agents',
            points: [
              '5. Utility-Based Agent: Uses a utility function to measure outcome desirability and balance competing trade-offs. Characteristics: Multi-criteria decision making (cost, risk, time), trade-offs, customizable/subjective, computationally complex. Example: Financial portfolio management.',
              '6. Learning Agents: Improves performance over time using supervised, unsupervised, or reinforcement learning; contains a Performance Element (acting) and Learning Element (improving). Characteristics: Adaptive learning, Exploration vs. Exploitation, flexibility, generalization. Example: Customer service chatbots, fraud detection, recommendation systems.',
            ],
          },
          {
            heading: '7. Multi-Agent Systems (MAS) & 8. Hierarchical Agents',
            points: [
              '7. Multi-Agent Systems (MAS): Decentralized agents sharing an environment without central control. Types: Cooperative MAS (shared goals), Competitive MAS (conflicting goals), Mixed MAS (both). Example: Warehouse robot combining model-based navigation, goal-based sequencing, utility-based prioritization, and learning.',
              '8. Hierarchical Agents (numbered 9 in slide): Organizes behavior into Strategic, Tactical, and Operational layers. High levels make abstract decisions broken into subgoals for lower levels. Improves scalability and skill reuse. Example: Drone delivery (top = fleet management; lower = individual navigation).',
            ],
          },
        ],
        codeSnippet: {
          title: 'Table-Driven Agent Pseudocode',
          code: `function TABLE-DRIVEN-AGENT(percept) returns action
  static: percepts, a sequence, initially empty
          table, a table, indexed by percept sequences, initially fully specified

  append percept to the end of percepts
  action <- LOOKUP(percepts, table)
  return action`,
        },
        tables: [
          {
            caption: 'Summary Comparison of the 8 Agent Types',
            headers: ['Agent Type', 'Core Mechanism', 'Best Used When', 'Example'],
            rows: [
              ['1. Table-Driven', 'Full percept-sequence lookup table', 'Tiny state spaces only', 'Toy lookup table agent'],
              ['2. Simple Reflex', 'Condition–action rules (no history)', 'Fully observable, simple rules', 'Fixed traffic light / light switch'],
              ['3. Model-Based Reflex', 'Internal world model + rules', 'Partially observable, dynamic', 'Mapping robot vacuum cleaner'],
              ['4. Goal-Based', 'Search & planning toward goals', 'Strategic path/task planning', 'Logistics routing agent'],
              ['5. Utility-Based', 'Utility function for trade-offs', 'Competing criteria & uncertainty', 'Financial portfolio manager'],
              ['6. Learning Agent', 'Performance + Learning elements', 'Dynamic adapting environments', 'Self-improving service chatbot'],
              ['7. Multi-Agent (MAS)', 'Decentralized coop/comp interaction', 'Distributed coordination', 'Warehouse robot fleet'],
              ['8. Hierarchical', 'Strategic/Tactical/Operational layers', 'Multi-stage complex tasks', 'Drone fleet + local navigation'],
            ],
          },
        ],
        keyTakeaways: [
          'Simple reflex agents lack memory and fail under partial observability.',
          'Goal-based plans to reach goals; Utility-based scores trade-offs via a utility function.',
          'Learning agents balance Exploration vs. Exploitation; MAS has Cooperative, Competitive, and Mixed types.',
        ],
      },
    ],
  },
];
