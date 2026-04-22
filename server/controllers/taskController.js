const Task = require("../models/Task");

// Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({ msg: "Title is required" });
    }

    const task = new Task({
      title,
      description,
      status,
      priority,
      dueDate,
      user: req.user.id,
    });

    await task.save();

    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// Get Tasks + Search + Filter + Sort
exports.getTasks = async (req, res) => {
  try {
    const { search, status, priority, sort } = req.query;

    let query = { user: req.user.id };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (status) {
      query.status = status;
    }

    if (priority) {
      query.priority = priority;
    }

    let sortOption = {};

    if (sort === "asc") {
      sortOption.dueDate = 1;
    } else if (sort === "desc") {
      sortOption.dueDate = -1;
    } else {
      sortOption.createdAt = -1;
    }

    const tasks = await Task.find(query).sort(sortOption);

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// Update Task
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      { new: true },
    );

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};

// Delete Task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!task) {
      return res.status(404).json({ msg: "Task not found" });
    }

    res.json({ msg: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
};
