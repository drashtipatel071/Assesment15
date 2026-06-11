import {
  FaUsers,
  FaMoneyBill,
  FaBox,
  FaShoppingCart,
  FaArrowUp,
  FaPlus,
  FaDownload,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

import StatCard from "../components/cards/StatCard";

const data = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const handleNavigate = useCallback((path) => {
    navigate(path);
  }, [navigate]);
  return (
    <div className="space-y-8">

      {/* Welcome Banner */}
      <div
        className="
        bg-gradient-to-r
        from-purple-600
        to-pink-500
        rounded-3xl
        p-8
        text-white
        shadow-xl
        "
      >
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="mt-3 text-purple-100">
              Monitor users, products, revenue and performance from one place.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => handleNavigate('/add-product')}
              className="
              bg-white
              text-purple-700
              px-5
              py-3
              rounded-xl
              font-semibold
              hover:scale-105
              transition
              "
            >
              <FaPlus className="inline mr-2" />
              Add New
            </button>

            <button
              className="
              bg-black/20
              px-5
              py-3
              rounded-xl
              hover:bg-black/30
              transition
              "
            >
              <FaDownload className="inline mr-2" />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        "
      >
        <StatCard
          title="Users"
          value="12,450"
          icon={<FaUsers />}
          color="gradient-primary"
        />

        <StatCard
          title="Revenue"
          value="$24,500"
          icon={<FaMoneyBill />}
          color="gradient-success"
        />

        <StatCard
          title="Orders"
          value="845"
          icon={<FaShoppingCart />}
          color="gradient-warning"
        />

        <StatCard
          title="Products"
          value="320"
          icon={<FaBox />}
          color="gradient-danger"
        />
      </div>

      {/* Analytics Section */}
      <div
        className="
        grid
        lg:grid-cols-3
        gap-6
        "
      >
        {/* Performance Card */}
        <div
          className="
          lg:col-span-2
          bg-white
          dark:bg-slate-900
          rounded-3xl
          p-6
          shadow-lg
          "
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">
              Performance Overview
            </h2>

            <span
              className="
              text-green-600
              font-semibold
              "
            >
              <FaArrowUp className="inline mr-1" />
              +18%
            </span>
          </div>

          <div
            className="
            h-72
            rounded-2xl
            bg-white
            dark:bg-slate-800
            flex
            items-center
            justify-center
            text-slate-600
            dark:text-slate-300
            mt-4
            "
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8b5cf6" 
                  strokeWidth={3}
                  dot={{ r: 4, strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Activity Panel */}
        <div
          className="
          bg-white
          dark:bg-slate-900
          rounded-3xl
          p-6
          shadow-lg
          "
        >
          <h2 className="text-xl font-bold mb-5">
            Recent Activity
          </h2>

          <div className="space-y-4">

            <div className="flex gap-3">
              <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium">
                  New User Registered
                </p>
                <p className="text-sm text-slate-500">
                  2 minutes ago
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium">
                  Product Added
                </p>
                <p className="text-sm text-slate-500">
                  10 minutes ago
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <p className="font-medium">
                  New Order Received
                </p>
                <p className="text-sm text-slate-500">
                  35 minutes ago
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div
        className="
        bg-white
        dark:bg-slate-900
        rounded-3xl
        p-6
        shadow-lg
        "
      >
        <h2 className="text-xl font-bold mb-5">
          Quick Actions
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <button
            onClick={() => handleNavigate('/add-product')}
            className="
            p-5
            rounded-2xl
            border
            hover:bg-purple-50
            transition
            "
          >
            Add Product
          </button>

          <button
            onClick={() => handleNavigate('/users')}
            className="
            p-5
            rounded-2xl
            border
            hover:bg-blue-50
            transition
            "
          >
            Manage Users
          </button>

          <button
            onClick={() => handleNavigate('/')}
            className="
            p-5
            rounded-2xl
            border
            hover:bg-green-50
            transition
            "
          >
            View Reports
          </button>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;