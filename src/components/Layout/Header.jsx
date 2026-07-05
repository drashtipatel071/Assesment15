import {
  FaBell,
  FaSearch,
  FaUserCircle,
  FaMoon,
  FaSun,
  FaEnvelope,
} from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useDashboard } from "../../context/DashboardContext";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const { theme, setTheme } = useDashboard();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const [openDropdown, setOpenDropdown] = useState(null);
  const headerRef = useRef(null);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    const query = value.trim().toLowerCase();
    
    if (query.length >= 3) {
      const routes = [
        { name: "dashboard", path: "/" },
        { name: "home", path: "/" },
        { name: "products", path: "/products" },
        { name: "users", path: "/users" },
        { name: "reports", path: "/reports" },
        { name: "profile", path: "/profile" },
        { name: "add product", path: "/add-product" },
      ];
      
      const matches = routes.filter(r => r.name.startsWith(query));
      
      // Navigate only if there is exactly one match to avoid ambiguity
      // (e.g., 'pro' matches both 'products' and 'profile', so it waits for more letters)
      if (matches.length === 1) {
        navigate(matches[0].path);
        setSearchQuery(""); // Clear after searching
      }
    }
  };

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdownVariants = {
    hidden: { opacity: 0, y: 10, scale: 0.95, pointerEvents: "none" },
    visible: { opacity: 1, y: 0, scale: 1, pointerEvents: "auto", transition: { type: "spring", stiffness: 300, damping: 24 } },
    exit: { opacity: 0, y: 10, scale: 0.95, transition: { duration: 0.2 } }
  };
  
  return (
    <motion.header
      ref={headerRef}
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
      className="
      sticky
      top-0
      z-50
      bg-white/70
      dark:bg-[#0b0c10]/70
      backdrop-blur-glass
      border-b
      border-slate-200
      dark:border-white/5
      px-8
      py-4
      flex
      justify-between
      items-center
      shadow-sm
      "
    >
      {/* Left Section */}
      <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          Dashboard Overview
        </h1>

        <p className="text-slate-500 text-sm mt-1 dark:text-slate-300">
          Welcome back 👋 Here's what's happening today.
        </p>
      </motion.div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="relative hidden md:block">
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
            placeholder="Search pages (e.g. Products)..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="
            pl-11
            pr-4
            py-3
            w-72
            rounded-2xl
            border
            border-slate-200
            bg-white/50
            dark:bg-white/5
            dark:border-white/10
            dark:text-white
            focus:outline-none
            focus:ring-2
            focus:ring-neon-purple
            transition-all
            "
          />
        </motion.div>

        {/* Message Icon */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpenDropdown(openDropdown === 'messages' ? null : 'messages')}
            className="
            relative
            p-3
            rounded-xl
            bg-neon-purple/10
            text-neon-purple
            hover:bg-neon-purple/20
            transition
            dark:bg-neon-purple/20
            dark:hover:bg-neon-purple/30
            dark:text-purple-300
            "
          >
            <FaEnvelope />
          </motion.button>
          <AnimatePresence>
            {openDropdown === 'messages' && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 mt-3 w-72 bg-white dark:bg-[#12141a] rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-200 dark:border-white/10">
                  <h3 className="font-semibold text-slate-800 dark:text-white">Messages</h3>
                </div>
                <div className="p-4 text-center text-sm text-slate-500 dark:text-slate-400">
                  No new messages.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notification */}
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpenDropdown(openDropdown === 'notifications' ? null : 'notifications')}
            className="
            relative
            p-3
            rounded-xl
            bg-neon-purple/10
            text-neon-purple
            hover:bg-neon-purple/20
            transition
            dark:bg-neon-purple/20
            dark:hover:bg-neon-purple/30
            dark:text-purple-300
            "
          >
            <FaBell />

            <span
              className="
              absolute
              -top-1
              -right-1
              bg-neon-pink
              text-white
              text-xs
              h-5
              w-5
              rounded-full
              flex
              items-center
              justify-center
              animate-pulse-slow
              "
            >
              3
            </span>
          </motion.button>
          <AnimatePresence>
            {openDropdown === 'notifications' && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#12141a] rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 overflow-hidden z-50"
              >
                <div className="p-4 border-b border-slate-200 dark:border-white/10 flex justify-between items-center">
                  <h3 className="font-semibold text-slate-800 dark:text-white">Notifications</h3>
                  <span className="text-xs text-neon-purple cursor-pointer hover:underline">Mark all as read</span>
                </div>
                <div className="flex flex-col">
                  <div className="p-4 border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer transition">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">New User Registered</p>
                    <p className="text-xs text-slate-500 mt-1">2 minutes ago</p>
                  </div>
                  <div className="p-4 border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer transition">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">Product Stock Low</p>
                    <p className="text-xs text-slate-500 mt-1">1 hour ago</p>
                  </div>
                  <div className="p-4 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer transition">
                    <p className="text-sm font-medium text-slate-800 dark:text-white">Weekly Report Ready</p>
                    <p className="text-xs text-slate-500 mt-1">Yesterday</p>
                  </div>
                </div>
                <div 
                  onClick={() => {
                    setOpenDropdown(null);
                    navigate('/notifications');
                  }}
                  className="p-3 bg-slate-50 dark:bg-white/5 text-center text-sm text-neon-purple font-medium cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10 transition"
                >
                  View all notifications
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Theme Button */}
        <motion.button
          whileHover={{ scale: 1.05, rotate: 180 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          onClick={handleThemeToggle}
          className="
          p-3
          rounded-xl
          bg-neon-purple/10
          text-neon-purple
          hover:bg-neon-purple/20
          transition
          dark:bg-neon-purple/20
          dark:hover:bg-neon-purple/30
          dark:text-purple-300
          "
        >
          {theme === 'dark' ? <FaSun className="text-yellow-400" /> : <FaMoon className="text-slate-700" />}
        </motion.button>

        {/* Profile */}
        <div className="relative">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setOpenDropdown(openDropdown === 'profile' ? null : 'profile')}
            className="
            flex
            items-center
            gap-3
            bg-slate-100/80
            px-3
            py-2
            rounded-2xl
            cursor-pointer
            dark:bg-white/5
            dark:hover:bg-white/10
            dark:text-white
            transition
            "
          >
            <FaUserCircle
              className="text-4xl text-neon-purple drop-shadow-[0_0_8px_rgba(177,75,244,0.5)]"
            />

            <div className="hidden md:block">
              <h4 className="font-semibold text-slate-800 dark:text-white">
                Drashti Patel
              </h4>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Administrator
              </p>
            </div>
          </motion.div>
          <AnimatePresence>
            {openDropdown === 'profile' && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#12141a] rounded-2xl shadow-xl border border-slate-200 dark:border-white/10 overflow-hidden z-50 py-2"
              >
                <Link 
                  to="/profile"
                  onClick={() => setOpenDropdown(null)}
                  className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-white/10 cursor-pointer transition text-sm font-medium text-slate-700 dark:text-slate-200"
                >
                  My Profile
                </Link>
                <div className="border-t border-slate-200 dark:border-white/10 my-1"></div>
                <div className="px-4 py-2 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer transition text-sm font-medium text-red-600 dark:text-red-400">
                  Sign out
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;