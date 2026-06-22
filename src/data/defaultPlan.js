export const SKILLS = [
  { id: 'dsa', label: 'DSA', color: 'primary', icon: '🧩' },
  { id: 'javascript', label: 'JavaScript', color: 'info', icon: '🟨' },
  { id: 'python', label: 'Python', color: 'success', icon: '🐍' },
  { id: 'java', label: 'Java', color: 'warning', icon: '☕' },
  { id: 'react', label: 'React', color: 'secondary', icon: '⚛️' },
  { id: 'system-design', label: 'System Design', color: 'accent', icon: '🏗️' },
  { id: 'hr', label: 'HR / Behavioral', color: 'neutral', icon: '💼' },
]

export const DEFAULT_PROGRESS = {
  dsa: { completed: 12, total: 50, hours: 18 },
  javascript: { completed: 10, total: 40, hours: 14 },
  python: { completed: 8, total: 35, hours: 12 },
  java: { completed: 6, total: 35, hours: 10 },
  react: { completed: 8, total: 30, hours: 12 },
  'system-design': { completed: 5, total: 25, hours: 10 },
  hr: { completed: 4, total: 20, hours: 6 },
}

export const INTERVIEW_ROUNDS = [
  { id: 'screening', label: 'Phone Screening', icon: '📞' },
  { id: 'dsa', label: 'DSA / Coding', icon: '🧩' },
  { id: 'technical', label: 'Technical Deep Dive', icon: '💻' },
  { id: 'system-design', label: 'System Design', icon: '🏗️' },
  { id: 'managerial', label: 'Managerial', icon: '👔' },
  { id: 'hr', label: 'HR / Culture Fit', icon: '💼' },
]

export const COMPANY_STATUSES = ['Applied', 'Screening', 'Interviewing', 'Offer', 'Rejected', 'On Hold']

export const WEEKLY_PLAN = [
  { day: 'Mon', focus: 'DSA', tasks: ['2 Array problems', '1 Tree problem', 'Review time complexity'] },
  { day: 'Tue', focus: 'JavaScript', tasks: ['Closures & prototypes', 'Event loop', '1 coding challenge'] },
  { day: 'Wed', focus: 'Python', tasks: ['OOP & decorators', 'List comprehensions', '1 LeetCode medium'] },
  { day: 'Thu', focus: 'Java', tasks: ['Collections framework', 'Multithreading', 'Spring basics'] },
  { day: 'Fri', focus: 'System Design', tasks: ['URL Shortener design', 'Caching strategies', 'Draw architecture'] },
  { day: 'Sat', focus: 'Mixed', tasks: ['45-min mock interview', 'HR behavioral practice', 'Review weak areas'] },
  { day: 'Sun', focus: 'React + HR', tasks: ['React hooks revision', 'STAR method stories', 'Plan next week'] },
]

export const DAILY_CHECKLIST = [
  { id: 'warmup', label: '15-min warm-up (easy problem or concept)', done: false },
  { id: 'study', label: '45-min focused study session', done: false },
  { id: 'practice', label: 'Solve 2 interview questions with AI feedback', done: false },
  { id: 'review', label: 'Review yesterday\'s mistakes & bookmarks', done: false },
  { id: 'mock', label: '10-min verbal explanation (record yourself)', done: false },
  { id: 'hr', label: 'Practice 1 HR/behavioral STAR story', done: false },
]

export const INTERVIEW_ROADMAP = [
  {
    phase: 'Phase 1: Foundation (Week 1-2)',
    items: ['Master Big-O notation', 'Arrays, Strings, Hash Maps', 'JS/Python/Java syntax refresh', 'Set up LeetCode profile'],
  },
  {
    phase: 'Phase 2: Core DSA (Week 3-5)',
    items: ['Trees, Graphs, BFS/DFS', 'Dynamic Programming basics', 'Sorting & searching', '20 medium problems'],
  },
  {
    phase: 'Phase 3: Language Deep Dive (Week 4-6)',
    items: ['JS: closures, promises, event loop', 'Python: GIL, decorators, generators', 'Java: JVM, collections, concurrency'],
  },
  {
    phase: 'Phase 4: System Design (Week 6-8)',
    items: ['Scalability basics', 'Design URL shortener, chat app', 'Database choices (SQL vs NoSQL)', 'Caching & load balancing'],
  },
  {
    phase: 'Phase 5: Mock Interviews (Week 7-10)',
    items: ['Daily timed mocks', 'AI answer evaluation', 'HR STAR stories (5 prepared)', 'Company-specific research'],
  },
  {
    phase: 'Phase 6: Final Sprint (Week 10-12)',
    items: ['Review all bookmarks', 'Weak area drills', 'Resume & LinkedIn polish', 'Salary negotiation prep'],
  },
]

export const FALLBACK_QUESTIONS = {
  dsa: [
    { id: 'dsa-1', question: 'Explain the difference between BFS and DFS. When would you use each?', difficulty: 'Medium', topic: 'Graphs', hint: 'Think about shortest path vs memory usage' },
    { id: 'dsa-2', question: 'How would you detect a cycle in a linked list?', difficulty: 'Easy', topic: 'Linked List', hint: 'Floyd\'s tortoise and hare algorithm' },
    { id: 'dsa-3', question: 'Find the longest increasing subsequence — explain your approach and complexity.', difficulty: 'Hard', topic: 'Dynamic Programming', hint: 'O(n log n) with patience sorting or O(n²) DP' },
    { id: 'dsa-4', question: 'Implement LRU Cache. What data structures would you use?', difficulty: 'Hard', topic: 'Design', hint: 'HashMap + Doubly Linked List' },
  ],
  javascript: [
    { id: 'js-1', question: 'Explain the JavaScript event loop. What is the difference between microtasks and macrotasks?', difficulty: 'Medium', topic: 'Core JS', hint: 'Promise callbacks vs setTimeout' },
    { id: 'js-2', question: 'What is a closure? Give a real-world use case.', difficulty: 'Easy', topic: 'Closures', hint: 'Function remembering its lexical scope' },
    { id: 'js-3', question: 'Explain prototypal inheritance vs class-based inheritance.', difficulty: 'Medium', topic: 'OOP', hint: '__proto__ chain and Object.create' },
    { id: 'js-4', question: 'How does `this` binding work in arrow functions vs regular functions?', difficulty: 'Medium', topic: 'this keyword', hint: 'Arrow functions don\'t have their own this' },
    { id: 'js-5', question: 'Implement debounce and throttle. When would you use each?', difficulty: 'Hard', topic: 'Utilities', hint: 'Search input vs scroll handler' },
  ],
  python: [
    { id: 'py-1', question: 'Explain list vs tuple vs set. When to use each?', difficulty: 'Easy', topic: 'Data Types', hint: 'Mutability and uniqueness' },
    { id: 'py-2', question: 'What is the GIL? How does it affect multithreading in Python?', difficulty: 'Medium', topic: 'Concurrency', hint: 'Use multiprocessing for CPU-bound tasks' },
    { id: 'py-3', question: 'Explain decorators with a real example.', difficulty: 'Medium', topic: 'Decorators', hint: 'Functions wrapping functions with @syntax' },
    { id: 'py-4', question: 'How does Python memory management work? Explain reference counting.', difficulty: 'Hard', topic: 'Internals', hint: 'ref count + garbage collector for cycles' },
    { id: 'py-5', question: 'Difference between `__init__` and `__new__` in Python classes.', difficulty: 'Hard', topic: 'OOP', hint: '__new__ creates instance, __init__ initializes' },
  ],
  java: [
    { id: 'java-1', question: 'Explain the difference between ArrayList and LinkedList. When to use each?', difficulty: 'Easy', topic: 'Collections', hint: 'Random access vs insert/delete performance' },
    { id: 'java-2', question: 'What is the difference between `==` and `.equals()` in Java?', difficulty: 'Easy', topic: 'Core Java', hint: 'Reference vs value comparison' },
    { id: 'java-3', question: 'Explain Java multithreading: synchronized, volatile, and thread pools.', difficulty: 'Medium', topic: 'Concurrency', hint: 'Happens-before relationship' },
    { id: 'java-4', question: 'How does the JVM work? Explain garbage collection algorithms.', difficulty: 'Hard', topic: 'JVM', hint: 'G1, ZGC, generational GC' },
    { id: 'java-5', question: 'Explain Spring Boot dependency injection and IoC container.', difficulty: 'Medium', topic: 'Spring', hint: '@Autowired and bean lifecycle' },
  ],
  react: [
    { id: 'react-1', question: 'Explain React reconciliation and the virtual DOM.', difficulty: 'Medium', topic: 'Core Concepts', hint: 'Diffing algorithm and keys' },
    { id: 'react-2', question: 'What is the difference between useMemo and useCallback?', difficulty: 'Medium', topic: 'Hooks', hint: 'Memoize values vs memoize functions' },
    { id: 'react-3', question: 'How would you optimize rendering a list of 10,000 items?', difficulty: 'Hard', topic: 'Performance', hint: 'Virtualization with react-window' },
    { id: 'react-4', question: 'Explain useEffect cleanup and common pitfalls.', difficulty: 'Medium', topic: 'Hooks', hint: 'Stale closures and missing dependencies' },
  ],
  'system-design': [
    { id: 'sd-1', question: 'Design a URL shortener like bit.ly. Cover API, DB schema, and scaling.', difficulty: 'Medium', topic: 'Scalability', hint: 'Base62 encoding, read-heavy workload' },
    { id: 'sd-2', question: 'Design a real-time chat application for 10M users.', difficulty: 'Hard', topic: 'Distributed Systems', hint: 'WebSockets, message queues, sharding' },
    { id: 'sd-3', question: 'Explain CAP theorem with a real-world trade-off example.', difficulty: 'Medium', topic: 'Fundamentals', hint: 'Banking = CP, social feed = AP' },
    { id: 'sd-4', question: 'Design a rate limiter for an API gateway.', difficulty: 'Medium', topic: 'API Design', hint: 'Token bucket or sliding window' },
  ],
  hr: [
    { id: 'hr-1', question: 'Tell me about yourself. (Keep it under 2 minutes)', difficulty: 'Easy', topic: 'Introduction', hint: 'Present → Past → Future structure' },
    { id: 'hr-2', question: 'Describe a time you handled conflict in a team. (STAR method)', difficulty: 'Medium', topic: 'Teamwork', hint: 'Situation, Task, Action, Result' },
    { id: 'hr-3', question: 'Why do you want to leave your current company?', difficulty: 'Medium', topic: 'Motivation', hint: 'Stay positive, focus on growth' },
    { id: 'hr-4', question: 'Where do you see yourself in 5 years?', difficulty: 'Easy', topic: 'Career Goals', hint: 'Align with company growth path' },
    { id: 'hr-5', question: 'Tell me about a project you are most proud of.', difficulty: 'Medium', topic: 'Projects', hint: 'Impact with numbers: users, revenue, performance' },
    { id: 'hr-6', question: 'What is your expected salary and why?', difficulty: 'Hard', topic: 'Negotiation', hint: 'Research market rates, give a range' },
  ],
}
