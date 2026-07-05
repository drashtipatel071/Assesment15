import { motion } from "framer-motion";
import { FaUserCircle, FaEnvelope, FaPhone, FaMapMarkerAlt, FaBriefcase, FaCalendarAlt } from "react-icons/fa";

const Profile = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
            My Profile
          </h2>
          <p className="text-slate-500 text-sm mt-1 dark:text-slate-400">
            View and manage your personal details.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1"
        >
          <div className="bg-white/70 dark:bg-[#0b0c10]/70 backdrop-blur-md rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-sm text-center flex flex-col items-center">
            <div className="relative mb-6">
              <div className="w-32 h-32 rounded-full bg-neon-purple/10 flex items-center justify-center border-4 border-white dark:border-[#12141a] shadow-lg">
                <FaUserCircle className="text-8xl text-neon-purple drop-shadow-[0_0_15px_rgba(177,75,244,0.6)]" />
              </div>
              <span className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 border-2 border-white dark:border-[#12141a] rounded-full"></span>
            </div>

            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-1">Drashti Patel</h3>
            <p className="text-neon-purple font-medium mb-6">Administrator</p>

            <div className="w-full border-t border-slate-200 dark:border-white/10 pt-6">
              <div className="flex justify-between items-center mb-4 text-slate-600 dark:text-slate-400">
                <span className="text-sm">Total Projects</span>
                <span className="font-semibold text-slate-800 dark:text-white">45</span>
              </div>
              <div className="flex justify-between items-center mb-4 text-slate-600 dark:text-slate-400">
                <span className="text-sm">Tasks Completed</span>
                <span className="font-semibold text-slate-800 dark:text-white">128</span>
              </div>
              <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                <span className="text-sm">Active Since</span>
                <span className="font-semibold text-slate-800 dark:text-white">Jan 2023</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Details & Settings */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 space-y-6"
        >
          <div className="bg-white/70 dark:bg-[#0b0c10]/70 backdrop-blur-md rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-sm">
            <h4 className="text-xl font-semibold text-slate-800 dark:text-white mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
              Personal Information
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center text-neon-purple shrink-0">
                  <FaEnvelope className="text-xl" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Email Address</p>
                  <p className="font-medium text-slate-800 dark:text-white">drashti.admin@example.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan shrink-0">
                  <FaPhone className="text-xl" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Phone Number</p>
                  <p className="font-medium text-slate-800 dark:text-white">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-neon-pink/10 flex items-center justify-center text-neon-pink shrink-0">
                  <FaMapMarkerAlt className="text-xl" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Location</p>
                  <p className="font-medium text-slate-800 dark:text-white">New York, USA</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 shrink-0">
                  <FaBriefcase className="text-xl" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Department</p>
                  <p className="font-medium text-slate-800 dark:text-white">Management & Operations</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/70 dark:bg-[#0b0c10]/70 backdrop-blur-md rounded-3xl p-8 border border-slate-200 dark:border-white/5 shadow-sm">
             <h4 className="text-xl font-semibold text-slate-800 dark:text-white mb-6 border-b border-slate-200 dark:border-white/10 pb-4">
              Recent Activity
            </h4>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  <FaCalendarAlt className="text-slate-500 dark:text-slate-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">Logged into the dashboard</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Today, 09:30 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                  <FaCalendarAlt className="text-slate-500 dark:text-slate-400" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">Approved 'Weekly Report Q2'</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Yesterday, 04:15 PM</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
