// ============================================================
// ESCAVIA — Configuration, Questions & Supabase Client
// ============================================================
// Shared across all pages (index, quiz, result).
// Supabase anon key is safe for frontend — this is standard practice.
// ============================================================

// ─────────────────────────────────────────
// 1. SUPABASE CREDENTIALS (public / anon)
// ─────────────────────────────────────────
const SUPABASE_URL = "https://mauawntoimrgnljdwito.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hdWF3bnRvaW1yZ25samR3aXRvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzczNjk4MzEsImV4cCI6MjA5Mjk0NTgzMX0.W5iN8NjBT_qURmZtlv0FgxjkHmoYU2OGVM1sLMHt9GI";

// ─────────────────────────────────────────
// 2. CHALLENGE CONFIGURATION
// ─────────────────────────────────────────
const ESCAVIA_CONFIG = {
  title: 'ESCAVIA',
  subtitle: 'Enter If You Dare.',
  tagline: 'Not Everyone Makes It Out.',
  presenter: '.ROOT PRESENTS',
  eventLabel: 'Escape Coding Challenge',
  timeLimitMinutes: 10,
  maxViolations: 3,
  finalClue: 'COORDINATOR_NAME', // ← Replace with coordinator's name
  questionCount: 8
};

// ─────────────────────────────────────────
// 3. QUESTION SETS
// ─────────────────────────────────────────
const QUESTION_SETS = {
  A: [
    {
      id: 0, category: 'Code Logic', icon: '🖥️', title: 'CODE OUTPUT',
      question: 'What is the output of the following Python code?',
      code: 'x = [1, 2, 3, 4, 5]\nprint(x[1::2])',
      hint: 'Think about Python slice notation: [start:stop:step]', answer: '[2, 4]', altAnswers: ['[2,4]']
    },
    {
      id: 1, category: 'Bug Hunter', icon: '🐛', title: 'BUG HUNTER',
      question: 'This JS function should return the sum, but has a bug. What should the initial value of sum be?',
      code: 'function getSum(arr) {\n  let sum = 1; // ?\n  for (let i=0; i<arr.length; i++) sum += arr[i];\n  return sum;\n}',
      hint: 'What value doesn\'t affect addition?', answer: '0', altAnswers: []
    },
    {
      id: 2, category: 'Database', icon: '💾', title: 'SQL CLAUSE',
      question: 'Which SQL clause is used to filter the results of a GROUP BY operation?',
      code: null,
      hint: 'It sounds like "having"...', answer: 'having', altAnswers: ['HAVING']
    },
    {
      id: 3, category: 'Networking', icon: '🌐', title: 'PROTOCOL',
      question: 'Which protocol securely transfers web data over the internet by encrypting the connection?',
      code: null,
      hint: 'It has an S at the end for Secure', answer: 'https', altAnswers: ['HTTPS']
    },
    {
      id: 4, category: 'Data Structures', icon: '📚', title: 'QUEUE CONCEPT',
      question: 'A queue follows which data access principle? (Use the 4-letter acronym)',
      code: null,
      hint: 'First in, First out', answer: 'fifo', altAnswers: ['FIFO']
    },
    {
      id: 5, category: 'Terminal', icon: '💻', title: 'LINUX COMMAND',
      question: 'Which Linux command is used to list the contents of a directory, including hidden files?',
      code: null,
      hint: 'list all', answer: 'ls -a', altAnswers: ['ls -al', 'ls -la']
    },
    {
      id: 6, category: 'Encrypted Clue', icon: '🔐', title: 'ENCRYPTED CLUE',
      question: 'Each number represents a letter\'s position in the alphabet (A=1, B=2 ... Z=26). Decode this message:',
      code: '8 — 20 — 13 — 12',
      hint: 'H is the 8th letter...', answer: 'html', altAnswers: ['HTML']
    },
    {
      id: 7, category: 'Secure Type', icon: '⌨️', title: 'PRECISION TYPE',
      question: 'Type this JavaScript line EXACTLY as shown:',
      code: 'console.log("ESCAVIA: Set A!");',
      hint: 'Watch the quotes and semicolon', answer: 'console.log("ESCAVIA: Set A!");', altAnswers: ["console.log('ESCAVIA: Set A!');"]
    }
  ],
  B: [
    {
      id: 0, category: 'Code Logic', icon: '🖥️', title: 'CODE OUTPUT',
      question: 'What is the output of the following JavaScript code?',
      code: 'console.log(typeof null);',
      hint: 'It\'s a famous JS quirk', answer: 'object', altAnswers: ['"object"']
    },
    {
      id: 1, category: 'Complete Code', icon: '✍️', title: 'FILL THE BLANK',
      question: 'Complete this Python line to add "apple" to a list called fruits. Type ONLY the method name:',
      code: 'fruits.______("apple")',
      hint: 'It adds to the end', answer: 'append', altAnswers: ['append()', '.append()']
    },
    {
      id: 2, category: 'Database', icon: '💾', title: 'SQL JOIN',
      question: 'Which SQL JOIN returns all rows from the left table, and matching rows from the right table?',
      code: null,
      hint: 'Left side matters', answer: 'left join', altAnswers: ['left outer join']
    },
    {
      id: 3, category: 'Networking', icon: '🌐', title: 'PORT NUMBER',
      question: 'What is the default port number for HTTP connections?',
      code: null,
      hint: 'It\'s 80...', answer: '80', altAnswers: ['port 80']
    },
    {
      id: 4, category: 'Data Structures', icon: '📚', title: 'STACK CONCEPT',
      question: 'A stack follows which data access principle? (Use the 4-letter acronym)',
      code: null,
      hint: 'Last in, First out', answer: 'lifo', altAnswers: ['LIFO']
    },
    {
      id: 5, category: 'Terminal', icon: '💻', title: 'LINUX COMMAND',
      question: 'Which Linux command is used to display the current working directory path?',
      code: null,
      hint: 'print working directory', answer: 'pwd', altAnswers: []
    },
    {
      id: 6, category: 'Logic Puzzle', icon: '🧠', title: 'BOOLEAN ALGEBRA',
      question: 'In programming, what is the result of `true AND false`?',
      code: null,
      hint: 'Both must be true for AND', answer: 'false', altAnswers: ['0']
    },
    {
      id: 7, category: 'Secure Type', icon: '⌨️', title: 'PRECISION TYPE',
      question: 'Type this CSS rule EXACTLY as shown:',
      code: 'display: flex;',
      hint: 'Watch the colon and semicolon', answer: 'display: flex;', altAnswers: ['display:flex;']
    }
  ],
  C: [
    {
      id: 0, category: 'Code Logic', icon: '🖥️', title: 'CODE OUTPUT',
      question: 'What does this JavaScript code output?',
      code: 'console.log("5" + 3);',
      hint: 'String concatenation', answer: '53', altAnswers: ['"53"']
    },
    {
      id: 1, category: 'Bug Hunter', icon: '🐛', title: 'BUG HUNTER',
      question: 'This Python loop should run 3 times. What is the correct stop value?',
      code: 'for i in range(0, ___):\n    print(i)',
      hint: 'range stop is exclusive', answer: '3', altAnswers: []
    },
    {
      id: 2, category: 'Database', icon: '💾', title: 'SQL KEY',
      question: 'What type of key uniquely identifies each record in a database table?',
      code: null,
      hint: 'First/Main key', answer: 'primary key', altAnswers: ['primary']
    },
    {
      id: 3, category: 'Networking', icon: '🌐', title: 'DNS PROTOCOL',
      question: 'What system translates domain names (like google.com) into IP addresses? (Use the 3-letter acronym)',
      code: null,
      hint: 'Domain Name System', answer: 'dns', altAnswers: ['DNS']
    },
    {
      id: 4, category: 'Data Structures', icon: '📚', title: 'TREE STRUCTURE',
      question: 'In a tree data structure, a node with no children is called a what?',
      code: null,
      hint: 'Like on a real tree', answer: 'leaf', altAnswers: ['leaf node']
    },
    {
      id: 5, category: 'Terminal', icon: '💻', title: 'GIT COMMAND',
      question: 'Which Git command downloads commits, files, and refs from a remote repository into your local repo?',
      code: null,
      hint: 'Go get it', answer: 'git fetch', altAnswers: ['git pull']
    },
    {
      id: 6, category: 'Encrypted Clue', icon: '🔐', title: 'HEXADECIMAL',
      question: 'Convert the hexadecimal value `0A` to decimal (base 10).',
      code: null,
      hint: 'A is the first letter after 9', answer: '10', altAnswers: []
    },
    {
      id: 7, category: 'Secure Type', icon: '⌨️', title: 'PRECISION TYPE',
      question: 'Type this HTML tag EXACTLY as shown:',
      code: '<div id="app"></div>',
      hint: 'Watch the quotes and brackets', answer: '<div id="app"></div>', altAnswers: []
    }
  ],
  D: [
    {
      id: 0, category: 'Code Logic', icon: '🖥️', title: 'CODE OUTPUT',
      question: 'What is the output of the following Python code?',
      code: 'print(len("hello world"))',
      hint: 'Count every character, including the space', answer: '11', altAnswers: []
    },
    {
      id: 1, category: 'Complete Code', icon: '✍️', title: 'FILL THE BLANK',
      question: 'Complete this JavaScript line to parse a JSON string into an object. Type ONLY the missing word:',
      code: 'let obj = JSON.______(str);',
      hint: 'Opposite of stringify', answer: 'parse', altAnswers: ['parse()']
    },
    {
      id: 2, category: 'Database', icon: '💾', title: 'SQL COMMAND',
      question: 'Which SQL command is used to remove a table entirely from the database?',
      code: null,
      hint: 'Drop it', answer: 'drop table', altAnswers: ['DROP']
    },
    {
      id: 3, category: 'Networking', icon: '🌐', title: 'STATUS CODE',
      question: 'What HTTP status code represents "Not Found"?',
      code: null,
      hint: '40...', answer: '404', altAnswers: ['404 not found']
    },
    {
      id: 4, category: 'Data Structures', icon: '📚', title: 'GRAPH CONCEPT',
      question: 'In a graph, the lines connecting nodes are typically called what?',
      code: null,
      hint: 'Starts with E', answer: 'edges', altAnswers: ['edge']
    },
    {
      id: 5, category: 'Terminal', icon: '💻', title: 'LINUX COMMAND',
      question: 'Which Linux command is used to create a new, empty file?',
      code: null,
      hint: 'Feel it', answer: 'touch', altAnswers: []
    },
    {
      id: 6, category: 'Logic Puzzle', icon: '🧠', title: 'BINARY MATH',
      question: 'What is the decimal equivalent of the binary number `1010`?',
      code: null,
      hint: '8 + 2', answer: '10', altAnswers: []
    },
    {
      id: 7, category: 'Secure Type', icon: '⌨️', title: 'PRECISION TYPE',
      question: 'Type this Python line EXACTLY as shown:',
      code: 'def main():',
      hint: 'Watch the colon and parentheses', answer: 'def main():', altAnswers: []
    }
  ],
  E: [
    {
      id: 0, category: 'Code Logic', icon: '🖥️', title: 'CODE OUTPUT',
      question: 'What does this JavaScript code output?',
      code: 'console.log(Boolean(""));',
      hint: 'Empty string is falsy', answer: 'false', altAnswers: []
    },
    {
      id: 1, category: 'Bug Hunter', icon: '🐛', title: 'BUG HUNTER',
      question: 'This HTML has a syntax error preventing the image from displaying. What missing character goes before the word "image.png"?',
      code: '<img src=image.png" alt="logo">',
      hint: 'Quotes', answer: '"', altAnswers: ['quote', 'double quote']
    },
    {
      id: 2, category: 'Database', icon: '💾', title: 'SQL CLAUSE',
      question: 'Which SQL clause is used to sort the result-set?',
      code: null,
      hint: 'Order by...', answer: 'order by', altAnswers: ['ORDER BY']
    },
    {
      id: 3, category: 'Networking', icon: '🌐', title: 'API METHOD',
      question: 'Which HTTP method is conventionally used to update an entire existing resource?',
      code: null,
      hint: 'Put it there', answer: 'put', altAnswers: ['PUT']
    },
    {
      id: 4, category: 'Data Structures', icon: '📚', title: 'HASH MAP',
      question: 'A dictionary in Python or Object in JS represents what generic data structure?',
      code: null,
      hint: 'Hash table/map', answer: 'hash table', altAnswers: ['hash map', 'map']
    },
    {
      id: 5, category: 'Terminal', icon: '💻', title: 'GIT COMMAND',
      question: 'Which Git command saves your changes to the local repository?',
      code: null,
      hint: 'You make a commitment', answer: 'git commit', altAnswers: ['commit']
    },
    {
      id: 6, category: 'Logic Puzzle', icon: '🧠', title: 'TIME COMPLEXITY',
      question: 'In Big O notation, what is the time complexity of accessing an element in an array by its index?',
      code: null,
      hint: 'Constant time', answer: 'o(1)', altAnswers: ['O(1)', '1', 'constant']
    },
    {
      id: 7, category: 'Secure Type', icon: '⌨️', title: 'PRECISION TYPE',
      question: 'Type this JSON line EXACTLY as shown:',
      code: '{"key": "value"}',
      hint: 'Watch the quotes and spacing', answer: '{"key": "value"}', altAnswers: []
    }
  ]
};

const SET_KEYS = ["A", "B", "C", "D", "E"];

// ─────────────────────────────────────────
// 4. ANSWER MATCHING
// ─────────────────────────────────────────
function normalizeAnswer(str) {
  return str.trim().toLowerCase().replace(/\s+/g, ' ');
}

function checkAnswer(currentSet, questionIndex, userAnswer) {
  const q = currentSet[questionIndex];
  if (!q) return false;
  const normalized = normalizeAnswer(userAnswer);
  if (normalized === normalizeAnswer(q.answer)) return true;
  if (q.altAnswers && q.altAnswers.length > 0) {
    return q.altAnswers.some(alt => normalized === normalizeAnswer(alt));
  }
  return false;
}

// ─────────────────────────────────────────
// 5. LOCALSTORAGE — team_id only
// ─────────────────────────────────────────
const TEAM_ID_KEY = 'escavia_team_id';

function getTeamId() {
  return localStorage.getItem(TEAM_ID_KEY);
}
function setTeamId(id) {
  localStorage.setItem(TEAM_ID_KEY, id);
}
function clearTeamId() {
  localStorage.removeItem(TEAM_ID_KEY);
}

// ─────────────────────────────────────────
// 6. SUPABASE CLIENT
// ─────────────────────────────────────────
let _supabaseClient = null;

function initSupabase() {
  if (_supabaseClient) return _supabaseClient;
  try {
    _supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    return _supabaseClient;
  } catch (err) {
    console.error('[ESCAVIA] Failed to initialize Supabase:', err);
    return null;
  }
}

// ─────────────────────────────────────────
// 7. UTILITY HELPERS
// ─────────────────────────────────────────
function formatTime(ms) {
  if (ms < 0) ms = 0;
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  if (hours > 0) {
    return `${String(hours).padStart(2,'0')}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
  }
  return `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
}

function formatDuration(startTime, endTime) {
  return formatTime(new Date(endTime) - new Date(startTime));
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
