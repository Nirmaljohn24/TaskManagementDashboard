import React from "react";
import { Edit2, Trash2 } from "lucide-react";

const TaskCard = ({ task, onEdit, onDelete }) => {
  const typeColors = {
    Bug: "border-red-500",
    Feature: "border-yellow-500",
    Task: "border-blue-500",
  };

  return (
    <div
      className={` bg-white shadow-sm rounded-xl border-l-4 ${typeColors[task.type]} rounded-xl shadow-sm p-4 flex flex-col justify-between transition hover:shadow-md duration-200 w-full sm:w-[28%]`}
    >
      
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-semibold px-2 py-1 rounded ${
              task.type === "Bug"
                ? "bg-red-500 text-white"
                : task.type === "Feature"
                ? "bg-yellow-500 text-white"
                : "bg-blue-500 text-white"
            }`}
          >
            {task.type}
          </span>
          {task.status && (
            <span className="text-blue-600 font-semibold text-sm ">
              {task.status}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-gray-400">
          <Edit2
            size={18}
            className="cursor-pointer hover:text-blue-600"
            onClick={() => onEdit(task)}
          />
          <Trash2
            size={18}
            className="cursor-pointer hover:text-red-600"
            onClick={() => onDelete(task.id)}
          />
        </div>
      </div>

      
      <h1 className="text-gray-700 font-bold text-lg mb-1 pt-3">{task.title}</h1>

      
      {task.severity && (
        <p className="text-md text-gray-600 mt-2">
          <strong>Severity:</strong>{" "}
          <span className="text-amber-600 font-medium">{task.severity}</span>
        </p>
      )}
      {task.subtasks && task.subtasks.length > 0 && (
        <p className="text-md text-gray-600 mb-2 pb-5">
          <strong>Subtasks:</strong>{" "}
          {task.subtasks.filter((s) => s.done).length}/{task.subtasks.length}
        </p>
      )}

      <hr className="my-2 border-gray-200 " />

      
      <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
        <p>
          <span className="font-medium text-gray-700">Assigned to:</span>{" "}
          {task.assignee || "Unassigned"}
        </p>

        <p>
          <span className="font-medium text-red-600">Due:</span>{" "}
          <span className="text-red-600 font-semibold">
            {task.dueDate || "N/A"}
          </span>
        </p>

        <p>
          <span className="font-medium">Priority:</span>{" "}
          <span
            className={`${
              task.priority === "High"
                ? "text-red-600"
                : task.priority === "Medium"
                ? "text-amber-600"
                : "text-green-600"
            } font-medium`}
          >
            {task.priority}
          </span>
        </p>
      </div>
    </div>
  );
};

export default TaskCard;
