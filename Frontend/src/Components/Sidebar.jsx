import { useState } from "react";
import { LayoutDashboard, CheckCircle, Clock, List, Menu } from "lucide-react";

export default function Sidebar({ activeFilter, onFilter }) {
  const [isOpen, setIsOpen] = useState(true);

  const filters = [
    { label: "All", icon: <List size={18} /> },
    { label: "Pending", icon: <Clock size={18} /> },
    { label: "In Progress", icon: <LayoutDashboard size={18} /> },
    { label: "Done", icon: <CheckCircle size={18} /> },
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-16"
      } h-screen bg-white border-r border-gray-200 shadow-sm flex flex-col transition-all duration-300 sticky top-0`}
    >
      {/* Header / Toggle Button */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2
          className={`text-xl font-semibold text-gray-900 transition-all ${
            !isOpen && "hidden"
          }`}
        >
          Filters
        </h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 rounded-lg hover:bg-gray-100"
        >
          <Menu size={18} className="text-gray-600" />
        </button>
      </div>

      {/* Filter Buttons */}
      <nav className="flex-1 p-4 space-y-2">
        {filters.map((f) => (
          <button
            key={f.label}
            onClick={() => onFilter(f.label)}
            className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg text-sm font-medium transition-colors
              ${
                activeFilter === f.label
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
          >
            <span>{f.icon}</span>
            {isOpen && <span>{f.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer (Optional) */}
      <div className="p-4 border-t border-gray-200 text-xs text-gray-500 text-center">
        {isOpen && "© 2025 TaskFlow"}
      </div>
    </aside>
  );
}
