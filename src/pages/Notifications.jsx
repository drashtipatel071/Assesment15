import { motion } from "framer-motion";
import { FaBell } from "react-icons/fa";

const notifications = [
  {
    id: 1,
    title: "New User Registered",
    time: "2 minutes ago",
    description: "A new user 'Alex Stanton' has just created an account.",
    unread: true
  },
  {
    id: 2,
    title: "Product Stock Low",
    time: "1 hour ago",
    description: "The stock for 'Nike Air Max' is running low. Only 8 items left.",
    unread: true
  },
  {
    id: 3,
    title: "Weekly Report Ready",
    time: "Yesterday",
    description: "Your weekly performance and sales report is ready to download.",
    unread: false
  },
];

const Notifications = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-extrabold tracking-tight dark:text-white drop-shadow-md flex items-center gap-3">
          <FaBell className="text-neon-purple" /> Notifications
        </h1>
        <p className="text-slate-500 mt-2 dark:text-slate-300">
          View all your recent alerts and updates.
        </p>
      </motion.div>

      {/* Notifications List */}
      <motion.div variants={itemVariants} className="glass-card-premium rounded-[24px] p-6 lg:p-8 shadow-lg border border-white/10">
        <div className="space-y-4">
          {notifications.map((notification) => (
            <motion.div
              key={notification.id}
              whileHover={{ scale: 1.01 }}
              className={`p-5 rounded-2xl transition border ${notification.unread ? 'bg-purple-500/10 border-purple-500/20 dark:bg-purple-500/20 dark:border-purple-500/30' : 'bg-slate-50 dark:bg-white/5 border-slate-100 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10'}`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className={`font-semibold ${notification.unread ? 'text-purple-600 dark:text-purple-400' : 'text-slate-800 dark:text-white'}`}>
                  {notification.title}
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium bg-slate-200 dark:bg-slate-800 px-2 py-1 rounded-full">
                  {notification.time}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {notification.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Notifications;
