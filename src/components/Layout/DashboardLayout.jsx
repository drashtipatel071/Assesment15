import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

const DashboardLayout = () => {
  return (
    <div className="flex bg-slate-50 dark:bg-black min-h-screen">
      {/* Sidebar */}
      <Sidebar />

      {/* Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main
          className="
          flex-1
          overflow-y-auto
          p-6
          lg:p-8
          bg-gradient-to-br
          from-slate-50
          via-slate-100
          to-slate-200
          dark:from-black
          dark:via-black
          dark:to-black
          dark:bg-black
          "
        >
          {/* Dashboard Content */}
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;