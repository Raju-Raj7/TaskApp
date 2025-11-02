import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";
import TaskTable from "../Components/TaskTable";
import API from "../api";

// ✅ Reusable Add/Edit Modal
function AddEditModal({ open, onClose, onSave, initial = {} }) {
  const [title, setTitle] = useState(initial.title || "");
  const [description, setDescription] = useState(initial.description || "");
  const [status, setStatus] = useState(initial.status || "Pending");
  const [deadline, setDeadline] = useState(
    initial.deadline ? initial.deadline.split("T")[0] : ""
  );

  useEffect(() => {
    setTitle(initial.title || "");
    setDescription(initial.description || "");
    setStatus(initial.status || "Pending");
    setDeadline(initial.deadline ? initial.deadline.split("T")[0] : "");
  }, [initial]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave({ ...initial, title, description, status, deadline });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-white rounded-xl p-6 shadow-lg border border-gray-200"
      >
        <h3 className="text-lg font-semibold mb-4 text-gray-900">
          {initial._id ? "Edit Task" : "Add Task"}
        </h3>

        <input
          required
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-3 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />

        <div className="flex gap-3 mb-4">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Done</option>
          </select>

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 hover:bg-gray-200 text-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
          >
            {initial._id ? "Save" : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
}

// ✅ Dashboard Component
export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const onFilter = (f) => setFilter(f);
  const filtered = tasks.filter((t) =>
    filter === "All" ? true : t.status === filter
  );

  const handleSave = async (task) => {
    try {
      if (task._id) await API.put(`/tasks/${task._id}`, task);
      else await API.post("/tasks", task);
      await fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (task) => {
    if (!confirm("Delete this task?")) return;
    try {
      await API.delete(`/tasks/${task._id}`);
      await fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <Sidebar onFilter={onFilter} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">All Tasks</h1>
                <p className="mt-1 text-sm text-gray-500">
                  Manage your tasks — add, edit or delete what you need.
                </p>
              </div>

              <button
                onClick={() => {
                  setEditing(null);
                  setModalOpen(true);
                }}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white shadow-md hover:bg-blue-700 transition"
              >
                <span className="text-lg">＋</span> Add New Task
              </button>
            </div>

            {/* Task Table */}
            <TaskTable
              tasks={filtered}
              onEdit={(t) => {
                setEditing(t);
                setModalOpen(true);
              }}
              onDelete={handleDelete}
            />
          </div>
        </main>
      </div>

      <AddEditModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initial={editing || {}}
      />
    </div>
  );
}
