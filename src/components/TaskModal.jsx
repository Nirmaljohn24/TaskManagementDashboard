import React, { useState, useEffect } from "react";

const TaskModal = ({ show, onClose, onSave, editingTask }) => {
  const initialTaskState = {
    title: "",
    type: "Bug",
    priority: "Medium",
    project: "",
    assignee: "Unassigned",
    status: "Todo",
    dueDate: "",
    severity: "Medium",
    steps: "",
    subtasks: [],
  };

  const [task, setTask] = useState(initialTaskState);
  const [newSubtask, setNewSubtask] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTask(editingTask);
    } else {
      setTask(initialTaskState); // reset when creating new task
    }
  }, [editingTask, show]);

  if (!show) return null;

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      setTask((prev) => ({
        ...prev,
        subtasks: [...prev.subtasks, { id: Date.now(), title: newSubtask, done: false }],
      }));
      setNewSubtask("");
    }
  };

  const handleDeleteSubtask = (id) => {
    setTask((prev) => ({
      ...prev,
      subtasks: prev.subtasks.filter((s) => s.id !== id),
    }));
  };

  const handleSubmit = () => {
    if (!task.title.trim()) return;
    onSave(editingTask ? task : { ...task, id: Date.now() });

    // ✅ Clear form fields after creating a task
    setTask(initialTaskState);
    setNewSubtask("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center overflow-y-auto">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg shadow-lg my-8 max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">
          {editingTask ? "Edit Task" : "Create New Task"}
        </h2>

        {/* Title */}
        <label className="block text-sm font-medium mb-1">Title *</label>
        <input
          type="text"
          value={task.title}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
          placeholder="Enter task title..."
          className="w-full border rounded px-3 py-2 mb-3"
        />

        {/* Task Type */}
        <label className="block text-sm font-medium mb-1">Task Type *</label>
        <select
          value={task.type}
          onChange={(e) => setTask({ ...task, type: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option>Bug</option>
          <option>Feature</option>
          <option>Task</option>
        </select>

        {/* Priority */}
        <label className="block text-sm font-medium mb-1">Priority *</label>
        <select
          value={task.priority}
          onChange={(e) => setTask({ ...task, priority: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        {/* Project */}
        <label className="block text-sm font-medium mb-1">Project</label>
        <select
          value={task.project}
          onChange={(e) => setTask({ ...task, project: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option value="">Select a project...</option>
          <option>E-commerce Platform</option>
          <option>Website Redesign</option>
        </select>

        {/* Assignee */}
        <label className="block text-sm font-medium mb-1">Assignee</label>
        <select
          value={task.assignee}
          onChange={(e) => setTask({ ...task, assignee: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option>Unassigned</option>
          <option>John Doe</option>
          <option>Jane Smith</option>
        </select>

        {/* Status */}
        <label className="block text-sm font-medium mb-1">Status *</label>
        <select
          value={task.status}
          onChange={(e) => setTask({ ...task, status: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option>Todo</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Done</option>
        </select>

        {/* Due Date */}
        <label className="block text-sm font-medium mb-1">Due Date</label>
        <input
          type="date"
          value={task.dueDate}
          onChange={(e) => setTask({ ...task, dueDate: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        />

        {/* Severity */}
        <label className="block text-sm font-medium mb-1">Severity *</label>
        <select
          value={task.severity}
          onChange={(e) => setTask({ ...task, severity: e.target.value })}
          className="w-full border rounded px-3 py-2 mb-3"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        {/* Steps */}
        <label className="block text-sm font-medium mb-1">Steps to Reproduce</label>
        <textarea
          value={task.steps}
          onChange={(e) => setTask({ ...task, steps: e.target.value })}
          placeholder="1. Step one\n2. Step two\n3. Expected vs actual result"
          className="w-full border rounded px-3 py-2 mb-3"
        />

        {/* Subtasks */}
        <label className="block text-sm font-medium mb-1">Subtasks</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            placeholder="Add subtask..."
            className="border rounded px-3 py-2 flex-1"
          />
          <button
            onClick={handleAddSubtask}
            className="bg-blue-500 text-white px-3 rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        <ul className="list-disc pl-5 mb-4 text-sm text-gray-700">
          {task.subtasks.map((s) => (
            <li key={s.id} className="flex justify-between items-center">
              {s.title}
              <button
                onClick={() => handleDeleteSubtask(s.id)}
                className="text-red-500 text-xs hover:underline"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
          >
            {editingTask ? "Update" : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
