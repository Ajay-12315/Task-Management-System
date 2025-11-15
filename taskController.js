const Task = require('../models/Task');
const User = require('../models/User');

exports.createTask = async (req, res) => {
  try {
    const { title, description, priority, dueDate, assignees } = req.body;
    if (!title) return res.status(400).json({ msg: 'Title is required' });

    const task = new Task({
      title,
      description,
      priority: priority || 'medium',
      dueDate: dueDate ? new Date(dueDate) : undefined,
      createdBy: req.user.id,
      assignees: assignees || []
    });

    await task.save();
    const populated = await task.populate('assignees', 'name email').execPopulate();
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.listTasks = async (req, res) => {
  try {
    // Optionally allow filters via query: status, priority, assignedTo
    const { status, priority, assignedTo } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (assignedTo) filter.assignees = assignedTo;

    const tasks = await Task.find(filter).populate('assignees', 'name email').populate('createdBy', 'name email').sort({ dueDate: 1 });
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('assignees', 'name email').populate('createdBy', 'name email');
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateTask = async (req, res) => {
  try {
    const update = req.body;
    if (update.dueDate) update.dueDate = new Date(update.dueDate);
    const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true }).populate('assignees', 'name email');
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.addComment = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ msg: 'Task not found' });
    const comment = { user: req.user.id, text: req.body.text };
    task.comments.push(comment);
    await task.save();
    const populated = await Task.findById(task._id).populate('comments.user', 'name email');
    res.json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
