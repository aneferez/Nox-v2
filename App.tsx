import { useState, useEffect } from "react";
import { Menu, LogOut } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import type { User } from "firebase/auth";
import { auth } from "./firebase";

import useReminders from "./useReminders";
import Sidebar from "./Sidebar";
import type { ViewType } from "./Sidebar";
import Home from "./Home";
import Reminders from "./Reminders";
import Timeline from "./Timeline";
import SplashScreen from "./SplashScreen";
import Login from "./Login";
import NoxIcon from "./NoxIcon";

export default function App() {
  const { reminders, addReminder, updateReminder } = useReminders();

  const [view, setView] = useState<ViewType>("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  // ✅ SPLASH SCREEN - Show for 3 seconds on app startup
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      if (u) {
        setUser(u);
        setView("home");
      } else {
        setUser(null);
      }

      setAuthLoading(false);
    });

    return unsub;
  }, []);

  // ✅ SPLASH SCREEN
  if (loading) {
    return <SplashScreen />;
  }

  // ✅ LOADING STATE
  if (authLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-600 border-t-transparent" />
          <p className="text-gray-400">Initializing...</p>
        </div>
      </div>
    );
  }

  // ✅ NOT LOGGED IN
  if (!user) {
    return <Login />;
  }

  // ✅ LOGGED IN - SHOW APP
  return (
    <div className="min-h-screen bg-black text-white flex">
      <Sidebar
        view={view}
        setView={setView}
        open={menuOpen}
        setOpen={setMenuOpen}
      />

      <div className="flex-1 flex flex-col">
        {/* TOP BAR */}
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              className="md:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <Menu />
            </button>

            <div className="flex items-center gap-2">
              <NoxIcon size={24} />
              <span className="text-purple-500 font-semibold">NOX</span>
            </div>
          </div>

          {/* USER + LOGOUT */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-zinc-400">
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt="User avatar"
                  className="w-7 h-7 rounded-full"
                />
              )}
              <span>{user.displayName || "User"}</span>
            </div>

            <button
              type="button"
              onClick={() => signOut(auth)}
              className="flex items-center gap-2 bg-zinc-800 px-3 py-2 rounded-lg hover:bg-zinc-700 transition-colors"
            >
              <LogOut size={16} />
              <span className="hidden md:inline text-sm">Logout</span>
            </button>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25 }}
            >
              {view === "home" && (
                <Home addReminder={addReminder} />
              )}

              {view === "reminders" && (
                <Reminders reminders={reminders} />
              )}

              {view === "timeline" && (
                <Timeline
                  reminders={reminders}
                  updateReminder={updateReminder}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
