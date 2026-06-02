import { Menu, X, Handshake, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useAI } from '../context/AIContext';
import { AISettingsModal } from "./AISettingsModal";

export default function Layout() {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [isAISettingsOpen, setIsAISettingsOpen] = useState(false);
  const { isAIPopupsEnabled, toggleAIPopups } = useAI();
  const location = useLocation();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isUser, setIsUser] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const adminRole = localStorage.getItem("adminRole");
    setIsAdmin(adminRole === "kadmin" || adminRole === "kdba");
    setIsUser(!!localStorage.getItem("userToken"));
    setUserName(localStorage.getItem("userName") || "");
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    setIsUser(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white text-slate-900 shadow-sm border-b border-slate-200 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-24">
            <Link to="/" state={{ skipSplash: true }} className="flex items-center gap-2 cursor-pointer group">
              <div className="w-10 h-10 bg-white border-2 border-yellow-400 rounded-full flex shrink-0 items-center justify-center p-1 shadow-sm group-hover:scale-105 transition-transform overflow-hidden">
                  <div className="w-full h-full bg-[#1A4D2E] text-[#A0D683] flex items-center justify-center rounded-full">
                      <Handshake size="60%" />
                  </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-extrabold text-emerald-900 tracking-tight leading-none group-hover:text-red-600 transition-colors">AIJobs</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">BY KAZIWAI</span>
              </div>
            </Link>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsAISettingsOpen(true)} 
                className={`hidden md:flex p-2 rounded-full border-2 transition-colors items-center justify-center ${isAIPopupsEnabled ? 'bg-yellow-100 border-yellow-400 text-yellow-600' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'}`}
                title="AI Settings"
              >
                <Sparkles size={18} />
              </button>
              {isUser ? (
                <div className="hidden md:flex items-center gap-4">
                  <span className="text-sm font-medium text-slate-600">
                    Hello, {userName || "User"}
                  </span>
                  <button 
                    onClick={handleLogout}
                    className="text-sm font-medium text-slate-500 hover:text-red-500 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="hidden md:flex items-center gap-4">
                  <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-blue-500">Log In</Link>
                  <Link to="/signup" className="text-sm font-medium bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-colors">Sign Up</Link>
                </div>
              )}
              <button
                onClick={() => setMenuOpen(!isMenuOpen)}
                className="text-slate-500 hover:text-slate-800 focus:outline-none p-2"
                aria-label="Toggle menu"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-20 right-0 w-64 bg-white text-slate-900 shadow-xl z-50 py-2 border-l border-b border-slate-200 animate-in slide-in-from-top-2">
          {isUser && (
            <div className="px-4 py-3 border-b border-slate-100 mb-2">
              <p className="text-sm text-slate-500">Signed in as</p>
              <p className="font-bold truncate text-slate-800">{userName || "User"}</p>
            </div>
          )}
          <Link
            to="/profile"
            className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600 transition"
            onClick={() => setMenuOpen(false)}
          >
            New Job Profile
          </Link>
          <div className="px-4 py-2 border-b border-slate-100">
            <button 
              onClick={() => {
                setMenuOpen(false);
                setIsAISettingsOpen(true);
              }} 
              className={`w-full flex items-center gap-2 p-2 rounded-lg border-2 transition-colors ${isAIPopupsEnabled ? 'bg-yellow-100 border-yellow-400 text-yellow-600' : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'}`}
            >
              <Sparkles size={18} />
              <span className="text-sm font-medium">AI Settings</span>
            </button>
          </div>
          {isAdmin && (
            <Link
              to="/admin/dashboard"
              className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600 transition"
              onClick={() => setMenuOpen(false)}
            >
              Admin Panel
            </Link>
          )}
          {!isUser && (
            <>
              <Link
                to="/login"
                className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="block px-4 py-2 hover:bg-slate-50 hover:text-emerald-600 transition"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          )}
          {isUser && (
            <button
              onClick={() => {
                handleLogout();
                setMenuOpen(false);
              }}
              className="w-full text-left block px-4 py-2 hover:bg-slate-50 hover:text-red-500 transition"
            >
              Logout
            </button>
          )}
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-sm text-center">
        <div className="max-w-7xl mx-auto px-4">
          <p>&copy; {new Date().getFullYear()} Kaziwai AI Jobs Transformation. All rights reserved.</p>
        </div>
      </footer>
      <AISettingsModal isOpen={isAISettingsOpen} onClose={() => setIsAISettingsOpen(false)} />
    </div>
  );
}
