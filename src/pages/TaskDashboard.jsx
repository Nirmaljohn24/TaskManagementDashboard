import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Filters from "../components/Filters";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const defaultFilters = {
  search: "",
  project: "All Projects",
  assignee: "All Assignees",
  status: "All Statuses",
  type: "All Types",
  sort: "",
};

const TaskDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState(defaultFilters);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Load tasks & filters from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) setTasks(JSON.parse(savedTasks));

    const savedFilters = localStorage.getItem("filters");
    if (savedFilters) setFilters(JSON.parse(savedFilters));
  }, []);

  // Save tasks & filters to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("filters", JSON.stringify(filters));
  }, [filters]);

  const handleSaveTask = (task) => {
    if (editingTask) {
      setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? task : t)));
      toast.info("Task Updated Successfully ✏️");
    } else {
      setTasks((prev) => [...prev, task]);
      toast.success("Task Created Successfully ✅");
    }
    setEditingTask(null);
  };

  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    toast.error("Task Deleted 🗑️");
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
  };

  // Filter tasks based on search & filters
  const filteredTasks = tasks
    .filter((task) =>
      task.title.toLowerCase().includes(filters.search.toLowerCase())
    )
    .filter((task) =>
      filters.project === "All Projects" ? true : task.project === filters.project
    )
    .filter((task) =>
      filters.assignee === "All Assignees" ? true : task.assignee === filters.assignee
    )
    .filter((task) =>
      filters.status === "All Statuses" ? true : task.status === filters.status
    )
    .filter((task) =>
      filters.type === "All Types" ? true : task.type === filters.type
    )
    .sort((a, b) => {
      if (filters.sort === "priority") {
        const order = { High: 1, Medium: 2, Low: 3 };
        return order[a.priority] - order[b.priority];
      }
      if (filters.sort === "dueDate") {
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* ✅ Toast notification container */}
      <ToastContainer position="top-right" autoClose={2000} hideProgressBar={false} />

      <Header onCreate={() => setShowModal(true)} />
      <Filters filters={filters} setFilters={setFilters} clearFilters={clearFilters} />

      <section className="bg-white shadow-sm rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4">
          Tasks ({filteredTasks.length})
        </h2>
        <div className="flex flex-wrap gap-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(t) => {
                setEditingTask(t);
                setShowModal(true);
              }}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>

      <TaskModal
        show={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        editingTask={editingTask}
      />
    </div>
  );
};

export default TaskDashboard;
