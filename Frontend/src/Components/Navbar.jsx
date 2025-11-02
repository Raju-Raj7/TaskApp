import { Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="backdrop-blur-md bg-white/70 border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-6 h-16">
        
        {/* Left Section - App Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => navigate("/tasks")}
        >
          <div className="h-8 w-8 rounded-md bg-primary/20 flex items-center justify-center text-primary font-bold">
            TF
          </div>
          <div className="text-lg font-semibold text-gray-900">TaskFlow</div>
        </div>

        {/* Right Section - Notification + Logout */}
        <div className="flex items-center gap-4">
          {/* Notification Icon */}
          <button className="p-2 rounded-full bg-gray-50 border border-gray-200 hover:bg-gray-100 transition">
            <Bell size={16} className="text-gray-600" />
          </button>

          {/* Logout Button */}
          <button
            onClick={logout}
            className="text-sm text-gray-700 hover:text-red-500 font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
