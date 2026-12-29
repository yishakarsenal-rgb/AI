import { ChapterContent } from './chapters';

export const chapters3And4: ChapterContent[] = [
  {
    id: 3,
    numberLabel: 'Chapter 03',
    title: 'Solving Problems by Searching',
    shortTitle: 'Ch. 3: Search & Games',
    subtitle:
      'Problem & goal formulation, problem types, classic state-space puzzles, uninformed & informed search (BFS, DFS, UCS, IDS, Greedy, A*, IDA*, SMA*), local search & Genetic Algorithms, and Minimax / Alpha-Beta pruning.',
    instructorNote: 'Chapter Three • 03-Solving problem by Searching.ppt',
    estimatedReadMinutes: 20,
    hasCalculations: true,
    sections: [
      {
        id: 'problem-solving-and-types',
        title: '3.1 Problem Formulation, Goal Formulation & Problem Types',
        summary:
          'Why goal-based/utility-based agents use search, the 4 components of a well-defined problem, and the 4 environment-based problem types.',
        blocks: [
          {
            heading: 'Problem-Solving Agents & Formulation',
            points: [
              'Agents that solve problems by searching cannot be simple reflex or model-based reflex alone—they must be Goal-based, Utility-based, or Learning agents.',
              'General Search Flow: Formulate Goal → Formulate Problem → Search for action sequence → Execute.',
              'Goal Formulation: Understanding the objective based on the final environment state (e.g., Vacuum world: [Clean, Clean, Agent at any block]; Ethiopia map: be in Gondar).',
              'Problem Formulation: Abstracting the real environment into states, initial state, valid actions / successor function S(x) = {<action, next_state>}, goal test (explicit or implicit), and additive step/path cost c(x, a, y) ≥ 0.',
              'Well-Defined vs. Ill-Defined Problems: Well-defined problems specify start state, goal state, operators, and constraints in advance (e.g., 8-puzzle, Water Jug). Ill-defined problems lack precise goal formulation (e.g., cooking dinner, writing a term paper).',
              'States vs. Search Tree Nodes: A state is a physical configuration; a node is a data structure containing state, parent node, action, depth, and costs g(n), h(n), f(n).',
            ],
          },
          {
            heading: 'Four Types of Problems',
            points: [
              '1. Single-State Problem: Environment is deterministic and fully observable; agent knows exact current state and solution is a fixed action sequence (e.g., Vacuum world starting at #5 → [Right, Suck]).',
              '2. Sensorless (Conformant / Multi-State) Problem: Environment is non-observable; agent may be in a belief set {1..8} and still finds a fixed sequence (e.g., [Right, Suck, Left, Suck]).',
              '3. Contingency Problem: Environment is nondeterministic and/or partially observable; percepts provide new runtime info so solution is a conditional plan (e.g., [Right, if dirt then Suck]).',
              '4. Exploration Problem: Partially observable with unknown state space (no map); agent must explore to discover states and actions.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Classic State-Space Problems in Chapter 3',
            headers: ['Problem', 'State Representation', 'Initial & Goal States', 'Key Rules / Cost'],
            rows: [
              ['Vacuum World', '[RoomA, RoomB, AgentLoc] (8 states)', 'e.g. [dirty, dirty, A] → [clean, clean, any]', 'Actions: Left, Right, Suck; cost = 1/action'],
              ['3 Cats & 3 Mice', '[catsL, miceL, boat, catsR, miceR]', '[3,3,Left,0,0] → [0,0,Right,3,3]', 'Boat holds 1–2; never #mice < #cats on a bank'],
              ['3 Cannibals & 3 Missionaries', '[cannL, missL, boat, cannR, missR]', '[3,3,Left,0,0] → [0,0,Right,3,3]', 'Boat holds 1–2; never #cannibals < #missionaries'],
              ['Water Jug (5L & 3L)', '[waterIn5L, waterIn3L]', '[0,0] → [1,ANY] or [ANY,1]', 'Fill, Empty, Pour full, Pour partial until full'],
              ['Colored Block World', '[LeftBot, LeftTop, RobotLoc, RightBot, RightTop]', 'Red & Green boxes across 2 containers', 'Actions: Flip, Hold, Drop, Move left, Move right'],
              ['8-Puzzle', '3×3 tile locations', 'Initial board → Goal board', 'Move blank L/R/U/D; optimal n-puzzle is NP-hard'],
            ],
          },
        ],
        keyTakeaways: [
          'A well-defined problem has 4 items: initial state, successor function S(x), goal test, and additive path cost.',
          'Water Jug 4-step solution from [0,0]: F3 → [3,0], P3→5 → [0,3], F3 → [3,3], P_part3→5 → [1,5].',
          'Single-state = deterministic + fully observable; Sensorless = non-observable; Contingency = nondeterministic/partial.',
        ],
      },
      {
        id: 'uninformed-search',
        title: '3.2 Uninformed (Blind) Search Strategies',
        summary:
          'Evaluating BFS, DFS, Depth-Limited, Iterative Deepening, Uniform-Cost, and Bidirectional Search across completeness, optimality, time, and space.',
        blocks: [
          {
            heading: 'Evaluation Metrics & Fringe Structures',
            points: [
              'Uninformed (blind) search uses only problem-definition information—no estimate of distance to goal.',
              'Parameters: b = maximum branching factor, d = depth of least-cost solution, m = maximum depth of state space (may be ∞).',
              'Breadth-First Search (BFS): Expands shallowest unexpanded node using a FIFO queue; space O(b^d) is its biggest bottleneck.',
              'Depth-First Search (DFS): Expands deepest unexpanded node using a LIFO stack; linear space O(b·m), incomplete in infinite/looping spaces.',
              'Depth-Limited Search (DLS): DFS with depth cutoff l; returns cutoff if l < m, failure otherwise; incomplete if shallowest goal is deeper than l.',
              'Iterative Deepening Search (IDS): Runs DLS for l = 0, 1, 2, ...; combines BFS completeness/optimality with DFS linear memory O(b·d)!',
              'Uniform-Cost Search (UCS): Expands node with lowest path cost g(n) using a priority queue; complete & optimal when step costs ≥ ε > 0.',
              'Bidirectional Search: Searches simultaneously forward from start and backward from goal until frontiers meet; great when there are 1 or 2 goal states.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Uninformed Search Complexity & Properties (Tree Search)',
            headers: ['Algorithm', 'Complete?', 'Optimal?', 'Time Complexity', 'Space Complexity'],
            rows: [
              ['Breadth-First (BFS)', 'Yes (finite b)', 'Yes (uniform cost)', 'O(b^(d+1))', 'O(b^d)'],
              ['Uniform-Cost (UCS)', 'Yes (step ≥ ε)', 'Yes', 'O(b^⌈C*/ε⌉)', 'O(b^⌈C*/ε⌉)'],
              ['Depth-First (DFS)', 'No (loops/∞)', 'No', 'O(b^m)', 'O(b·m)'],
              ['Depth-Limited (DLS)', 'No (if d > l)', 'No', 'O(b^l)', 'O(b^l)'],
              ['Iterative Deepening (IDS)', 'Yes', 'Yes (unit cost)', 'O(b^d)', 'O(b·d)'],
            ],
          },
        ],
        keyTakeaways: [
          'BFS uses FIFO; DFS uses LIFO; UCS orders fringe by path cost g(n).',
          'IDS achieves O(b^d) time and O(b·d) linear space while remaining complete and optimal.',
          'Failure to detect repeated states can turn a linear problem into an exponential one.',
        ],
      },
      {
        id: 'informed-search',
        title: '3.3 Informed (Heuristic) Search: Greedy, A*, IDA* & SMA*',
        summary:
          'Evaluation functions f(n), Greedy Best-First vs. A*, admissibility, dominance, 8-puzzle heuristics, and memory-bounded A* variants.',
        blocks: [
          {
            heading: 'Heuristic Search & A* Optimality',
            points: [
              'Informed search uses a heuristic h(n) estimating the cheapest cost from node n to a goal.',
              'Best-First Search: Expands node with lowest evaluation f(n).',
              'Greedy Best-First Search: f(n) = h(n). Expands node appearing closest to goal. Incomplete without loop checks, NOT optimal, worst-case time/space O(b^m).',
              'A* Search: f(n) = g(n) + h(n), where g(n) = path cost from start to n, and h(n) = estimated cost from n to goal.',
              'Admissible Heuristic: Never overestimates the true cost to goal — h(n) ≤ h*(n) for every node n (e.g., straight-line distance h_SLD). Theorem: If h(n) is admissible, A* TREE-SEARCH is optimal and complete.',
              '8-Puzzle Heuristics: h1(n) = number of misplaced tiles; h2(n) = total Manhattan (city-block) distance. If h2(n) ≥ h1(n) for all n (both admissible), h2 dominates h1 and expands fewer nodes.',
              'Memory-Bounded Variants: Standard A* keeps O(b^m) nodes in memory. IDA* (Iterative Deepening A*) performs depth-first search bounded by an f-cost contour threshold (updated to minimum exceeding f-value). SMA* (Simplified Memory-Bounded A*) uses all available memory and drops the shallowest, highest f-cost leaf when memory is full.',
            ],
          },
        ],
        tables: [
          {
            caption: 'Ethiopia Road Map Straight-Line Distances to Gondar (h_SLD in km)',
            headers: ['City', 'h_SLD (km)', 'City', 'h_SLD (km)'],
            rows: [
              ['Gondar', '0', 'Addis Ababa', '321'],
              ['Bahir Dar', '90', 'Jimma', '300'],
              ['Aksum', '100', 'Nazareth', '340'],
              ['Lalibela', '110', 'Dire Dawa', '350'],
              ['Mekele', '150', 'Gambela', '410'],
              ['Debre Markos', '170', 'Nekemt', '420'],
              ['Dessie', '210', 'Awasa', '500'],
            ],
          },
        ],
        keyTakeaways: [
          'Greedy Best-First uses f(n) = h(n); A* uses f(n) = g(n) + h(n).',
          'Admissible means h(n) ≤ h*(n) (never overestimates); Manhattan distance h2 dominates misplaced tiles h1.',
          'IDA* bounds f-cost instead of depth; SMA* drops shallowest highest-f leaf when RAM is full.',
        ],
      },
      {
        id: 'local-search-and-ga',
        title: '3.4 Local Search & Genetic Algorithms',
        summary:
          'Hill Climbing (Gradient Descent), Simulated Annealing, Local Beam Search, and Genetic Algorithm operators (Selection, Crossover, Mutation).',
        blocks: [
          {
            heading: 'Iterative Improvement (Local Search)',
            points: [
              'When path to goal is irrelevant and only the final state matters (e.g., 8-queens), keep a single current state and improve it.',
              'Hill Climbing (Gradient Descent when minimizing cost): Continually moves in direction of increasing quality. Traps: Local maxima, Plateaux (flat regions → random walk), and Ridges (oscillation). Fix: Random-restart hill climbing.',
              'Simulated Annealing: Escapes local maxima by allowing occasional "bad" moves with probability decreasing as temperature T cools slowly; finds global optimum with probability → 1 if T decreases slowly enough.',
              'Local Beam Search: Tracks k states simultaneously; generates all successors of all k states and keeps the k best.',
            ],
          },
          {
            heading: 'Genetic Algorithms (John Holland, 1970s)',
            points: [
              'Adaptive heuristic search inspired by Charles Darwin’s survival of the fittest.',
              'Each solution (individual) is encoded as a chromosome (finite vector over {0,1} composed of genes) with a fitness score.',
              'Three Operators: (1) Selection (survival of fittest — higher fitness gives higher reproduction probability, e.g. fitness_i / Σ fitness), (2) Crossover (primary GA operator: pick crossover site and swap bits between two parents, e.g., S1=000000 & S2=111111 at site 2 → 110000 & 001111), (3) Mutation (low-probability bit flip to preserve diversity and prevent premature convergence).',
              '8-Queens GA Fitness Example: Number of non-attacking pairs (min = 0, max = 8 × 7 / 2 = 28). Selection probability for fitness 24 among [24, 23, 20, 11] = 24 / 78 ≈ 31%.',
            ],
          },
        ],
        keyTakeaways: [
          'Hill climbing gets stuck in local maxima, plateaux, and ridges.',
          'Crossover is the distinguishing GA operator; Mutation prevents premature convergence.',
          '8-Queens max non-attacking pairs = 8×7/2 = 28.',
        ],
      },
      {
        id: 'game-playing',
        title: '3.5 Game Playing (Minimax & Alpha-Beta Pruning)',
        summary:
          'Adversarial search for deterministic 2-player zero-sum games: Minimax algorithm and Alpha-Beta pruning optimization.',
        blocks: [
          {
            heading: 'Minimax Algorithm',
            points: [
              'Two-player deterministic turn-taking games: MAX wants to maximize payoff; MIN wants to minimize MAX’s payoff.',
              'Components: Initial state, Operators (legal moves), Terminal test, Utility (payoff) function.',
              '5 Steps of Minimax: (1) Generate tree, (2) Apply utility to terminal states, (3) Propagate values upward (MIN picks min, MAX picks max), (4) Continue to root, (5) MAX picks move with highest Minimax value.',
              'Properties: Complete (if finite tree), Optimal (against optimal opponent), Time O(b^m), Space O(b·m).',
            ],
          },
          {
            heading: 'Alpha-Beta (α-β) Pruning',
            points: [
              'Motivations: Chess has b ≈ 35 and 10 plies (5 moves each) → 35^10 states (takes years at 100,000 nodes/sec).',
              'Alpha (α): Best (highest) value MAX is guaranteed to attain so far along the path (prune when MIN node value v ≤ α).',
              'Beta (β): Best (lowest) value MIN can force — maximum score MAX can hope to obtain against sensible opponent (prune when MAX node value v ≥ β).',
              'Properties: Pruning NEVER changes the final Minimax result; with perfect move ordering, time complexity drops from O(b^m) to O(b^(m/2)), doubling searchable depth!',
            ],
          },
        ],
        keyTakeaways: [
          'Minimax time = O(b^m), space = O(b·m).',
          'α = MAX’s best guaranteed lower bound; β = MIN’s best guaranteed upper bound.',
          'Perfect ordering reduces α-β complexity to O(b^(m/2)), doubling search depth without changing the result.',
        ],
      },
    ],
  },
  {
    id: 4,
    numberLabel: 'Chapter 04',
    title: 'Knowledge Representation & Inferencing Using Propositional Logic',
    shortTitle: 'Ch. 4: Logic & KB Agents',
    subtitle:
      'Knowledge-Based Agents, Prolog facts/rules, Syntax & Semantics, Propositional Logic, Entailment, Soundness & Completeness, Inference Rules, Normal Forms (CNF/DNF/Horn), Resolution & Refutation, Wumpus World, and Complexity.',
    instructorNote: 'Chapter Four • Chapter 4 (2) (2).pdf',
    estimatedReadMinutes: 20,
    hasCalculations: true,
    sections: [
      {
        id: 'kb-agents-and-representation',
        title: '4.1 Knowledge-Based Agents & Knowledge Representation',
        summary:
          'Tell/Ask declarative agents, PROLOG fact/rule modeling, syntax vs. semantics, and logical languages.',
        blocks: [
          {
            heading: 'Knowledge-Based Agent (KBA)',
            points: [
              'Performs actions using stored knowledge and reasons about actions via an inference procedure.',
              'Knowledge Base (KB): A set of representations of facts and relationships (rules) about the world; each fact/rule is a sentence in a Knowledge Representation (KR) language.',
              'Declarative Approach: TELL the agent what it needs to know (add to KB) and ASK what it knows—answers follow logically from the KB.',
              'Agent Capabilities: Represent world states/actions, incorporate new percepts, deduce hidden world properties, deduce appropriate actions, and update internal representations (e.g., updating live history if died(melaku) is asserted).',
              'KR Languages: LISP and PROLOG are designed for building agent KBs (e.g., facts like female(azieb). age(azieb, 18). and rules like father(X,Y) :- male(X), parent(X,Y).).',
            ],
          },
          {
            heading: 'Syntax vs. Semantics',
            points: [
              'Syntax (Grammar): Physical rules determining which symbol configurations form valid sentences (e.g., every Prolog sentence ends with a full stop; x + 2 ≥ y is a sentence, while x2 + y > {} is not).',
              'Semantics (Meaning): Determines the facts in the world to which a sentence refers (truth value under an interpretation). Without semantics, a sentence is just a meaningless string of characters.',
              'Arithmetic Example: x + 2 ≥ y is true iff x + 2 is not less than y — true in a world where x=7, y=1, and false where x=0, y=6.',
            ],
          },
        ],
        codeSnippet: {
          title: 'PROLOG Knowledge Base Example (Azieb & Melaku)',
          code: `% Facts
female(azieb).   age(azieb, 18).
male(melaku).    age(melaku, 26).   married(azieb, melaku).
female(selam).   age(selam, 5).     parent(melaku, selam).   parent(azieb, selam).
male(solomon).   age(solomon, 1).   parent(melaku, solomon). parent(azieb, solomon).

% Rules
married(X, Y) :- married(Y, X).
father(X, Y)  :- male(X), parent(X, Y).
mother(X, Y)  :- female(X), parent(X, Y).
brother(X, Y) :- male(X), parent(Z, X), parent(Z, Y).
sister(X, Y)  :- female(X), parent(Z, X), parent(Z, Y).`,
        },
        keyTakeaways: [
          'KB agents follow the declarative Tell/Ask loop.',
          'Syntax = valid sentence structure; Semantics = truth meaning in a world.',
        ],
      },
      {
        id: 'propositional-logic-fundamentals',
        title: '4.2 Logic, Propositional Logic & Sentence Types',
        summary:
          'Types of logic, declarative propositions, Boolean connectives, operator precedence, and Validity vs. Satisfiability vs. Contradiction.',
        blocks: [
          {
            heading: 'Propositional (Boolean) Logic (PL)',
            points: [
              'Logic: Systematic study of principles of reasoning and general conditions of valid inference.',
              'Types of Logic (ordered by generality): Propositional Logic → First-Order Logic → Second-Order Logic.',
              'Proposition: A declarative sentence that is either TRUE or FALSE, but not both at the same time (interrogatives, imperatives, and exclamations are NOT statements). PL has NO quantifiers.',
              'PL Symbols: Logical constants (TRUE, FALSE), atomic propositional symbols (M, W, S), parentheses, and 5 logical connectives: ¬ / ~ (negation), ∧ (conjunction), ∨ (disjunction), ⇒ / → (implication), ⇔ / ↔ (bi-implication / equivalence).',
              'Literal: An atomic symbol (P) or a negated atomic symbol (~P).',
              'Connector Priority (Highest to Lowest): (1) Parenthesis, (2) Negation (¬), (3) Conjunction (∧), (4) Disjunction (∨), (5) Implication (⇒), (6) Bi-implication (⇔).',
            ],
          },
          {
            heading: 'Types of Sentences & Models',
            points: [
              'Valid (Tautology): True under ALL interpretations in ALL possible worlds (e.g., x > 4 ∨ x ≤ 4).',
              'Satisfiable: True in at least ONE interpretation in some world (e.g., x + 2 = 20). Every valid sentence is satisfiable.',
              'Unsatisfiable (Contradiction / Invalid): False under every interpretation (never true).',
              'Model: A world m in which a sentence α is true under an interpretation. M(α) is the set of all models of α. Entailment: KB ⊨ α iff M(KB) ⊆ M(α).',
            ],
          },
        ],
        tables: [
          {
            caption: 'Operator Precedence (Highest to Lowest)',
            headers: ['Priority', 'Operator / Construct', 'Symbol'],
            rows: [
              ['1 (Highest)', 'Parenthesis', '( ... )'],
              ['2', 'Negation', '¬ or ~'],
              ['3', 'Conjunction (AND)', '∧'],
              ['4', 'Disjunction (OR)', '∨'],
              ['5', 'Implication', '⇒ or →'],
              ['6 (Lowest)', 'Bi-implication (Equivalence)', '⇔ or ↔'],
            ],
          },
        ],
        keyTakeaways: [
          'Only declarative statements (True or False, not both) are propositions.',
          'Precedence order: ( ) > ¬ > ∧ > ∨ > ⇒ > ⇔.',
          'Valid = true in all models; Satisfiable = true in ≥ 1 model; Contradiction = true in 0 models.',
        ],
      },
      {
        id: 'entailment-inference-and-rules',
        title: '4.3 Entailment, Soundness, Completeness & Inference Rules',
        summary:
          'Semantic entailment (⊨) vs. syntactic derivation (⊢), soundness, completeness, the 7 inference rules, and Logical Equivalence.',
        blocks: [
          {
            heading: 'Entailment & Inference Properties',
            points: [
              'Entailment (KB ⊨ α, double turnstile): α is true in ALL worlds where KB is true (semantic relationship). Example: x + y = 4 entails 4 = x + y, but does NOT entail x = 2 and y = 2.',
              'Derivation (KB ⊢_i α, single turnstile): Inference procedure i syntactically derives α from KB.',
              'Soundness: Procedure i is sound if whenever KB ⊢_i α, then KB ⊨ α (never derives false conclusions from true premises). Record of a sound procedure is a proof.',
              'Completeness: Procedure i is complete if whenever KB ⊨ α, then KB ⊢_i α (can derive every entailed sentence).',
              'Counterexample for unsound inference: Inferring P from KB = {P → Q, Q} fails when P = False, Q = True (premises true, conclusion P false).',
            ],
          },
          {
            heading: 'Seven Sound Rules of Inference & Logical Equivalence',
            points: [
              '1. Modus Ponens (Implication Elimination): From (α ⇒ β) and α, infer β.',
              '2. And-Elimination: From (α ∧ β), infer α (or β).',
              '3. And-Introduction: From α and β, infer (α ∧ β).',
              '4. Or-Introduction: From α, infer (α ∨ β).',
              '5. Double Negation Elimination: From ¬¬α, infer α.',
              '6. Unit Resolution: From (α ∨ β) and ¬β, infer α.',
              '7. Resolution: From (α ∨ β) and (¬β ∨ γ), infer (α ∨ γ).',
              'Logical Equivalence: α ≡ β iff α ⊨ β and β ⊨ α (identical truth values in every possible world).',
            ],
          },
        ],
        keyTakeaways: [
          'Soundness: derives ONLY true consequences; Completeness: derives ALL true consequences.',
          'Modus Ponens removes ⇒; Unit Resolution resolves a clause with a single literal.',
        ],
      },
      {
        id: 'normal-forms-and-resolution',
        title: '4.4 Normal Forms (CNF, DNF, Horn) & Generalized Resolution',
        summary:
          'Clausal Form, Conjunctive Normal Form (CNF), Disjunctive Normal Form (DNF), Horn Form, step-by-step CNF conversion, and Direct vs. Refutation proofs.',
        blocks: [
          {
            heading: 'Four Standard Normal Forms',
            points: [
              '1. Clausal Normal Form: Disjunction of literals (e.g., ~P ∨ Q ∨ ~R). Negation allowed only directly before a symbol.',
              '2. Conjunctive Normal Form (CNF): Conjunction of clauses / disjunctions of literals, e.g., (A ∨ B) ∧ (C ∨ D). Basis for generalized resolution (complete for CNF). Every human-language PL sentence can be converted to CNF.',
              '3. Disjunctive Normal Form (DNF): Disjunction of conjunctions of literals, e.g., (A ∧ B) ∨ (C ∧ D).',
              '4. Horn Form: Conjunction of literals implies a single literal, e.g., (A ∧ B ∧ C ∧ D) ⇒ E. Basis for generalized Modus Ponens (complete for Horn KB, runs in polynomial time, though not all sentences fit Horn form).',
            ],
          },
          {
            heading: '5-Step Algorithm to Convert Any PL Formula to CNF',
            points: [
              'Step 1: Eliminate Bi-implication: (α ↔ β) ≡ (α → β) ∧ (β → α).',
              'Step 2: Eliminate Implication: (α → β) ≡ (~α ∨ β).',
              'Step 3: Push Negations Inwards (De Morgan’s Laws): ~(α ∧ β) ≡ (~α ∨ ~β); ~(α ∨ β) ≡ (~α ∧ ~β).',
              'Step 4: Eliminate Double Negations: ~~α ≡ α.',
              'Step 5: Distribute ∨ over ∧ (Push Disjunctions into Conjunctions): (α ∧ β) ∨ γ ≡ (α ∨ γ) ∧ (β ∨ γ).',
            ],
          },
          {
            heading: 'Generalized Resolution (Direct vs. Refutation)',
            points: [
              'Given two clauses A and B containing complementary literals P1 and ~P1, cancel them and take the disjunction of all remaining literals (the resolvent).',
              'Direct Proof: Resolve KB clauses until the target sentence α is derived.',
              'Indirect Proof (Proof by Refutation): Add ~α (negation of the goal) to the KB in clausal form, then resolve until reaching the empty clause {} (False / NIL), proving a contradiction so α must follow!',
            ],
          },
        ],
        codeSnippet: {
          title: 'Worked Example: Convert ((a → b) → c) to CNF',
          code: `1. Eliminate inner & outer implications:
   ((a → b) → c) ≡ (~a ∨ b) → c ≡ ~(~a ∨ b) ∨ c
2. Push negation inward (De Morgan):
   ≡ (~~a ∧ ~b) ∨ c
3. Eliminate double negation:
   ≡ (a ∧ ~b) ∨ c
4. Distribute ∨ over ∧:
   ≡ (a ∨ c) ∧ (~b ∨ c)   [CNF]`,
        },
        keyTakeaways: [
          'CNF = AND of ORs (complete with Resolution); Horn = polynomial-time inference with Modus Ponens.',
          'Refutation adds ~Goal to the KB and derives the empty clause {} (contradiction).',
        ],
      },
      {
        id: 'wumpus-world-and-complexity',
        title: '4.5 The Wumpus World & Complexity of Inference',
        summary:
          'Complete Wumpus World PEAS/environment specification, logical grid deduction, exponential complexity 2^n, and monotonicity.',
        blocks: [
          {
            heading: 'Wumpus World Rules, Performance & Environment',
            points: [
              'Goal: Move to the square holding Gold, grab it, and return to [1,1] to release it.',
              'Rules: Squares adjacent to Wumpus have Stench (S); squares adjacent to Pit have Breeze (B); Glitter (G) iff Gold is in the same square; Shooting kills Wumpus if facing it (uses the single arrow).',
              'Performance Measure: Grab gold = +1000; Death by pit or Wumpus = −1000; Shooting arrow = −10; Each other action = −1.',
              'Sensors (Percept 5-tuple): [Stench (Sij), Breeze (Bij), Glitter (Gij), Bump (Bu), Scream (Sc)].',
              'Actuators: Turn Left 90°, Turn Right 90°, Forward, Grab, Release, Shoot.',
              'Environment Properties: Partially Observable (local perception only), Deterministic (outcomes exact), Sequential (Non-episodic), Static (Wumpus & Pits never move), Discrete, Single-agent (Wumpus is treated as a natural feature).',
            ],
          },
          {
            heading: 'Grid Inference Example & Inference Complexity',
            points: [
              'At [1,1]: [¬S, ¬B, ¬G, ¬Bu, ¬Sc] → [1,2] and [2,1] are safe.',
              'At [1,2]: [S, ¬B, ¬G, ¬Bu, ¬Sc] → W13 ∨ W22 (Wumpus at [1,3] or [2,2]) and ¬P13 ∧ ¬P22 (no pit at [1,3] or [2,2]).',
              'At [2,1]: [¬S, B, ¬G, ¬Bu, ¬Sc] → ¬W21 ∧ ¬W22 (no Wumpus at [2,1] or [2,2]) and P31 ∨ P22 (Pit at [3,1] or [2,2]).',
              'Combining [1,2] & [2,1]: Square [2,2] has neither Wumpus nor Pit (safe!), and since ¬P22 & (P31 ∨ P22) → Pit MUST be at [3,1] (P31)!',
              'Complexity of Propositional Inference: Worst-case time using truth tables is exponential O(2^n) for n symbols. Inference rules minimize practical time and rely on Monotonicity: if KB1 ⊨ α, then (KB1 ∪ KB2) ⊨ α.',
            ],
          },
        ],
        keyTakeaways: [
          'Wumpus scores: +1000 Gold, −1000 Death, −10 Shoot, −1 Other actions.',
          'Wumpus World is Partially Observable, Deterministic, Sequential, Static, Discrete, Single-agent.',
          'Truth-table checking is O(2^n); Monotonicity means adding sentences never invalidates prior entailments.',
        ],
      },
    ],
  },
];
