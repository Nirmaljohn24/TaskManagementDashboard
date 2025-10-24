import React from "react";

const Filters = ({ filters, setFilters, clearFilters }) => {
  const defaultFilters = {
    search: "",
    project: "All Projects",
    assignee: "All Assignees",
    status: "All Statuses",
    type: "All Types",
    sort: "",
  };

  // Count active filters
  const activeCount = Object.keys(defaultFilters).reduce((count, key) => {
    return filters[key] !== defaultFilters[key] ? count + 1 : count;
  }, 0);

  return (
    <div className="bg-white shadow-sm rounded-xl p-4 flex flex-wrap gap-3 mb-6 items-center">
      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={filters.search}
        onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2 flex-1 min-w-[180px]"
      />

      {/* Project */}
      <select
        value={filters.project}
        onChange={(e) => setFilters((f) => ({ ...f, project: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option>All Projects</option>
        <option>E-commerce Platform</option>
        <option>Website Redesign</option>
        <option>Mobile App</option>
      </select>

      {/* Assignee */}
      <select
        value={filters.assignee}
        onChange={(e) => setFilters((f) => ({ ...f, assignee: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option>All Assignees</option>
        <option>John Doe</option>
        <option>Jane Smith</option>
        <option>Unassigned</option>
      </select>

      {/* Status */}
      <select
        value={filters.status}
        onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option>All Statuses</option>
        <option>Todo</option>
        <option>In Progress</option>
        <option>Review</option>
        <option>Done</option>
      </select>

      {/* Type */}
      <select
        value={filters.type}
        onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option>All Types</option>
        <option>Bug</option>
        <option>Feature</option>
        <option>Task</option>
      </select>

      {/* Sorting */}
      <select
        value={filters.sort}
        onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value }))}
        className="border border-gray-300 rounded-lg px-3 py-2"
      >
        <option value="">Sort By</option>
        <option value="priority">Priority</option>
        <option value="dueDate">Due Date</option>
      </select>

      {/* Clear Filters with dynamic count */}
      <button
        onClick={clearFilters}
        className="bg-gray-400 text-white font-medium px-4 py-2 rounded-lg cursor-pointer"
      >
        Clear Filters {activeCount > 0 && `(${activeCount})`}
      </button>
    </div>
  );
};

export default Filters;
