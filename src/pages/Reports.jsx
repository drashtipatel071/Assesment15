import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line
} from "recharts";
import { FaChartBar, FaDownload, FaPrint } from "react-icons/fa";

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

const Reports = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight dark:text-white drop-shadow-md flex items-center gap-3">
            <FaChartBar className="text-neon-purple" />
            Detailed Reports
          </h1>
          <p className="text-slate-500 mt-2 dark:text-slate-300">
            Analyze your business performance with in-depth metrics.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white dark:bg-[#12141a] text-slate-700 dark:text-white px-5 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 transition flex items-center gap-2 shadow-sm">
            <FaPrint />
            Print
          </button>
          <button className="bg-gradient-to-r from-neon-purple to-neon-blue text-white px-5 py-3 rounded-xl font-semibold hover:opacity-90 transition flex items-center gap-2 shadow-neon">
            <FaDownload />
            Export CSV
          </button>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div variants={itemVariants} className="glass-card-premium rounded-[24px] p-6 h-[400px]">
          <h2 className="text-xl font-bold mb-6 dark:text-white">Sales Distribution</h2>
          <ResponsiveContainer width="100%" height="80%">
            <BarChart data={salesData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  background: 'rgba(18, 20, 26, 0.9)',
                  color: '#fff'
                }} 
              />
              <Legend wrapperStyle={{ paddingTop: '20px' }} />
              <Bar dataKey="online" fill="#b14bf4" radius={[4, 4, 0, 0]} name="Online Sales" />
              <Bar dataKey="retail" fill="#00f0ff" radius={[4, 4, 0, 0]} name="Retail Sales" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card-premium rounded-[24px] p-6 h-[400px]">
          <h2 className="text-xl font-bold mb-6 dark:text-white">User Growth Trend</h2>
          <ResponsiveContainer width="100%" height="80%">
            <LineChart data={userGrowthData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip 
                contentStyle={{ 
                  borderRadius: '16px', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  background: 'rgba(18, 20, 26, 0.9)',
                  color: '#fff'
                }} 
              />
              <Line type="monotone" dataKey="users" stroke="#f44b8d" strokeWidth={4} dot={{ r: 6, fill: '#12141a', stroke: '#f44b8d', strokeWidth: 2 }} activeDot={{ r: 8 }} name="Active Users" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

    </motion.div>
  );
};

export default Reports;
