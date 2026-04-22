const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// Create Task
router.post("/", auth, createTask);

// Get Tasks
router.get("/", auth, getTasks);

// Update Task
router.put("/:id", auth, updateTask);

// Delete Task
router.delete("/:id", auth, deleteTask);

module.exports = router;
