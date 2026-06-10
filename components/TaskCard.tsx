"use client";
import { Task, User } from "@/types";

interface Props {
  task: Task;
  currentUser: User;
  onStatusChange: (taskId: string, status: string) => void;
  onDelete: (taskId: string) => void;
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-green-100 text-green-700",
};

export default function TaskCard({ task, currentUser, onStatusChange, onDelete }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-800 text-base">{task.title}</h3>
        <span className={`text-xs font-medium px-2 py-1 rounded-full ${statusColors[task.status]}`}>
          {task.status.replace("_", " ")}
        </span>
      </div>
      {task.description && (
        <p className="text-gray-500 text-sm mb-3">{task.description}</p>
      )}
      <div className="text-xs text-gray-400 space-y-1 mb-4">
        {task.creator && <p>Created by: <span className="font-medium text-gray-600">{task.creator.name}</span></p>}
        {task.assignee && <p>Assigned to: <span className="font-medium text-gray-600">{task.assignee.name}</span></p>}
      </div>
      <div className="flex gap-2">
        {task.status !== "in_progress" && task.status !== "completed" && (
          <button onClick={() => onStatusChange(task.id, "in_progress")}
            className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-lg hover:bg-blue-100 transition">
            Start
          </button>
        )}
        {task.status !== "completed" && (
          <button onClick={() => onStatusChange(task.id, "completed")}
            className="text-xs bg-green-50 text-green-600 px-3 py-1 rounded-lg hover:bg-green-100 transition">
            Complete
          </button>
        )}
        {task.created_by === currentUser.id && (
          <button onClick={() => onDelete(task.id)}
            className="text-xs bg-red-50 text-red-500 px-3 py-1 rounded-lg hover:bg-red-100 transition ml-auto">
            Delete
          </button>
        )}
      </div>
    </div>
  );
}