const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema(
  {
    title: String,
    client: String,
    employee: String,
    dueDate: String,
    priority: String,
    status: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", TaskSchema);