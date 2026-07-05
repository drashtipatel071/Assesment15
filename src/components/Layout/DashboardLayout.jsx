import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { motion, AnimatePresence } from "framer-motion";

const DashboardLayout = () => {
  const location = useLocation();

  return (
    <div className="flex bg-slate-50 dark:bg-dark-bg h-screen w-full text-slate-800 dark:text-slate-200 overflow-hidden relative">
      {/* Background ambient light for advanced mode */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-500/20 dark:bg-purple-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/20 dark:bg-blue-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />

      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="flex-1 flex flex-col z-10 overflow-hidden">
        <Header />

        <main
          className="
          flex-1
          overflow-y-auto
          p-6
          lg:p-8
          bg-white/40
          dark:bg-[#0b0c10]/40
          backdrop-blur-3xl
          "
        >
          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;