// ============================================================
//  In-Memory Data Store
//  (No database yet — Project 2 uses pure API logic)
//  "Control the inputs. Predict the outputs." — IPO Model
// ============================================================

const users = [
  { id: 1, name: 'Arjun Sharma',   email: 'arjun@decodelabs.tech',  role: 'admin',    createdAt: '2026-05-01' },
  { id: 2, name: 'Priya Verma',    email: 'priya@decodelabs.tech',  role: 'intern',   createdAt: '2026-05-03' },
  { id: 3, name: 'Rohan Mehta',    email: 'rohan@decodelabs.tech',  role: 'intern',   createdAt: '2026-05-05' },
  { id: 4, name: 'Sneha Gupta',    email: 'sneha@decodelabs.tech',  role: 'mentor',   createdAt: '2026-05-07' },
];

const tasks = [
  { id: 1, title: 'Build landing page',       userId: 2, status: 'completed', priority: 'high',   project: 'P1' },
  { id: 2, title: 'Create REST API endpoints', userId: 2, status: 'in-progress', priority: 'high', project: 'P2' },
  { id: 3, title: 'Setup Express server',      userId: 3, status: 'completed', priority: 'medium', project: 'P2' },
  { id: 4, title: 'Write data validation',     userId: 3, status: 'pending',   priority: 'high',   project: 'P2' },
  { id: 5, title: 'Document all endpoints',    userId: 4, status: 'pending',   priority: 'medium', project: 'P2' },
];

// Auto-increment counters
let nextUserId = 5;
let nextTaskId = 6;

module.exports = {
  users,
  tasks,
  getNextUserId: () => nextUserId++,
  getNextTaskId: () => nextTaskId++,
};
