// ============================================================
//  Tasks Router — RESTful Resource: /api/tasks
//
//  GET    /api/tasks            → List all tasks       (200)
//  GET    /api/tasks/:id        → Get single task      (200 / 404)
//  GET    /api/tasks/user/:uid  → Tasks for a user     (200)
//  POST   /api/tasks            → Create a task        (201)
//  PUT    /api/tasks/:id/status → Update task status   (200 / 404)
//  DELETE /api/tasks/:id        → Delete a task        (204 / 404)
// ============================================================

const router = require('express').Router();
const store  = require('../data/store');
const { validateTask } = require('../middleware/validate');

// ── GET /api/tasks ───────────────────────────────────────────
// Supports: ?status=pending  ?priority=high  ?project=P2
router.get('/', (req, res) => {
  let tasks = store.tasks;

  if (req.query.status)   tasks = tasks.filter(t => t.status   === req.query.status);
  if (req.query.priority) tasks = tasks.filter(t => t.priority === req.query.priority);
  if (req.query.project)  tasks = tasks.filter(t => t.project  === req.query.project);

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// ── GET /api/tasks/user/:userId ──────────────────────────────
// Must be defined before /:id to avoid conflict
router.get('/user/:userId', (req, res) => {
  const userId = parseInt(req.params.userId);
  const tasks  = store.tasks.filter(t => t.userId === userId);

  if (tasks.length === 0) {
    return res.status(404).json({
      success: false,
      error: `No tasks found for user with id ${userId}`,
    });
  }

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// ── GET /api/tasks/:id ───────────────────────────────────────
router.get('/:id', (req, res) => {
  const id   = parseInt(req.params.id);
  const task = store.tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: `Task with id ${id} not found`,
    });
  }

  res.status(200).json({ success: true, data: task });
});

// ── POST /api/tasks ──────────────────────────────────────────
router.post('/', validateTask, (req, res) => {
  const { title, userId, priority = 'medium', project = 'P2' } = req.body;

  // Semantic check: does the user actually exist?
  const userExists = store.users.find(u => u.id === parseInt(userId));
  if (!userExists) {
    return res.status(404).json({
      success: false,
      error: `Cannot assign task: user with id ${userId} does not exist`,
    });
  }

  const newTask = {
    id:       store.getNextTaskId(),
    title:    title.trim(),
    userId:   parseInt(userId),
    status:   'pending',
    priority,
    project,
  };

  store.tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    data: newTask,
  });
});

// ── PUT /api/tasks/:id/status ────────────────────────────────
// Update only the status field of a task
router.put('/:id/status', (req, res) => {
  const id    = parseInt(req.params.id);
  const index = store.tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Task with id ${id} not found`,
    });
  }

  const validStatuses = ['pending', 'in-progress', 'completed'];
  const { status } = req.body;

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: `"status" must be one of: ${validStatuses.join(', ')}`,
    });
  }

  store.tasks[index].status = status;

  res.status(200).json({
    success: true,
    message: 'Task status updated',
    data: store.tasks[index],
  });
});

// ── DELETE /api/tasks/:id ────────────────────────────────────
router.delete('/:id', (req, res) => {
  const id    = parseInt(req.params.id);
  const index = store.tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Task with id ${id} not found`,
    });
  }

  store.tasks.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
