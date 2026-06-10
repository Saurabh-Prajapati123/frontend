"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchTasks, createTask, updateTask, deleteTask, fetchUsers } from "@/lib/api";
import { Task, User } from "@/types";
import TaskCard from "@/components/TaskCard";
import CreateTaskModal from "@/components/CreateTaskModal";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (!saved) {
      router.push("/");
      return;
    }
    const u = JSON.parse(saved);
    setUser(u);
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [t, u] = await Promise.all([fetchTasks(), fetchUsers()]);
      setTasks(t || []);
      setUsers(u || []);
    } catch (err: any) {
      setError("Failed to load. Is backend running?");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (data: {
    title: string;
    description: string;
    assigned_to: string | null;
  }) => {
    if (!user) return;
    try {
      await createTask({ ...data, created_by: user.id });
      setShowModal(false);
      loadData();
    } catch (err) {
      alert("Failed to create task!");
    }
  };

  const handleStatusChange = async (taskId: string, status: string) => {
    try {
      await updateTask(taskId, { status });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (taskId: string) => {
    if (confirm("Delete this task?")) {
      try {
        await deleteTask(taskId);
        loadData();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  const filtered =
    filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-indigo-600">
          Hairdrama Task Manager
        </h1>
        <div className="flex items-center gap-4">
          {user.avatar_url && (
            <img
              src={user.avatar_url}
              className="w-8 h-8 rounded-full"
              alt={user.name}
            />
          )}
          <span className="text-sm text-gray-600">{user.name}</span>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-500 hover:text-red-500 transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-5 py-3 mb-6 flex justify-between">
            <span>{error}</span>
            <button onClick={loadData} className="underline text-sm font-semibold">
              Retry
            </button>
          </div>
        )}

        {/* Filters + New Task Button */}
        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
          <div className="flex gap-2 flex-wrap">
            {["all", "pending", "in_progress", "completed"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  filter === f
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-400"
                }`}
              >
                {f.replace("_", " ")}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            + New Task
          </button>
        </div>

        {/* Tasks Grid */}
        {loading ? (
          <div className="text-center text-gray-400 py-20">
            <div className="text-4xl mb-3">⏳</div>
            Loading tasks...
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            <div className="text-4xl mb-3">📋</div>
            No tasks found. Create one!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                currentUser={user}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <CreateTaskModal
          users={users}
          currentUser={user}
          onClose={() => setShowModal(false)}
          onSubmit={handleCreate}
        />
      )}
    </div>
  );
}