import {
  BookOpen,
  Brain,
  LogOut,
} from "lucide-react";

import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const location = useLocation();

  const navigate = useNavigate();

  const { logout, user } =
    useAuth();

  const isActive = (path) =>
    location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-20 flex items-center justify-between">
          
          <Link
            to="/dashboard"
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center">
              <BookOpen size={22} />
            </div>

            <div>
              <h2 className="font-bold text-xl">
                Vocab Builder
              </h2>

              <p className="text-xs text-slate-500">
                Smart Learning
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/dashboard"
              className={`px-5 py-2.5 rounded-2xl flex items-center gap-2 transition ${
                isActive("/dashboard")
                  ? "bg-black text-white"
                  : "hover:bg-slate-100"
              }`}
            >
              <BookOpen size={18} />
              Dashboard
            </Link>

            <Link
              to="/review"
              className={`px-5 py-2.5 rounded-2xl flex items-center gap-2 transition ${
                isActive("/review")
                  ? "bg-black text-white"
                  : "hover:bg-slate-100"
              }`}
            >
              <Brain size={18} />
              Review
            </Link>

            <div className="hidden md:flex items-center gap-3 border-l pl-5 ml-2">
              <div className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center font-bold">
                {user?.name?.[0]?.toUpperCase() ||
                  "U"}
              </div>

              <div>
                <p className="font-semibold">
                  {user?.name || "User"}
                </p>

                <p className="text-xs text-slate-500">
                  Vocabulary Learner
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-2xl text-red-500 hover:bg-red-50 flex items-center gap-2 transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}