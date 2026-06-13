import {
  BookOpen,
  Brain,
  LogOut,
} from "lucide-react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 h-16 flex justify-between items-center">
        <h1 className="font-bold text-xl">
          Vocab Builder
        </h1>

        <div className="flex gap-6 items-center">
          <Link
            to="/dashboard"
            className="flex items-center gap-2"
          >
            <BookOpen size={18} />
            Dashboard
          </Link>

          <Link
            to="/review"
            className="flex items-center gap-2"
          >
            <Brain size={18} />
            Review
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-500"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}