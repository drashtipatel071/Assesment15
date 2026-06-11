import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaMoon,
  FaSun,
  FaEnvelope,
} from "react-icons/fa";
import { useDashboard } from "../../context/DashboardContext";
import { useEffect } from "react";

const Header = () => {
  const { theme, setTheme } = useDashboard();

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);
  return (
    <header
      className="
      sticky
      top-0
      z-50
      glass-card
      border-b
      border-slate-200
      px-8
      py-4
      flex
      justify-between
      items-center
      shadow-sm
      "
    >
      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Dashboard Overview
        </h1>

        <p className="text-slate-500 text-sm mt-1 dark:text-slate-300">
          Welcome back 👋 Here's what's happening today.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="relative hidden md:block">
          <FaSearch
            className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            text-slate-400
            "
          />

          <input
            type="text"
            placeholder="Search..."
            className="
            pl-11
            pr-4
            py-3
            w-72
            rounded-2xl
            border
            border-slate-200
            focus:outline-none
            focus:ring-2
            focus:ring-purple-500
            "
          />
        </div>

        {/* Message Icon */}
        <button
          onClick={() => alert("Messages clicked!")}
          className="
          relative
          p-3
          rounded-xl
          bg-slate-100
          hover:bg-slate-200
          transition
          dark:bg-slate-700
          dark:hover:bg-slate-600
          dark:text-white
          "
        >
          <FaEnvelope />
        </button>

        {/* Notification */}
        <button
          onClick={() => alert("Notifications clicked!")}
          className="
          relative
          p-3
          rounded-xl
          bg-slate-100
          hover:bg-slate-200
          transition
          dark:bg-slate-700
          dark:hover:bg-slate-600
          dark:text-white
          "
        >
          <FaBell />

          <span
            className="
            absolute
            -top-1
            -right-1
            bg-red-500
            text-white
            text-xs
            h-5
            w-5
            rounded-full
            flex
            items-center
            justify-center
            "
          >
            3
          </span>
        </button>

        {/* Theme Button */}
        <button
          onClick={handleThemeToggle}
          className="
          p-3
          rounded-xl
          bg-slate-100
          hover:bg-slate-200
          transition
          dark:bg-slate-700
          dark:hover:bg-slate-600
          dark:text-white
          "
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>

        {/* Profile */}
        <div
          onClick={() => alert("Profile clicked!")}
          className="
          flex
          items-center
          gap-3
          bg-slate-100
          px-3
          py-2
          rounded-2xl
          cursor-pointer
          dark:bg-slate-700
          dark:text-white
          "
        >
          <FaUserCircle
            className="text-4xl text-purple-600"
          />

          <div className="hidden md:block">
            <h4 className="font-semibold text-slate-800">
              Admin User
            </h4>

            <p className="text-xs text-slate-500">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;