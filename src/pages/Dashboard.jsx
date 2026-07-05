import {
  FaUsers,
  FaMoneyBill,
  FaBox,
  FaShoppingCart,
  FaArrowUp,
  FaPlus,
  FaDownload,
  FaArrowRight,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useCallback } from "react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import { motion } from "framer-motion";

import StatCard from "../components/cards/StatCard";

// Mock Data
const revenueData = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 6890 },
  { name: 'Jun', revenue: 8390 },
];

const trafficData = [
  { name: 'Direct', value: 400 },
  { name: 'Social', value: 300 },
  { name: 'Referral', value: 300 },
  { name: 'Organic', value: 200 },
];
const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const recentTransactions = [
  { id: '#TRX-091', user: 'Alex Stanton', amount: '$124.00', status: 'Completed', date: 'Today, 10:24 AM' },
  { id: '#TRX-092', user: 'Maria DB', amount: '$49.99', status: 'Pending', date: 'Today, 11:30 AM' },
  { id: '#TRX-093', user: 'John Doe', amount: '$899.00', status: 'Completed', date: 'Yesterday' },
  { id: '#TRX-094', user: 'Sarah Jane', amount: '$12.50', status: 'Failed', date: 'Yesterday' },
];

const Dashboard = () => {
  const navigate = useNavigate();

  const handleNavigate = useCallback((path) => {
    navigate(path);
  }, [navigate]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-500/20 text-green-500';
      case 'Pending': return 'bg-yellow-500/20 text-yellow-500';
      case 'Failed': return 'bg-red-500/20 text-red-500';
      default: return 'bg-slate-500/20 text-slate-500';
    }
  }

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >

      {/* Welcome Banner - Advanced */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-[32px] p-8 md:p-12 text-white shadow-2xl bg-slate-900"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/80 to-blue-600/80 z-10 mix-blend-multiply"></div>
        
        {/* Animated Background Elements */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-[100px] opacity-60 z-0"
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-20 -right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-[100px] opacity-60 z-0"
        />

        <div className="relative z-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-md">
              Welcome Back, Admin 👋
            </h1>
            <p className="text-lg text-purple-100/90 leading-relaxed font-medium">
              Your business is growing! Revenue is up by 18% this week. Monitor your users, track products, and analyze performance effortlessly.
            </p>
          </div>

          <div className="flex gap-4 w-full lg:w-auto">
            <button
              onClick={() => handleNavigate('/add-product')}
              className="flex-1 lg:flex-none bg-white text-purple-700 px-6 py-3.5 rounded-2xl font-bold hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 flex justify-center items-center gap-2"
            >
              <FaPlus />
              New Product
            </button>

            <button
              className="flex-1 lg:flex-none bg-black/30 backdrop-blur-md border border-white/20 text-white px-6 py-3.5 rounded-2xl font-bold hover:bg-black/50 transition-all duration-300 flex justify-center items-center gap-2"
            >
              <FaDownload />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total Users" value="12,450" icon={<FaUsers />} color="gradient-primary" />
        <StatCard title="Total Revenue" value="$24,500" icon={<FaMoneyBill />} color="gradient-success" />
        <StatCard title="Active Orders" value="845" icon={<FaShoppingCart />} color="gradient-warning" />
        <StatCard title="Products" value="320" icon={<FaBox />} color="gradient-danger" />
      </motion.div>

      {/* Main Analytics Row */}
      <motion.div variants={itemVariants} className="grid lg:grid-cols-3 gap-6">
        
        {/* Revenue Area Chart */}
        <div className="lg:col-span-2 glass-card-premium rounded-[32px] p-6 shadow-lg border border-white/10 relative overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
                Revenue Overview
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Monthly earnings summary</p>
            </div>
            <span className="bg-green-500/20 text-green-500 px-4 py-1.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-[0_0_15px_rgba(34,197,94,0.3)]">
              <FaArrowUp /> +18.5%
            </span>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    background: 'rgba(15, 23, 42, 0.8)',
                    backdropFilter: 'blur(12px)',
                    color: '#fff',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                  }}
                  itemStyle={{ color: '#a855f7', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="url(#colorRev)" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorRev)"
                  activeDot={{ r: 8, fill: '#8b5cf6', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Traffic Sources Pie Chart */}
        <div className="glass-card-premium rounded-[32px] p-6 shadow-lg border border-white/10 flex flex-col">
          <h2 className="text-xl font-bold mb-2 dark:text-white">Traffic Sources</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Where your users come from</p>
          
          <div className="flex-1 flex items-center justify-center min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {trafficData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', background: 'rgba(15, 23, 42, 0.9)', border: 'none', color: '#fff' }}
                />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </motion.div>

      {/* Recent Transactions Table */}
      <motion.div variants={itemVariants} className="glass-card-premium rounded-[32px] p-6 lg:p-8 shadow-lg border border-white/10">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold dark:text-white">Recent Transactions</h2>
          <button 
            onClick={() => handleNavigate('/reports')}
            className="text-sm font-semibold text-purple-500 hover:text-purple-400 flex items-center gap-2 transition"
          >
            View All <FaArrowRight />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-slate-500 dark:text-slate-400 text-sm">
                <th className="py-4 px-4 font-medium">Transaction ID</th>
                <th className="py-4 px-4 font-medium">User</th>
                <th className="py-4 px-4 font-medium">Date</th>
                <th className="py-4 px-4 font-medium">Amount</th>
                <th className="py-4 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx, idx) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={tx.id} 
                  className="border-b border-white/5 hover:bg-white/5 transition group"
                >
                  <td className="py-4 px-4 font-semibold text-slate-700 dark:text-slate-200">{tx.id}</td>
                  <td className="py-4 px-4 font-medium text-slate-600 dark:text-slate-300 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                      {tx.user.charAt(0)}
                    </div>
                    {tx.user}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-500 dark:text-slate-400">{tx.date}</td>
                  <td className="py-4 px-4 font-bold text-slate-700 dark:text-slate-100">{tx.amount}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(tx.status)}`}>
                      {tx.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default Dashboard;