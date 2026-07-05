import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  ComposedChart, Area
} from "recharts";
import { FaChartBar, FaDownload, FaCalendarAlt, FaFilter } from "react-icons/fa";

// Mock Data
const salesData = [
  { name: 'Week 1', online: 4000, retail: 2400 },
  { name: 'Week 2', online: 3000, retail: 1398 },
  { name: 'Week 3', online: 2000, retail: 9800 },
  { name: 'Week 4', online: 2780, retail: 3908 },
];

const userGrowthData = [
  { name: 'Jan', users: 400 },
  { name: 'Feb', users: 800 },
  { name: 'Mar', users: 1500 },
  { name: 'Apr', users: 2400 },
  { name: 'May', users: 3200 },
  { name: 'Jun', users: 4800 },
];

const engagementData = [
  { subject: 'Dashboard', A: 120, B: 110, fullMark: 150 },
  { subject: 'Products', A: 98, B: 130, fullMark: 150 },
  { subject: 'Users', A: 86, B: 130, fullMark: 150 },
  { subject: 'Reports', A: 99, B: 100, fullMark: 150 },
  { subject: 'Settings', A: 85, B: 90, fullMark: 150 },
  { subject: 'Profile', A: 65, B: 85, fullMark: 150 },
];

const revenueVsCostData = [
  { name: 'Q1', revenue: 590, cost: 800 },
  { name: 'Q2', revenue: 868, cost: 967 },
  { name: 'Q3', revenue: 1397, cost: 1098 },
  { name: 'Q4', revenue: 1480, cost: 1200 },
];

const Reports = () => {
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

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 pb-10"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight dark:text-white drop-shadow-md flex items-center gap-3">
            <FaChartBar className="text-neon-purple" />
            Detailed Reports
          </h1>
          <p className="text-slate-500 mt-2 dark:text-slate-400">
            Advanced analytics, engagement metrics, and financial breakdowns.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button className="bg-white/5 backdrop-blur-md text-slate-700 dark:text-white px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition flex items-center gap-2 text-sm font-semibold">
            <FaCalendarAlt />
            Last 30 Days
          </button>
          <button className="bg-white/5 backdrop-blur-md text-slate-700 dark:text-white px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition flex items-center gap-2 text-sm font-semibold">
            <FaFilter />
            Filters
          </button>
          <button className="bg-gradient-to-r from-neon-purple to-neon-blue text-white px-5 py-2.5 rounded-xl font-bold hover:scale-105 transition flex items-center gap-2 shadow-neon text-sm">
            <FaDownload />
            Export CSV
          </button>
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card-premium rounded-[24px] p-6 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-[40px] -mr-10 -mt-10"></div>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Total Sales</p>
          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">$84,250</h3>
          <p className="text-sm text-green-500 font-semibold">+12.5% from last month</p>
        </div>
        <div className="glass-card-premium rounded-[24px] p-6 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-[40px] -mr-10 -mt-10"></div>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Avg. Conversion Rate</p>
          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">4.8%</h3>
          <p className="text-sm text-green-500 font-semibold">+1.2% from last month</p>
        </div>
        <div className="glass-card-premium rounded-[24px] p-6 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/20 rounded-full blur-[40px] -mr-10 -mt-10"></div>
          <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Customer Retention</p>
          <h3 className="text-3xl font-extrabold text-slate-800 dark:text-white mb-2">85%</h3>
          <p className="text-sm text-red-500 font-semibold">-2.1% from last month</p>
        </div>
      </motion.div>

      {/* Primary Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sales Distribution Bar Chart */}
        <motion.div variants={itemVariants} className="glass-card-premium rounded-[32px] p-6 h-[450px] shadow-lg border border-white/10">
          <h2 className="text-xl font-bold mb-1 dark:text-white">Sales Channels</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Online vs Retail weekly breakdown</p>
          
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={salesData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }} barGap={8}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  background: 'rgba(15, 23, 42, 0.9)',
                  color: '#fff',
                  backdropFilter: 'blur(10px)'
                }} 
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
              <Bar dataKey="online" fill="#b14bf4" radius={[6, 6, 0, 0]} name="Online Sales" maxBarSize={40} />
              <Bar dataKey="retail" fill="#00f0ff" radius={[6, 6, 0, 0]} name="Retail Sales" maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Revenue vs Cost Composed Chart */}
        <motion.div variants={itemVariants} className="glass-card-premium rounded-[32px] p-6 h-[450px] shadow-lg border border-white/10">
          <h2 className="text-xl font-bold mb-1 dark:text-white">Financial Overview</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Quarterly Revenue vs Cost</p>
          
          <ResponsiveContainer width="100%" height="80%">
            <ComposedChart data={revenueVsCostData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(15, 23, 42, 0.9)', color: '#fff', backdropFilter: 'blur(10px)'
                }} 
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} iconType="circle" />
              <Area type="monotone" dataKey="cost" fill="url(#colorCost)" stroke="#f43f5e" strokeWidth={2} name="Operational Cost" />
              <Bar dataKey="revenue" barSize={30} fill="#3b82f6" radius={[6, 6, 0, 0]} name="Total Revenue" />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* User Growth Line Chart */}
        <motion.div variants={itemVariants} className="glass-card-premium rounded-[32px] p-6 h-[400px] shadow-lg border border-white/10">
          <h2 className="text-xl font-bold mb-1 dark:text-white">User Growth Trend</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Monthly active users (MAU)</p>
          
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={userGrowthData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} dy={10} />
              <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(15, 23, 42, 0.9)', color: '#fff' }} 
              />
              <Line type="monotone" dataKey="users" stroke="#f44b8d" strokeWidth={4} dot={{ r: 6, fill: '#12141a', stroke: '#f44b8d', strokeWidth: 2 }} activeDot={{ r: 8, strokeWidth: 0, fill: '#fff' }} name="Active Users" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Feature Engagement Radar Chart */}
        <motion.div variants={itemVariants} className="glass-card-premium rounded-[32px] p-6 h-[400px] shadow-lg border border-white/10 flex flex-col">
          <h2 className="text-xl font-bold mb-1 dark:text-white">Feature Engagement</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">User interaction across modules</p>
          
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={engagementData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar name="Free Users" dataKey="B" stroke="#00f0ff" strokeWidth={2} fill="#00f0ff" fillOpacity={0.3} />
                <Radar name="Pro Users" dataKey="A" stroke="#b14bf4" strokeWidth={2} fill="#b14bf4" fillOpacity={0.5} />
                <Legend wrapperStyle={{ paddingTop: '10px' }} iconType="circle" />
                <Tooltip contentStyle={{ borderRadius: '12px', background: 'rgba(15, 23, 42, 0.9)', border: 'none', color: '#fff' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

    </motion.div>
  );
};

export default Reports;
