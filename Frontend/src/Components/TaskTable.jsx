import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

const statusStyles = {
  Pending: "bg-blue-100 text-blue-700",
  "In Progress": "bg-yellow-100 text-yellow-800",
  Done: "bg-green-100 text-green-700",
};

export default function TaskTable({ tasks = [], onEdit, onDelete }) {
  const [selected, setSelected] = useState(null);

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-md transition-all duration-300 hover:shadow-lg">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide">
              Task
            </th>
            <th className="px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide">
              Status
            </th>
            <th className="px-6 py-3 text-left font-semibold text-gray-600 uppercase tracking-wide">
              Deadline
            </th>
            <th className="px-6 py-3 text-right font-semibold text-gray-600 uppercase tracking-wide">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100 bg-white">
          {tasks.length === 0 ? (
            <tr>
              <td
                colSpan="4"
                className="px-6 py-12 text-center text-gray-500 font-medium"
              >
                No tasks found.
              </td>
            </tr>
          ) : (
            tasks.map((t) => (
              <tr
                key={t._id || t.id}
                className="hover:bg-blue-50 transition-all cursor-pointer"
              >
                <td className="px-6 py-4">
                  <div className="text-base font-semibold text-gray-900">
                    {t.title}
                  </div>
                  <div className="text-sm text-gray-500">{t.description}</div>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[t.status] ||
                      "bg-gray-100 text-gray-700"
                      }`}
                  >
                    {t.status}
                  </span>
                </td>

                <td className="px-6 py-4 text-gray-600">
                  {t.deadline
                    ? new Date(t.deadline).toLocaleDateString()
                    : "-"}
                </td>

                <td className="px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-3">
                    <button
                      onClick={() => onEdit?.(t)}
                      className="text-gray-500 hover:text-blue-600 transition-colors"
                      title="Edit Task"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => onDelete?.(t)}
                      className="text-gray-500 hover:text-red-500 transition-colors"
                      title="Delete Task"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
