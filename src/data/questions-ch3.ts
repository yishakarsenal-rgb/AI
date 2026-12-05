import {
  CalcQuestion,
  FillBlankQuestion,
  McqQuestion,
  TrueFalseQuestion,
} from './questions';

export const ch3TrueFalse: TrueFalseQuestion[] = [
  {
    id: 'ch3-tf-01',
    chapterId: 3,
    type: 'tf',
    topic: 'Problem-Solving Agents',
    question:
      'Simple reflex and model-based reflex agents are ideal for problem-solving by searching because they explicitly formulate goals.',
    answer: false,
    explanation:
      'Chapter 3 explicitly states that search agents are NOT reflex or model-based reflex agents; they are goal-based, utility-based, or learning agents.',
  },
  {
    id: 'ch3-tf-02',
    chapterId: 3,
    type: 'tf',
    topic: 'Formulation',
    question:
      'Goal formulation refers to understanding the agent’s objective based on the state description of the final environment.',
    answer: true,
    explanation:
      'Goal formulation defines the desired final state (e.g., [Clean, Clean, agent at any block] in the vacuum world).',
  },
  {
    id: 'ch3-tf-03',
    chapterId: 3,
    type: 'tf',
    topic: 'Problem Formulation',
    question:
      'A search algorithm takes a formulated problem as input and returns a solution in the form of an action or state sequence.',
    answer: true,
    explanation:
      'In the Formulate–Search–Execute cycle, the search algorithm outputs a sequence of actions (or states) leading to a goal state.',
  },
  {
    id: 'ch3-tf-04',
    chapterId: 3,
    type: 'tf',
    topic: 'Well-Defined Problems',
    question:
      'A step cost c(x, a, y) in a well-defined problem is assumed to be greater than or equal to zero (≥ 0).',
    answer: true,
    explanation:
      'Chapter 3 defines c(x, a, y) as the non-negative step cost (≥ 0) of applying action a at state x to reach state y.',
  },
  {
    id: 'ch3-tf-05',
    chapterId: 3,
    type: 'tf',
    topic: 'Ill-Defined Problems',
    question:
      'Cooking dinner and writing a term paper are examples of well-defined problems because all their goals and constraints are fixed in advance.',
    answer: false,
    explanation:
      'Cooking dinner and writing a term paper are given in Chapter 3 as examples of ill-defined problems where the goal cannot be precisely formulated.',
  },
  {
    id: 'ch3-tf-06',
    chapterId: 3,
    type: 'tf',
    topic: 'State Space Abstraction',
    question:
      'Real-world problems must be abstracted into a simpler state space because representing every real-world detail directly is absurdly complex.',
    answer: true,
    explanation:
      'Abstract states, abstract actions, and abstract solutions hide irrelevant real-world complexity so search becomes tractable.',
  },
  {
    id: 'ch3-tf-07',
    chapterId: 3,
    type: 'tf',
    topic: 'Types of Problems',
    question:
      'A single-state problem occurs when the environment is deterministic and fully observable, so the agent knows exactly which state it will be in.',
    answer: true,
    explanation:
      'In a single-state problem, the initial state and action effects are fully known, and the solution is a fixed action sequence.',
  },
  {
    id: 'ch3-tf-08',
    chapterId: 3,
    type: 'tf',
    topic: 'Types of Problems',
    question:
      'A sensorless (conformant) problem is also called a multi-state problem because the agent has no sensors to observe its current state.',
    answer: true,
    explanation:
      'Without observations, the agent reasons over a set of possible states (e.g., {1,2,...,8} in vacuum world) to find a guaranteed action sequence.',
  },
  {
    id: 'ch3-tf-09',
    chapterId: 3,
    type: 'tf',
    topic: 'Types of Problems',
    question:
      'In a contingency problem, the environment is deterministic and fully observable, so percepts never provide new information during execution.',
    answer: false,
    explanation:
      'Contingency problems occur in nondeterministic and/or partially observable environments where percepts provide new runtime information.',
  },
  {
    id: 'ch3-tf-10',
    chapterId: 3,
    type: 'tf',
    topic: 'Exploration Problem',
    question:
      'An exploration problem arises when the environment is partially observable and the state space itself is unknown (no map).',
    answer: true,
    explanation:
      'Chapter 3 notes that exploration problems involve an unknown state space where the agent must explore to discover states and actions.',
  },
  {
    id: 'ch3-tf-11',
    chapterId: 3,
    type: 'tf',
    topic: '8-Puzzle Complexity',
    question:
      'Finding an optimal (shortest) solution for the general n-puzzle family is NP-hard.',
    answer: true,
    explanation:
      'As noted on the 8-puzzle slide, solving the n-puzzle family optimally is NP-hard.',
  },
  {
    id: 'ch3-tf-12',
    chapterId: 3,
    type: 'tf',
    topic: 'States vs. Nodes',
    question:
      'A state and a search-tree node are identical data structures containing the exact same fields.',
    answer: false,
    explanation:
      'A state represents a physical configuration, whereas a node is a search-tree data structure containing state, parent node, action, depth, and costs.',
  },
  {
    id: 'ch3-tf-13',
    chapterId: 3,
    type: 'tf',
    topic: 'Repeated States',
    question:
      'Failure to detect repeated states in tree search can turn a linear problem into an exponential one.',
    answer: true,
    explanation:
      'Graph search prevents re-expanding repeated states using a closed list; without it, cycles and redundant paths cause exponential blowup.',
  },
  {
    id: 'ch3-tf-14',
    chapterId: 3,
    type: 'tf',
    topic: 'Breadth-First Search',
    question:
      'Breadth-First Search (BFS) implements its fringe as a LIFO stack so that newly generated successors are placed at the front.',
    answer: false,
    explanation:
      'BFS uses a FIFO queue (new successors go at the end). Depth-First Search (DFS) uses a LIFO stack.',
  },
  {
    id: 'ch3-tf-15',
    chapterId: 3,
    type: 'tf',
    topic: 'Breadth-First Search',
    question:
      'For Breadth-First Search, space complexity (memory) is a bigger practical problem than time complexity.',
    answer: true,
    explanation:
      'BFS keeps O(b^d) / O(b^(d+1)) nodes in memory simultaneously, making memory exhaustion its primary limitation.',
  },
  {
    id: 'ch3-tf-16',
    chapterId: 3,
    type: 'tf',
    topic: 'Depth-First Search',
    question:
      'Depth-First Search (DFS) is always complete and optimal even in infinite-depth state spaces.',
    answer: false,
    explanation:
      'DFS is neither optimal nor complete in infinite-depth spaces or spaces with loops without cycle checking.',
  },
  {
    id: 'ch3-tf-17',
    chapterId: 3,
    type: 'tf',
    topic: 'Depth-First Search',
    question:
      'The space complexity of Depth-First Search is linear, O(bm), where b is the branching factor and m is the maximum depth.',
    answer: true,
    explanation:
      'DFS only needs to store a single path from the root to a leaf plus unexpanded siblings at each level, requiring O(bm) memory.',
  },
  {
    id: 'ch3-tf-18',
    chapterId: 3,
    type: 'tf',
    topic: 'Depth-Limited Search',
    question:
      'Depth-Limited Search returns "cutoff" when it hits the depth limit l < m without finding a solution, distinguishing it from "failure".',
    answer: true,
    explanation:
      'DLS returns "cutoff" if the limit l < m stopped exploration (a solution might still exist deeper), and "failure" if no states remain.',
  },
  {
    id: 'ch3-tf-19',
    chapterId: 3,
    type: 'tf',
    topic: 'Iterative Deepening Search',
    question:
      'Iterative Deepening Search (IDS) achieves completeness and optimality (for unit step costs) while maintaining O(bd) linear space complexity.',
    answer: true,
    explanation:
      'IDS combines the completeness/optimality of BFS with the linear O(bd) space efficiency of DFS.',
  },
  {
    id: 'ch3-tf-20',
    chapterId: 3,
    type: 'tf',
    topic: 'Uniform-Cost Search',
    question:
      'Uniform-Cost Search is equivalent to Breadth-First Search when all step costs are equal.',
    answer: true,
    explanation:
      'When every step has the same constant cost, expanding by lowest path cost g(n) expands nodes level by level just like BFS.',
  },
  {
    id: 'ch3-tf-21',
    chapterId: 3,
    type: 'tf',
    topic: 'Bidirectional Search',
    question:
      'Bidirectional search runs two simultaneous searches—one forward from the initial state and one backward from the goal—stopping when they meet.',
    answer: true,
    explanation:
      'Bidirectional search reconstructs the path from the intersection point, and is efficient when there are only one or two goal states.',
  },
  {
    id: 'ch3-tf-22',
    chapterId: 3,
    type: 'tf',
    topic: 'Greedy Best-First Search',
    question:
      'Greedy Best-First Search uses f(n) = h(n) and is guaranteed to find the optimal (least-cost) solution.',
    answer: false,
    explanation:
      'Greedy Best-First Search ignores path cost g(n) and only minimizes h(n); therefore it is NOT optimal.',
  },
  {
    id: 'ch3-tf-23',
    chapterId: 3,
    type: 'tf',
    topic: 'Admissible Heuristics',
    question:
      'A heuristic h(n) is admissible if it never overestimates the true minimum cost h*(n) to reach the goal from n.',
    answer: true,
    explanation:
      'Admissibility means h(n) ≤ h*(n) for every node n (optimistic), such as straight-line distance hSLD(n).',
  },
  {
    id: 'ch3-tf-24',
    chapterId: 3,
    type: 'tf',
    topic: 'Heuristic Dominance',
    question:
      'If two admissible heuristics satisfy h2(n) ≥ h1(n) for all n, then h1 dominates h2 and is better for A* search.',
    answer: false,
    explanation:
      'h2 dominates h1 when h2(n) ≥ h1(n) for all n, making h2 better because it is closer to the true cost h*(n) and expands fewer nodes.',
  },
  {
    id: 'ch3-tf-25',
    chapterId: 3,
    type: 'tf',
    topic: 'Memory-Bounded Search',
    question:
      'In Iterative Deepening A* (IDA*), the cutoff threshold at each iteration is the f-value rather than the tree depth.',
    answer: true,
    explanation:
      'IDA* sets f-limit initially to f(root) and updates it in each iteration to the minimum visited f-value that exceeded the previous limit.',
  },
  {
    id: 'ch3-tf-26',
    chapterId: 3,
    type: 'tf',
    topic: 'Hill-Climbing',
    question:
      'Standard Hill-Climbing search is guaranteed to find the global maximum regardless of its initial state.',
    answer: false,
    explanation:
      'Hill-climbing depends heavily on the initial state and can get trapped in local maxima, plateaux, or ridges.',
  },
  {
    id: 'ch3-tf-27',
    chapterId: 3,
    type: 'tf',
    topic: 'Simulated Annealing',
    question:
      'Simulated Annealing escapes local maxima by occasionally accepting worse moves with probability e^(ΔE / T) and gradually lowering temperature T.',
    answer: true,
    explanation:
      'As T decreases slowly enough, the probability of bad moves drops and Simulated Annealing approaches a global optimum.',
  },
  {
    id: 'ch3-tf-28',
    chapterId: 3,
    type: 'tf',
    topic: 'Genetic Algorithms',
    question:
      'In Genetic Algorithms, the mutation operator maintains population diversity and helps prevent premature convergence.',
    answer: true,
    explanation:
      'Mutation randomly flips bits with low probability to preserve genetic diversity and avoid getting stuck at local optima.',
  },
  {
    id: 'ch3-tf-29',
    chapterId: 3,
    type: 'tf',
    topic: 'Alpha-Beta Pruning',
    question:
      'Alpha-beta pruning can change the final root Minimax value if too many subtrees are pruned.',
    answer: false,
    explanation:
      'A fundamental property of alpha-beta pruning is that it NEVER affects the final Minimax result; it only avoids exploring provably irrelevant branches.',
  },
  {
    id: 'ch3-tf-30',
    chapterId: 3,
    type: 'tf',
    topic: 'Alpha-Beta Pruning',
    question:
      'With perfect move ordering, Alpha-Beta pruning reduces the time complexity of Minimax from O(b^m) to O(b^(m/2)).',
    answer: true,
    explanation:
      'Cutting the effective exponent in half doubles the depth that can be searched in the same amount of time.',
  },
];

export const ch3Mcq: McqQuestion[] = [
  {
    id: 'ch3-mcq-01',
    chapterId: 3,
    type: 'mcq',
    topic: 'Problem-Solving Agents',
    question: 'Which types of intelligent agents can solve problems by searching?',
    options: [
      'Simple reflex and model-based reflex agents',
      'Goal-based, utility-based, or learning agents',
      'Table-driven agents only',
      'Purely reactive hardware agents without goals',
    ],
    correctIndex: 1,
    explanation:
      'Searching requires a target/goal and sequential state planning, which belongs to goal-based, utility-based, or learning agents.',
  },
  {
    id: 'ch3-mcq-02',
    chapterId: 3,
    type: 'mcq',
    topic: 'Formulation',
    question: 'What is the correct high-level execution cycle of a problem-solving agent?',
    options: [
      'Execute → Search → Formulate',
      'Search → Execute → Formulate',
      'Formulate → Search → Execute',
      'Sense → Table Lookup → Reset',
    ],
    correctIndex: 2,
    explanation:
      'The general search algorithm follows Formulate (goal & problem) → Search (for action sequence) → Execute (actions step by step).',
  },
  {
    id: 'ch3-mcq-03',
    chapterId: 3,
    type: 'mcq',
    topic: 'Well-Defined Problems',
    question: 'Which four items formally define a well-defined search problem?',
    options: [
      'Sensors, actuators, utility, and percepts',
      'Initial state, successor function S(x), goal test, and path cost/constraints',
      'Heuristic function, closed list, open list, and depth limit',
      'Population, crossover, mutation, and fitness score',
    ],
    correctIndex: 1,
    explanation:
      'A well-defined problem consists of an initial state, successor function S(x), goal test (explicit or implicit), and path cost/constraints.',
  },
  {
    id: 'ch3-mcq-04',
    chapterId: 3,
    type: 'mcq',
    topic: 'Problem Types',
    question:
      'If an agent operates in a deterministic, fully observable environment and knows its exact starting state, what type of problem is it facing?',
    options: [
      'Single-state problem',
      'Sensorless (conformant) problem',
      'Contingency problem',
      'Exploration problem',
    ],
    correctIndex: 0,
    explanation:
      'Deterministic + fully observable = single-state problem, where the solution is a fixed sequence of actions.',
  },
  {
    id: 'ch3-mcq-05',
    chapterId: 3,
    type: 'mcq',
    topic: 'Vacuum World',
    question:
      'In the sensorless vacuum world (initial belief state {1,2,3,4,5,6,7,8}), which action sequence is guaranteed to clean both squares?',
    options: [
      '[Right, Suck]',
      '[Suck, Left]',
      '[Right, Suck, Left, Suck]',
      '[Right, if dirt then Suck]',
    ],
    correctIndex: 2,
    explanation:
      'Moving Right puts the agent in {2,4,6,8}; Suck cleans the right square; Left moves to {1,3,5,7}; Suck cleans the left square.',
  },
  {
    id: 'ch3-mcq-06',
    chapterId: 3,
    type: 'mcq',
    topic: 'Contingency Problem',
    question:
      'In the vacuum world with nondeterminism ("Suck" might dirty a clean carpet) and percept [L, Clean], what kind of solution is required?',
    options: [
      'A fixed single-state sequence [Right, Suck]',
      'A conditional contingency plan: [Right, if dirt then Suck]',
      'An exhaustive 8-state lookup table',
      'Random-restart hill climbing',
    ],
    correctIndex: 1,
    explanation:
      'Contingency problems require branching/conditional plans that inspect percepts during execution, such as [Right, if dirt then Suck].',
  },
  {
    id: 'ch3-mcq-07',
    chapterId: 3,
    type: 'mcq',
    topic: '3 Cats & 3 Mice Puzzle',
    question:
      'In the 3 Cats and 3 Mice puzzle, which constraint makes a state or action illegal?',
    options: [
      'Having more than 1 animal in the boat',
      'Having fewer cats than mice on either bank',
      'Having more cats than mice (#mice < #cats) on any side with mice present',
      'Moving the boat back from right to left',
    ],
    correctIndex: 2,
    explanation:
      'If cats outnumber mice at any time on a bank where mice are present, the cats eat the mice.',
  },
  {
    id: 'ch3-mcq-08',
    chapterId: 3,
    type: 'mcq',
    topic: 'Colored Block World',
    question:
      'In the Colored Block World (Red & Green boxes), what does the special "Flip" action do?',
    options: [
      'Moves the robot from left container to right container',
      'Picks up the bottom box directly',
      'Inverts the vertical arrangement of two stacked boxes regardless of robot location',
      'Empties both containers simultaneously',
    ],
    correctIndex: 2,
    explanation:
      'Chapter 3 defines Flip as a miraculous action that inverts two stacked boxes regardless of where the robot is located.',
  },
  {
    id: 'ch3-mcq-09',
    chapterId: 3,
    type: 'mcq',
    topic: 'Search Tree Nodes',
    question: 'Which of the following is NOT stored inside a search tree Node data structure?',
    options: [
      'State and Parent node',
      'Action and Depth',
      'Path/evaluation cost(s) like g(n), h(n), f(n)',
      'The complete list of all future terminal leaf utilities',
    ],
    correctIndex: 3,
    explanation:
      'A search node stores: state, parent node, action, depth, and costs (g, h, f).',
  },
  {
    id: 'ch3-mcq-10',
    chapterId: 3,
    type: 'mcq',
    topic: 'Complexity Parameters',
    question: 'In search strategy analysis, what do the parameters b, d, and m represent?',
    options: [
      'b = depth, d = branching factor, m = memory limit',
      'b = maximum branching factor, d = depth of least-cost solution, m = maximum depth of state space',
      'b = best heuristic, d = distance cost, m = minimum step cost',
      'b = breadth, d = diameter, m = minimax ply',
    ],
    correctIndex: 1,
    explanation:
      'b is the maximum branching factor, d is the depth of the shallowest/least-cost solution, and m is the maximum depth of the state space (possibly ∞).',
  },
  {
    id: 'ch3-mcq-11',
    chapterId: 3,
    type: 'mcq',
    topic: 'Uninformed vs. Informed',
    question: 'What defines an uninformed (blind) search strategy?',
    options: [
      'It uses domain-specific straight-line distance heuristics',
      'It uses only the information available in the problem definition, with no estimate of distance/cost to the goal',
      'It always expands the node with the lowest f(n) = g(n) + h(n)',
      'It starts from the goal and ignores the initial state',
    ],
    correctIndex: 1,
    explanation:
      'Uninformed search strategies can recognize a goal state when reached, but have no heuristic clue about how close non-goal states are.',
  },
  {
    id: 'ch3-mcq-12',
    chapterId: 3,
    type: 'mcq',
    topic: 'Breadth-First Search',
    question: 'Which statement accurately describes Breadth-First Search (BFS)?',
    options: [
      'Expands deepest unexpanded node; space O(bm)',
      'Expands shallowest unexpanded node using a FIFO queue; complete if b is finite',
      'Expands node with highest h(n); incomplete',
      'Expands node with lowest g(n) only when step costs vary randomly',
    ],
    correctIndex: 1,
    explanation:
      'BFS expands the shallowest unexpanded node via a FIFO queue, is complete for finite b, and is optimal when step cost is constant.',
  },
  {
    id: 'ch3-mcq-13',
    chapterId: 3,
    type: 'mcq',
    topic: 'Uniform-Cost Search',
    question: 'Under what condition is Uniform-Cost Search guaranteed to find the cheapest solution?',
    options: [
      'Step costs can be negative as long as the graph is finite',
      'Path cost never decreases along a path: g(successor(n)) ≥ g(n) for every node n (step costs ≥ ε > 0)',
      'All heuristics overestimate the true cost',
      'The depth limit l is set to 1',
    ],
    correctIndex: 1,
    explanation:
      'UCS expands nodes in increasing order of g(n) and is complete and optimal if step costs are bounded below by ε > 0.',
  },
  {
    id: 'ch3-mcq-14',
    chapterId: 3,
    type: 'mcq',
    topic: 'Uniform-Cost Search',
    question: 'What are the worst-case time and space complexities of Uniform-Cost Search?',
    options: [
      'O(bm) and O(b)',
      'O(b^d) and O(bd)',
      'O(b^⌈C*/ε⌉) for both time and space',
      'O(b^(m/2)) for both time and space',
    ],
    correctIndex: 2,
    explanation:
      'UCS explores all nodes with g(n) ≤ C*, giving worst-case time and space O(b^⌈C*/ε⌉) where C* is optimal cost and ε is min step cost.',
  },
  {
    id: 'ch3-mcq-15',
    chapterId: 3,
    type: 'mcq',
    topic: 'Depth-First Search',
    question: 'What is the main advantage of Depth-First Search (DFS) over Breadth-First Search?',
    options: [
      'DFS always finds the shortest path',
      'DFS is complete even in infinite trees',
      'DFS requires only linear memory O(bm) instead of exponential memory',
      'DFS runs in O(d) time in all cases',
    ],
    correctIndex: 2,
    explanation:
      'DFS has linear space complexity O(bm), whereas BFS stores exponential O(b^d) / O(b^(d+1)) nodes in memory.',
  },
  {
    id: 'ch3-mcq-16',
    chapterId: 3,
    type: 'mcq',
    topic: 'Depth-Limited Search',
    question: 'What happens in Depth-Limited Search (DLS) if all goal states lie at depth greater than the limit l?',
    options: [
      'It automatically doubles l until the goal is found',
      'It fails to find a solution (returns cutoff when l < m)',
      'It switches to a FIFO queue',
      'It returns the optimal solution anyway',
    ],
    correctIndex: 1,
    explanation:
      'DLS truncates all nodes beyond depth l, so it is incomplete whenever all solutions reside deeper than l.',
  },
  {
    id: 'ch3-mcq-17',
    chapterId: 3,
    type: 'mcq',
    topic: 'Iterative Deepening Search',
    question: 'Why does Iterative Deepening Search (IDS) repeat shallow levels yet still remain efficient?',
    options: [
      'Because most nodes in a search tree are at the bottom level, so re-expanding upper levels adds small overhead while keeping space O(bd)',
      'Because it caches every node in a hash table using O(b^d) memory',
      'Because it skips depths 0, 1, and 2 automatically',
      'Because it uses a priority queue ordered by h(n)',
    ],
    correctIndex: 0,
    explanation:
      'In exponential trees, the bottom level d dominates the node count; IDS achieves O(b^d) time and O(bd) space while remaining complete and optimal (unit cost).',
  },
  {
    id: 'ch3-mcq-18',
    chapterId: 3,
    type: 'mcq',
    topic: 'Graph Search',
    question: 'What distinguishes GRAPH-SEARCH from TREE-SEARCH in the lecture pseudocode?',
    options: [
      'GRAPH-SEARCH uses a closed set to track expanded states and skips states already in closed',
      'GRAPH-SEARCH never uses a fringe',
      'GRAPH-SEARCH can only run on trees without cycles',
      'GRAPH-SEARCH removes the goal test',
    ],
    correctIndex: 0,
    explanation:
      'GRAPH-SEARCH maintains a closed set and only expands a node if STATE[node] is not already in closed.',
  },
  {
    id: 'ch3-mcq-19',
    chapterId: 3,
    type: 'mcq',
    topic: 'Bidirectional Search',
    question: 'When is Bidirectional Search particularly efficient?',
    options: [
      'When there are infinitely many goal states',
      'When there are only one or two well-defined goal states so backward search is feasible',
      'When the step costs are unknown',
      'When the state space is a 2-player game with an adversary',
    ],
    correctIndex: 1,
    explanation:
      'Chapter 3 notes Bidirectional search is efficient when there are very limited (one or two) goal states in the search space.',
  },
  {
    id: 'ch3-mcq-20',
    chapterId: 3,
    type: 'mcq',
    topic: 'Best-First Search',
    question: 'How does Best-First Search order nodes in the fringe?',
    options: [
      'Strictly by insertion order (FIFO)',
      'Strictly by depth descending (LIFO)',
      'In increasing order of cost evaluation function f(n) (decreasing desirability)',
      'Randomly at every iteration',
    ],
    correctIndex: 2,
    explanation:
      'Best-First Search orders the fringe by an evaluation function f(n) estimating desirability and expands the best (lowest-cost) node first.',
  },
  {
    id: 'ch3-mcq-21',
    chapterId: 3,
    type: 'mcq',
    topic: 'Greedy Best-First Search',
    question: 'What evaluation function does Greedy Best-First Search use?',
    options: [
      'f(n) = g(n)',
      'f(n) = h(n)',
      'f(n) = g(n) + h(n)',
      'f(n) = g(n) - h(n)',
    ],
    correctIndex: 1,
    explanation:
      'Greedy Best-First Search uses f(n) = h(n), expanding the node that appears closest to the goal.',
  },
  {
    id: 'ch3-mcq-22',
    chapterId: 3,
    type: 'mcq',
    topic: 'Greedy Best-First Search',
    question: 'What are the completeness and optimality properties of Greedy Best-First Search?',
    options: [
      'Complete and Optimal',
      'Complete (with loop/repetition control) and Not Optimal',
      'Incomplete even in finite graphs and Optimal',
      'Time O(d) and Space O(bd)',
    ],
    correctIndex: 1,
    explanation:
      'Greedy Best-First Search is complete only if repeated states are controlled (otherwise it can loop), takes O(b^m) time/space worst-case, and is NOT optimal.',
  },
  {
    id: 'ch3-mcq-23',
    chapterId: 3,
    type: 'mcq',
    topic: 'A* Search',
    question: 'In A* search, what does f(n) = g(n) + h(n) represent?',
    options: [
      'The depth of node n plus branching factor b',
      'The estimated total cost of the cheapest solution path passing through node n',
      'The heuristic cost minus the path cost so far',
      'The maximum utility value of a game tree',
    ],
    correctIndex: 1,
    explanation:
      'g(n) is the actual cost from start to n, and h(n) is the estimated cost from n to goal, so f(n) estimates total path cost through n.',
  },
  {
    id: 'ch3-mcq-24',
    chapterId: 3,
    type: 'mcq',
    topic: 'Admissible Heuristics',
    question: 'Why is straight-line distance hSLD(n) an admissible heuristic for road-map navigation?',
    options: [
      'Because a straight line is never longer than the actual road path between two cities',
      'Because straight-line distance always overestimates road distance',
      'Because it equals g(n) at every node',
      'Because it ignores the goal city',
    ],
    correctIndex: 0,
    explanation:
      'Straight-line distance never overestimates actual road travel distance, satisfying h(n) ≤ h*(n).',
  },
  {
    id: 'ch3-mcq-25',
    chapterId: 3,
    type: 'mcq',
    topic: 'A* Optimality Proof',
    question:
      'In the proof of A* optimality (Tree-Search), why can A* never expand a suboptimal goal G2 before node n on an optimal path?',
    options: [
      'Because h(G2) > 0',
      'Because f(n) ≤ f* < g(G2) = f(G2), contradicting f(n) ≥ f(G2)',
      'Because A* always uses depth-first search',
      'Because G2 is deleted when memory is full',
    ],
    correctIndex: 1,
    explanation:
      'Since h is admissible, f(n) = g(n)+h(n) ≤ g(n)+h*(n) = f* < g(G2) = f(G2), so n has strictly smaller f-value than G2.',
  },
  {
    id: 'ch3-mcq-26',
    chapterId: 3,
    type: 'mcq',
    topic: '8-Puzzle Heuristics',
    question: 'Between h1 (number of misplaced tiles) and h2 (total Manhattan distance) in the 8-puzzle, which statement is true?',
    options: [
      'h1 dominates h2 because h1 ≤ h2',
      'Neither h1 nor h2 is admissible',
      'h2 dominates h1 because h2(n) ≥ h1(n) for all n and both are admissible',
      'h2 is inadmissible because tiles can jump over each other',
    ],
    correctIndex: 2,
    explanation:
      'Every misplaced tile must move at least 1 step, so Manhattan distance h2(n) ≥ h1(n) while still never overestimating; thus h2 dominates h1.',
  },
  {
    id: 'ch3-mcq-27',
    chapterId: 3,
    type: 'mcq',
    topic: 'Properties of A*',
    question: 'What is the main practical limitation of standard A* search?',
    options: [
      'It is not optimal when heuristics are admissible',
      'It keeps all generated nodes in memory, giving exponential space complexity O(b^m)',
      'It cannot use path cost g(n)',
      'It only works for 2-player games',
    ],
    correctIndex: 1,
    explanation:
      'Like BFS, standard A* keeps all nodes in memory (exponential O(b^m)), motivating memory-bounded variants IDA* and SMA*.',
  },
  {
    id: 'ch3-mcq-28',
    chapterId: 3,
    type: 'mcq',
    topic: 'IDA* Search',
    question: 'In IDA*, how is the f-limit updated after an unsuccessful contour iteration?',
    options: [
      'It is doubled automatically',
      'It is incremented by 1',
      'It is set to the minimum f-value among visited nodes whose f-value exceeded the previous f-limit',
      'It is reset to 0',
    ],
    correctIndex: 2,
    explanation:
      'F_CONTOUR_SEARCH tracks next-f = MIN(next-f, new-f) for nodes exceeding f-limit and uses that minimum as the next contour limit.',
  },
  {
    id: 'ch3-mcq-29',
    chapterId: 3,
    type: 'mcq',
    topic: 'IDA* Complexity',
    question:
      'If A* expands N nodes in a complex domain where each new f-contour adds only one extra node, what is IDA*’s worst-case node expansions?',
    options: [
      'O(log N)',
      'O(N)',
      'O(N²)',
      'O(2^N)',
    ],
    correctIndex: 2,
    explanation:
      'Re-expanding 1 + 2 + ... + N nodes yields O(N²) total expansions in the worst case.',
  },
  {
    id: 'ch3-mcq-30',
    chapterId: 3,
    type: 'mcq',
    topic: 'SMA* Search',
    question: 'When memory becomes full in Simplified Memory-Bounded A* (SMA*), which node is deleted from the queue?',
    options: [
      'The deepest, lowest f-cost node',
      'The shallowest, highest f-cost node',
      'The root node',
      'A random leaf node',
    ],
    correctIndex: 1,
    explanation:
      'SMA* deletes the shallowest, highest f-cost node in the queue and backs up its f-value to its parent if necessary.',
  },
  {
    id: 'ch3-mcq-31',
    chapterId: 3,
    type: 'mcq',
    topic: 'Local Search',
    question: 'When are Iterative Improvement (Local Search) algorithms most appropriate?',
    options: [
      'When the sequence of intermediate steps is more important than the final state',
      'When only the final goal configuration matters and the path to reach it is irrelevant (e.g., n-queens)',
      'When the state space is unknown and unobservable',
      'When playing a 2-player zero-sum game',
    ],
    correctIndex: 1,
    explanation:
      'Local search keeps only a current complete configuration and optimizes it when the path itself is irrelevant.',
  },
  {
    id: 'ch3-mcq-32',
    chapterId: 3,
    type: 'mcq',
    topic: 'Hill-Climbing Pitfalls',
    question: 'Which three terrain features cause standard Hill-Climbing search to get stuck or stall?',
    options: [
      'Global maxima, leaf nodes, and roots',
      'Local maxima, plateaux (flat local maxima/shoulders), and ridges',
      'Admissible heuristics, FIFO queues, and cutoffs',
      'Crossovers, mutations, and alpha cutoffs',
    ],
    correctIndex: 1,
    explanation:
      'Hill-climbing suffers from local maxima, plateaux (random walk on flat regions), and ridges (side-to-side oscillation).',
  },
  {
    id: 'ch3-mcq-33',
    chapterId: 3,
    type: 'mcq',
    topic: 'Hill-Climbing Improvement',
    question: 'How does Random-Restart Hill-Climbing overcome local maxima?',
    options: [
      'By running hill-climbing N times from randomly chosen initial states and keeping the best result',
      'By switching to Breadth-First Search after 1 step',
      'By deleting the objective function',
      'By using alpha-beta pruning',
    ],
    correctIndex: 0,
    explanation:
      'Random-restart hill-climbing repeats hill-climbing from different random starting states and retains the best solution found.',
  },
  {
    id: 'ch3-mcq-34',
    chapterId: 3,
    type: 'mcq',
    topic: 'Local Beam Search',
    question: 'How does Local Beam Search differ from running k independent random-restart hill-climbers?',
    options: [
      'It only tracks 1 state at a time',
      'It generates successors of all k current states and selects the top k best successors from the combined pool',
      'It uses genetic crossover between pairs of states',
      'It always accepts worse states with probability 1',
    ],
    correctIndex: 1,
    explanation:
      'Local Beam Search pools all successors of the k current states and picks the globally best k states at each iteration.',
  },
  {
    id: 'ch3-mcq-35',
    chapterId: 3,
    type: 'mcq',
    topic: 'Genetic Algorithms',
    question: 'Who is recognized as the inventor ("father") of the original Genetic Algorithm in the early 1970s?',
    options: [
      'Alan Turing',
      'John Holland',
      'Herbert Simon',
      'John McCarthy',
    ],
    correctIndex: 1,
    explanation:
      'Chapter 3 notes that John Holland invented the original Genetic Algorithm in the early 1970s.',
  },
  {
    id: 'ch3-mcq-36',
    chapterId: 3,
    type: 'mcq',
    topic: 'Genetic Algorithms',
    question: 'Which operator is described in Chapter 3 as the prime distinguishing factor of Genetic Algorithms over other optimization techniques?',
    options: [
      'Selection operator',
      'Crossover operator',
      'Mutation operator',
      'Depth-cutoff operator',
    ],
    correctIndex: 1,
    explanation:
      'Crossover (recombining bit segments from two fit parents) is highlighted as the prime distinguishing factor of GAs.',
  },
  {
    id: 'ch3-mcq-37',
    chapterId: 3,
    type: 'mcq',
    topic: 'Game Playing',
    question: 'What are the four formal components of a 2-player deterministic game?',
    options: [
      'Initial state, operators (legal moves), terminal test, and utility (payoff) function',
      'Sensors, actuators, performance, and environment',
      'Population, genes, fitness, and mutation',
      'Admissibility, dominance, fringe, and closed list',
    ],
    correctIndex: 0,
    explanation:
      'Game playing specifies initial state (including whose turn), legal operators, terminal test, and a utility/payoff function.',
  },
  {
    id: 'ch3-mcq-38',
    chapterId: 3,
    type: 'mcq',
    topic: 'Minimax Algorithm',
    question: 'What are the time and space complexities of the standard Minimax algorithm?',
    options: [
      'Time O(bm), Space O(b^m)',
      'Time O(b^m), Space O(bm)',
      'Time O(b^(m/2)), Space O(b^d)',
      'Time O(bd), Space O(bd)',
    ],
    correctIndex: 1,
    explanation:
      'Minimax explores the full game tree depth-first, taking O(b^m) time and O(bm) space.',
  },
  {
    id: 'ch3-mcq-39',
    chapterId: 3,
    type: 'mcq',
    topic: 'Alpha-Beta Pruning',
    question: 'In Alpha-Beta pruning, what do α (alpha) and β (beta) represent?',
    options: [
      'α = worst score for MIN; β = depth of tree',
      'α = best (highest) value guaranteed for MAX so far; β = best (lowest) value MIN can force so far',
      'α = branching factor; β = minimum step cost',
      'α = crossover rate; β = mutation rate',
    ],
    correctIndex: 1,
    explanation:
      'α is the highest-value choice guaranteed for MAX along the path; β is the lowest-value choice guaranteed for MIN along the path.',
  },
  {
    id: 'ch3-mcq-40',
    chapterId: 3,
    type: 'mcq',
    topic: 'Alpha-Beta Pruning',
    question: 'Inside MIN-VALUE(state, α, β), when does alpha-beta pruning occur?',
    options: [
      'When v ≥ β',
      'When v ≤ α',
      'When α = −∞',
      'When TERMINAL-TEST is false',
    ],
    correctIndex: 1,
    explanation:
      'In MIN-VALUE, if v ≤ α, MAX already has a better option (α) elsewhere and will never choose this branch, so MIN prunes and returns v.',
  },
];

export const ch3FillBlank: FillBlankQuestion[] = [
  {
    id: 'ch3-fill-01',
    chapterId: 3,
    type: 'fill',
    topic: 'Problem Types',
    question:
      'A problem in a non-observable environment where the agent has no sensors and reasons over a set of possible states is called a _____ (or conformant) problem.',
    answer: 'sensorless',
    acceptedAnswers: ['sensorless problem', 'multi-state', 'multi state', 'conformant'],
    explanation:
      'Sensorless (conformant / multi-state) problems require a single action sequence that succeeds regardless of which state the agent starts in.',
  },
  {
    id: 'ch3-fill-02',
    chapterId: 3,
    type: 'fill',
    topic: 'Breadth-First Search',
    question:
      'Breadth-First Search implements its fringe (open list) as a _____ queue so that newly generated successors go at the end.',
    answer: 'FIFO',
    acceptedAnswers: ['first-in first-out', 'first in first out'],
    explanation:
      'FIFO (First-In, First-Out) ensures the shallowest unexpanded nodes are always expanded before deeper ones.',
  },
  {
    id: 'ch3-fill-03',
    chapterId: 3,
    type: 'fill',
    topic: 'Depth-First Search',
    question:
      'Depth-First Search implements its fringe as a _____ stack, putting new successors at the front.',
    answer: 'LIFO',
    acceptedAnswers: ['last-in first-out', 'last in first out'],
    explanation:
      'LIFO (Last-In, First-Out) causes DFS to always expand the deepest unexpanded node next.',
  },
  {
    id: 'ch3-fill-04',
    chapterId: 3,
    type: 'fill',
    topic: 'Depth-Limited Search',
    question:
      'When Depth-Limited Search reaches the depth limit l < m without finding a goal, it returns the special value _____.',
    answer: 'cutoff',
    acceptedAnswers: ['cut off', 'cut-off'],
    explanation:
      'DLS returns "cutoff" when stopped by the depth limit l < m, and "failure" if no solution exists in the finite space.',
  },
  {
    id: 'ch3-fill-05',
    chapterId: 3,
    type: 'fill',
    topic: 'Graph Search',
    question:
      'To avoid expanding repeated states in Graph Search, already-expanded states are stored in the _____ list (set).',
    answer: 'closed',
    acceptedAnswers: ['closed list', 'closed set', 'explored'],
    explanation:
      'GRAPH-SEARCH maintains a closed set so states already expanded are skipped.',
  },
  {
    id: 'ch3-fill-06',
    chapterId: 3,
    type: 'fill',
    topic: 'Admissible Heuristics',
    question:
      'A heuristic h(n) that never overestimates the true minimum cost h*(n) to reach the goal is called _____.',
    answer: 'admissible',
    acceptedAnswers: ['admissible heuristic'],
    explanation:
      'Admissibility (h(n) ≤ h*(n)) guarantees A* TREE-SEARCH finds an optimal solution.',
  },
  {
    id: 'ch3-fill-07',
    chapterId: 3,
    type: 'fill',
    topic: '8-Puzzle Heuristics',
    question:
      'In the 8-puzzle, the heuristic h2(n) that sums the horizontal and vertical distances of each tile from its goal position is called the _____ distance.',
    answer: 'Manhattan',
    acceptedAnswers: ['manhattan distance', 'city block', 'city-block', 'city cap'],
    explanation:
      'Manhattan distance (also called city-block / city-cap distance in the lecture slides) dominates misplaced tiles h1.',
  },
  {
    id: 'ch3-fill-08',
    chapterId: 3,
    type: 'fill',
    topic: 'Hill-Climbing',
    question:
      'When the evaluation function measures cost rather than quality, Hill-Climbing is also known as _____ Descent.',
    answer: 'Gradient',
    acceptedAnswers: ['gradient descent'],
    explanation:
      'Chapter 3 notes that Hill-Climbing is called Gradient Descent when minimizing a cost function instead of maximizing quality.',
  },
  {
    id: 'ch3-fill-09',
    chapterId: 3,
    type: 'fill',
    topic: 'Genetic Algorithms',
    question:
      'In Genetic Algorithms, a single candidate solution encoded as a string of variables (genes) is called a _____.',
    answer: 'chromosome',
    acceptedAnswers: ['chromosomes'],
    explanation:
      'A population consists of chromosomes (solutions), each made of genes (variables).',
  },
  {
    id: 'ch3-fill-10',
    chapterId: 3,
    type: 'fill',
    topic: 'Adversarial Search',
    question:
      'In 2-player games, Player 1 wants to maximize the objective function while the opponent (Player 2) wants to _____ it.',
    answer: 'minimize',
    acceptedAnswers: ['minimise'],
    explanation:
      'MAX tries to maximize utility while MIN tries to minimize MAX’s utility.',
  },
];

export const ch3Calc: CalcQuestion[] = [
  {
    id: 'ch3-calc-01',
    chapterId: 3,
    type: 'calc',
    topic: 'BFS Node Expansion Order',
    question:
      'Using Breadth-First Search (left-to-right child ordering), write the expansion order of all 7 nodes from root A until reaching goal G.',
    context: `Tree structure (left to right):
        A
      /   \\
     B     C
    / \\   / \\
   D   E F   G (Goal)`,
    answer: 'A, B, C, D, E, F, G',
    acceptedAnswers: ['A B C D E F G', 'A->B->C->D->E->F->G', 'ABCDEFG'],
    steps: [
      'Depth 0: Expand A -> FIFO queue: [B, C]',
      'Depth 1: Expand B -> queue: [C, D, E]; Expand C -> queue: [D, E, F, G]',
      'Depth 2: Expand D, then E, then F, then G (Goal test succeeds on G)',
      'Order: A, B, C, D, E, F, G',
    ],
    explanation:
      'BFS expands level by level using a FIFO queue, visiting A, then B and C, then D, E, F, and G.',
  },
  {
    id: 'ch3-calc-02',
    chapterId: 3,
    type: 'calc',
    topic: 'DFS Node Expansion Order',
    question:
      'Using Depth-First Search (leftmost child expanded first), write the expansion order of nodes starting from A until goal G is reached (stop once G is expanded/tested).',
    context: `Tree structure (left to right):
        A
      /   \\
     B     C
    / \\   / \\
   D   E F   G (Goal)
  / \\
 H   I`,
    answer: 'A, B, D, H, I, E, C, F, G',
    acceptedAnswers: ['A B D H I E C F G', 'A->B->D->H->I->E->C->F->G'],
    steps: [
      'Start at A -> LIFO stack: [B, C]',
      'Pop B -> stack: [D, E, C]; Pop D -> stack: [H, I, E, C]',
      'Pop H (leaf), pop I (leaf), pop E (leaf)',
      'Pop C -> stack: [F, G]; Pop F (leaf), pop G (Goal)',
      'Order: A, B, D, H, I, E, C, F, G',
    ],
    explanation:
      'DFS explores the full left subtree (A → B → D → H → I → E) before backtracking to C → F → G.',
  },
  {
    id: 'ch3-calc-03',
    chapterId: 3,
    type: 'calc',
    topic: 'BFS Node Count Calculation',
    question:
      'Using the slide formula 1 + b + b² + ... + b^d for nodes at depths 0 through d, calculate the total number of nodes when branching factor b = 3 and solution depth d = 3.',
    context: 'Formula: N = 1 + b + b^2 + b^3, with b = 3, d = 3',
    answer: '40',
    acceptedAnswers: ['40 nodes'],
    steps: [
      'Depth 0: 3^0 = 1',
      'Depth 1: 3^1 = 3',
      'Depth 2: 3^2 = 9',
      'Depth 3: 3^3 = 27',
      'Total = 1 + 3 + 9 + 27 = 40',
    ],
    explanation:
      'Summing 1 + 3 + 9 + 27 gives 40 nodes across depths 0 to 3.',
  },
  {
    id: 'ch3-calc-04',
    chapterId: 3,
    type: 'calc',
    topic: 'IDS Node Expansion Calculation',
    question:
      'Using the Iterative Deepening Search formula N(IDS) = (d+1)b⁰ + d·b¹ + (d−1)b² + ... + 1·b^d, calculate the total number of nodes expanded for b = 2 and d = 3.',
    context: 'Formula: (d+1)*b^0 + d*b^1 + (d-1)*b^2 + 1*b^3  with b = 2, d = 3',
    answer: '26',
    acceptedAnswers: ['26 nodes'],
    steps: [
      'Depth 0 (expanded 4 times: l=0,1,2,3): 4 × 2^0 = 4',
      'Depth 1 (expanded 3 times: l=1,2,3): 3 × 2^1 = 6',
      'Depth 2 (expanded 2 times: l=2,3): 2 × 2^2 = 8',
      'Depth 3 (expanded 1 time: l=3): 1 × 2^3 = 8',
      'Total = 4 + 6 + 8 + 8 = 26',
    ],
    explanation:
      'With b = 2 and d = 3, IDS expands 4 + 6 + 8 + 8 = 26 nodes total.',
  },
  {
    id: 'ch3-calc-05',
    chapterId: 3,
    type: 'calc',
    topic: 'IDS Node Expansion Calculation',
    question:
      'Compute N(IDS) = (d+1)b⁰ + d·b¹ + ... + 1·b^d when b = 10 and d = 4.',
    context: 'b = 10, d = 4 -> 5*(10^0) + 4*(10^1) + 3*(10^2) + 2*(10^3) + 1*(10^4)',
    answer: '12345',
    acceptedAnswers: ['12,345', '12345 nodes'],
    steps: [
      '5 × 1 = 5',
      '4 × 10 = 40',
      '3 × 100 = 300',
      '2 × 1,000 = 2,000',
      '1 × 10,000 = 10,000',
      'Sum = 12,345',
    ],
    explanation:
      'Adding 5 + 40 + 300 + 2000 + 10000 gives 12,345 nodes (compared to 11,111 for BFS up to depth 4—only ~11% overhead!).',
  },
  {
    id: 'ch3-calc-06',
    chapterId: 3,
    type: 'calc',
    topic: 'Uniform-Cost Search Trace',
    question:
      'In the lecture Uniform-Cost Search graph below, what is the exact order in which nodes are popped/expanded from the fringe from start S until goal G is expanded?',
    context: `Edges (directed S -> G):
  S -> A (cost 1)
  S -> B (cost 5)
  S -> C (cost 15)
  A -> G (cost 10)
  B -> G (cost 5)
  C -> G (cost 5)`,
    answer: 'S, A, B, G',
    acceptedAnswers: ['S A B G', 'S->A->B->G', 'SABG'],
    steps: [
      'Pop S (g=0) -> Fringe: [A(1), B(5), C(15)]',
      'Pop A (g=1) -> adds G(1+10=11) -> Fringe: [B(5), G(11), C(15)]',
      'Pop B (g=5) -> adds G(5+5=10) -> Fringe: [G(10), G(11), C(15)]',
      'Pop G (g=10) -> Goal reached! Expansion order: S, A, B, G',
    ],
    explanation:
      'UCS pops S(0), A(1), B(5), and then G(10) via S→B→G—finding cost 10 instead of the earlier-generated G(11) via S→A→G.',
  },
  {
    id: 'ch3-calc-07',
    chapterId: 3,
    type: 'calc',
    topic: 'Uniform-Cost Search Cost',
    question:
      'In the same UCS graph (S→A:1, S→B:5, S→C:15, A→G:10, B→G:5, C→G:5), what is the optimal total path cost C* from S to G?',
    context: 'Compare paths S->A->G, S->B->G, and S->C->G.',
    answer: '10',
    acceptedAnswers: ['10.0'],
    steps: [
      'S -> A -> G = 1 + 10 = 11',
      'S -> B -> G = 5 + 5 = 10',
      'S -> C -> G = 15 + 5 = 20',
      'Optimal cost C* = 10',
    ],
    explanation:
      'Path S → B → G has total cost 5 + 5 = 10, which is lower than S → A → G (11) and S → C → G (20).',
  },
  {
    id: 'ch3-calc-08',
    chapterId: 3,
    type: 'calc',
    topic: 'UCS Complexity Calculation',
    question:
      'Using the UCS worst-case complexity expression b^⌈C*/ε⌉, calculate the value when branching factor b = 3, optimal path cost C* = 10, and minimum step cost ε = 2.',
    context: 'Formula: b ^ ceil(C* / epsilon), with b = 3, C* = 10, epsilon = 2',
    answer: '243',
    acceptedAnswers: ['243 nodes'],
    steps: [
      'Compute exponent: ceil(10 / 2) = ceil(5) = 5',
      'Compute 3^5 = 3 × 3 × 3 × 3 × 3 = 243',
    ],
    explanation:
      'With C*/ε = 5, UCS worst-case complexity evaluates to 3⁵ = 243.',
  },
  {
    id: 'ch3-calc-09',
    chapterId: 3,
    type: 'calc',
    topic: 'Water Jug Problem Order',
    question:
      'In the slide’s 4-step Water Jug solution starting from [0, 0] to get 1 liter using a 3L and 5L jug, write the 4 actions in exact order.',
    context: `Available action codes from Slide 28:
  F3 (Fill 3L), F5 (Fill 5L), E3 (Empty 3L), E5 (Empty 5L),
  P3->5 (Pour all 3L into 5L), P_part3->5 (Pour 3L into 5L until 5L full)
Slide trace states: [0,0] -> [3,0] -> [0,3] -> [3,3] -> [1,5]`,
    answer: 'F3, P3->5, F3, P_part3->5',
    acceptedAnswers: [
      'F3 P3->5 F3 P_part3->5',
      'F3, P3→5, F3, P_part3→5',
      'F3 -> P3->5 -> F3 -> P_part3->5',
    ],
    steps: [
      '1. F3: Fill 3L jug -> [3, 0]',
      '2. P3->5: Pour all 3L into 5L jug -> [0, 3]',
      '3. F3: Fill 3L jug again -> [3, 3]',
      '4. P_part3->5: Pour from 3L into 5L until 5L is full (takes 2L, leaving 1L) -> [1, 5]',
    ],
    explanation:
      'Filling the 3L jug, pouring into 5L, refilling 3L, and topping off the 5L jug leaves exactly 1 liter in the 3L jug.',
  },
  {
    id: 'ch3-calc-10',
    chapterId: 3,
    type: 'calc',
    topic: 'Ethiopia Map — Optimal Path Cost',
    question:
      'On the Chapter 3 Ethiopia Road Map, calculate the shortest total road distance (in km) from Awasa to Gondar.',
    context: `Relevant Ethiopia Map distances (km):
  Awasa <-> Nazarez: 230    Awasa <-> Addis Ababa: 320
  Nazarez <-> Addis Ababa: 100
  Addis Ababa <-> Debre Markos: 230    Debre Markos <-> Bahr Dar: 170
  Bahr Dar <-> Gondar: 110
  Addis Ababa <-> Dessie: 330          Dessie <-> Gondar: 250
  Dessie <-> Lalibela: 150             Lalibela <-> Gondar: 180`,
    answer: '830',
    acceptedAnswers: ['830 km', '830km'],
    steps: [
      'Route 1 (Awasa -> AA -> Debre Markos -> Bahr Dar -> Gondar): 320 + 230 + 170 + 110 = 830 km',
      'Route 2 (Awasa -> Nazarez -> AA -> Debre Markos -> Bahr Dar -> Gondar): 230 + 100 + 230 + 170 + 110 = 840 km',
      'Route 3 (Awasa -> AA -> Dessie -> Gondar): 320 + 330 + 250 = 900 km',
      'Minimum road distance = 830 km',
    ],
    explanation:
      'The optimal path Awasa → Addis Ababa → Debre Markos → Bahr Dar → Gondar totals 320 + 230 + 170 + 110 = 830 km.',
  },
  {
    id: 'ch3-calc-11',
    chapterId: 3,
    type: 'calc',
    topic: 'Ethiopia Map — A* f(n) Calculation',
    question:
      'Using A* from Awasa to Gondar on the Ethiopia Map, what is the f-value f(n) = g(n) + h(n) for Debre Markos along the path Awasa → Addis Ababa → Debre Markos?',
    context: `Road distances: Awasa->Addis Ababa = 320, Addis Ababa->Debre Markos = 230
Straight-line distance to Gondar: h(Debre Markos) = 170`,
    answer: '720',
    acceptedAnswers: ['720 km'],
    steps: [
      'g(Debre Markos) = 320 + 230 = 550',
      'h(Debre Markos) = 170',
      'f(Debre Markos) = g(n) + h(n) = 550 + 170 = 720',
    ],
    explanation:
      'Path cost so far is 320 + 230 = 550 km, plus straight-line heuristic 170 km gives f(Debre Markos) = 720.',
  },
  {
    id: 'ch3-calc-12',
    chapterId: 3,
    type: 'calc',
    topic: 'Ethiopia Map — Greedy Expansion Order',
    question:
      'Using Greedy Best-First Search (f(n) = hSLD(n)) from Awasa to Gondar on the Ethiopia Map, list the sequence of cities visited from start to goal.',
    context: `Neighbors & hSLD to Gondar:
  Awasa (500) -> Nazarez (340), Addis Ababa (321)
  Addis Ababa (321) -> Debre Markos (170), Dessie (210), Jima (300), Nazarez (340), Dire Dawa (350), Gambela (410), Nekemt (420), Awasa (500)
  Debre Markos (170) -> Bahr Dar (90), Addis Ababa (321)
  Bahr Dar (90) -> Gondar (0), Debre Markos (170)`,
    answer: 'Awasa, Addis Ababa, Debre Markos, Bahr Dar, Gondar',
    acceptedAnswers: [
      'Awasa Addis Ababa Debre Markos Bahr Dar Gondar',
      'Awasa -> Addis Ababa -> Debre Markos -> Bahr Dar -> Gondar',
    ],
    steps: [
      'Start at Awasa (h=500): picks Addis Ababa (321) over Nazarez (340)',
      'At Addis Ababa: picks Debre Markos (170) over Dessie (210) and others',
      'At Debre Markos: picks Bahr Dar (90)',
      'At Bahr Dar: picks Gondar (0) -> Goal!',
    ],
    explanation:
      'Greedy Best-First chooses the neighbor with lowest hSLD at each step: Awasa → Addis Ababa → Debre Markos → Bahr Dar → Gondar.',
  },
  {
    id: 'ch3-calc-13',
    chapterId: 3,
    type: 'calc',
    topic: 'Example Two — Greedy Search Order',
    question:
      'On the Example Two tree from Slide 72, run Greedy Best-First Search (f(n) = h(n)) from R until a goal (G1, G2, or G3) is expanded. What is the exact Closed List (expansion order)?',
    context: `Tree edges:
  R -> A, B, C      A -> D, E      B -> F, G1
  C -> H, G2        D -> I         F -> G3, J
Heuristics h(n):
  R=100, A=60, B=80, C=70, D=65, E=40, F=45, H=10, I=20, J=8, G1=0, G2=0, G3=0`,
    answer: 'R, A, E, D, I, C, G2',
    acceptedAnswers: ['R A E D I C G2', 'R->A->E->D->I->C->G2'],
    steps: [
      'Expand R -> Open: [A(60), C(70), B(80)]',
      'Expand A -> Open: [E(40), D(65), C(70), B(80)]',
      'Expand E (leaf) -> Open: [D(65), C(70), B(80)]',
      'Expand D -> Open: [I(20), C(70), B(80)]',
      'Expand I (leaf) -> Open: [C(70), B(80)]',
      'Expand C -> Open: [G2(0), H(10), B(80)]',
      'Expand G2 (Goal!) -> Closed: R, A, E, D, I, C, G2',
    ],
    explanation:
      'Greedy follows R → A → E (dead end) → D → I (dead end), then backtracks in the Open list to C (70) → G2 (0).',
  },
  {
    id: 'ch3-calc-14',
    chapterId: 3,
    type: 'calc',
    topic: 'Example Two — A* Search Calculation',
    question:
      'On the Example Two tree from Slide 75, run A* Search (f(n) = g(n) + h(n)) from R. Which goal node (G1, G2, or G3) is expanded first, and what is its total path cost f = g?',
    context: `Edges with costs:
  R->A(35), R->B(40), R->C(70)
  A->D(25), A->E(10)
  B->F(18), B->G1(62)
  C->H(21), C->G2(45)
  D->I(15), F->G3(20), F->J(5)
Heuristics h(n):
  R=100, A=60, B=80, C=70, D=65, E=40, F=45, H=10, I=20, J=8, G1=0, G2=0, G3=0
(Answer format: GoalName, Cost — e.g., G1, 102)`,
    answer: 'G1, 102',
    acceptedAnswers: ['G1 102', 'G1 (102)', 'G1 cost 102', 'G1, cost 102'],
    steps: [
      'Expand R(f=100) -> Open: A(35+60=95), B(40+80=120), C(70+70=140)',
      'Expand A(f=95) -> Open: E(45+40=85), B(120), D(60+65=125), C(140)',
      'Expand E(f=85, leaf) -> Open: B(120), D(125), C(140)',
      'Expand B(f=120) -> adds G1(40+62+0=102) and F(40+18+45=103)',
      'Open now has G1(102) < F(103) < D(125) < C(140) -> A* expands G1 with cost 102!',
    ],
    explanation:
      'Because f(G1) = 40 + 62 + 0 = 102 is less than f(F) = 58 + 45 = 103 (due to inadmissible h(F)=45), A* expands G1 first with path cost 102.',
  },
  {
    id: 'ch3-calc-15',
    chapterId: 3,
    type: 'calc',
    topic: '8-Puzzle Heuristic Calculation',
    question:
      'For the 8-puzzle state below, calculate BOTH h1 (misplaced tiles) and h2 (total Manhattan distance) against the Goal state (write as: h1, h2).',
    context: `Start State:       Goal State:
  1  2  3            1  2  3
  4  8  5            4  5  6
  7  _  6            7  8  _`,
    answer: '3, 3',
    acceptedAnswers: ['3 3', 'h1=3, h2=3', 'h1=3 h2=3'],
    steps: [
      'Tiles 1, 2, 3, 4, 7 are in their goal positions (distance 0).',
      'Misplaced tiles: 8 (at (1,1), goal (2,1) -> dist 1), 5 (at (1,2), goal (1,1) -> dist 1), 6 (at (2,2), goal (1,2) -> dist 1).',
      'h1 = 3 misplaced tiles.',
      'h2 = 1 + 1 + 1 = 3 Manhattan distance.',
    ],
    explanation:
      'Tiles 5, 6, and 8 are each 1 step away from their goal positions, so h1 = 3 and h2 = 3.',
  },
  {
    id: 'ch3-calc-16',
    chapterId: 3,
    type: 'calc',
    topic: '8-Queens Fitness Calculation',
    question:
      'In the 8-queens Genetic Algorithm, fitness is the number of non-attacking pairs of queens (maximum = 8×7/2 = 28). If a population of 4 states has fitness scores 18, 12, 6, and 4, what is the selection probability (in %) of the fittest individual?',
    context: 'Fitness values: [18, 12, 6, 4]',
    answer: '45%',
    acceptedAnswers: ['45', '45 %', '0.45'],
    steps: [
      'Total fitness = 18 + 12 + 6 + 4 = 40',
      'Selection probability of fittest individual = 18 / 40 = 0.45 = 45%',
    ],
    explanation:
      'Dividing 18 by the total population fitness 40 gives 0.45, or 45%.',
  },
  {
    id: 'ch3-calc-17',
    chapterId: 3,
    type: 'calc',
    topic: 'Genetic Algorithm Crossover',
    question:
      'Given parent bit strings S1 = 000000 and S2 = 111111 with a single-point crossover after index 2 (exchanging the first 2 bits as in Slide 104), what are the two resulting offspring strings?',
    context: 'S1 = 00|0000,  S2 = 11|1111  (crossover point = 2)',
    answer: '110000, 001111',
    acceptedAnswers: ['110000 001111', '001111, 110000', '001111 110000'],
    steps: [
      'Split at position 2: S1 = 00 | 0000 and S2 = 11 | 1111',
      'Exchange the first 2 bits: S1′ = 110000 and S2′ = 001111',
    ],
    explanation:
      'As shown directly on Slide 104, exchanging prefixes up to site 2 gives 110000 and 001111.',
  },
  {
    id: 'ch3-calc-18',
    chapterId: 3,
    type: 'calc',
    topic: 'Minimax Game Tree Calculation',
    question:
      'Calculate the final Minimax utility value at the root MAX node for the 2-ply game tree below.',
    context: `Root (MAX) has 3 MIN children (M1, M2, M3):
  M1 (MIN) has leaves: 5, 8, 2
  M2 (MIN) has leaves: 4, 1, 9
  M3 (MIN) has leaves: 6, 7, 3`,
    answer: '3',
    acceptedAnswers: ['+3'],
    steps: [
      'M1 = min(5, 8, 2) = 2',
      'M2 = min(4, 1, 9) = 1',
      'M3 = min(6, 7, 3) = 3',
      'Root MAX = max(2, 1, 3) = 3',
    ],
    explanation:
      'MIN picks 2, 1, and 3 respectively; MAX then picks the highest among them, which is 3.',
  },
  {
    id: 'ch3-calc-19',
    chapterId: 3,
    type: 'calc',
    topic: 'Alpha-Beta Pruning Trace (Lecture Tree)',
    question:
      'In the Chapter 3 lecture α-β pruning tree (Slides 116–122), what is the final Minimax value of the root MAX node, and which leaf values are pruned? (Format: RootValue; pruned1, pruned2, ...)',
    context: `Root (MAX) has 3 MIN children:
  Left MIN has leaves: 3, 4
  Middle MIN has 2 MAX children: (7, 6) and (9, 25)
  Right MIN has 3 children: leaf 4, MAX(30, 12), and MAX(-10, 0)`,
    answer: '7; 25, 30, 12, -10, 0',
    acceptedAnswers: [
      '7; 25 30 12 -10 0',
      '7, 25, 30, 12, -10, 0',
      '7 25 30 12 -10 0',
    ],
    steps: [
      'Left MIN = min(3, 4) = 3 -> Root α = 3.',
      'Middle MIN: first MAX(7, 6) = 7 -> Middle MIN β = 7. Second MAX sees 9 ≥ β(7) -> PRUNES 25! Middle MIN = 7 -> Root α = 7.',
      'Right MIN: sees first leaf 4 -> Right MIN β = 4 ≤ α(7) -> PRUNES subtrees (30, 12) and (-10, 0)!',
      'Final Root MAX = max(3, 7, 4) = 7; Pruned leaves: 25, 30, 12, -10, 0.',
    ],
    explanation:
      'After Left MIN returns 3 and Middle MIN returns 7 (pruning 25), Right MIN sees 4 ≤ α=7 and prunes both remaining subtrees (30, 12, -10, 0). Root MAX = 7.',
  },
  {
    id: 'ch3-calc-20',
    chapterId: 3,
    type: 'calc',
    topic: 'Alpha-Beta Complexity Calculation',
    question:
      'A game tree has branching factor b = 16 and depth m = 4. Using perfect move ordering, how many leaf nodes O(b^(m/2)) does Alpha-Beta search examine in the best case?',
    context: 'Formula: b^(m/2) with b = 16, m = 4',
    answer: '256',
    acceptedAnswers: ['256 nodes'],
    steps: [
      'Standard Minimax examines b^m = 16^4 = 65,536 nodes.',
      'With perfect move ordering, Alpha-Beta examines b^(m/2) = 16^(4/2) = 16^2 = 256 nodes.',
    ],
    explanation:
      'Halving the exponent from m=4 to m/2=2 reduces 16⁴ = 65,536 down to 16² = 256.',
  },
];

export const ch3Questions = [
  ...ch3TrueFalse,
  ...ch3Mcq,
  ...ch3FillBlank,
  ...ch3Calc,
];
