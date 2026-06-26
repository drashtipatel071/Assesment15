import { useEffect, useState } from "react";
import api from "../services/api";
import UserTable from "../components/tables/UserTable";
import {
  FaUsers,
  FaSearch,
  FaUserCheck,
  FaTimes,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] =
    useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");

  const [selectedUser, setSelectedUser] = useState(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editFormData, setEditFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");

        setUsers(res.data);
        setFilteredUsers(res.data);
      } catch (err) {
        setError("Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSearch = (e) => {
    const value =
      e.target.value.toLowerCase();

    const filtered = users.filter(
      (user) =>
        user.name
          .toLowerCase()
          .includes(value) ||
        user.email
          .toLowerCase()
          .includes(value)
    );

    setFilteredUsers(filtered);
  };

  const handleView = (user) => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditFormData({ name: user.name, email: user.email });
    setIsEditModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/users/${id}`);
        setUsers(users.filter((user) => user.id !== id));
        setFilteredUsers(filteredUsers.filter((user) => user.id !== id));
      } catch (err) {
        alert("Failed to delete user");
      }
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${selectedUser.id}`, editFormData);
      const updatedUser = { ...selectedUser, ...editFormData };
      setUsers(users.map((user) => (user.id === selectedUser.id ? updatedUser : user)));
      setFilteredUsers(
        filteredUsers.map((user) => (user.id === selectedUser.id ? updatedUser : user))
      );
      setIsEditModalOpen(false);
    } catch (err) {
      alert("Failed to update user");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-72">
        <div
          className="
          h-12
          w-12
          border-4
          border-purple-500
          border-t-transparent
          rounded-full
          animate-spin
          "
        />
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="
        bg-red-100
        text-red-600
        p-5
        rounded-2xl
        "
      >
        {error}
      </div>
    );
  }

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

      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-4xl font-extrabold tracking-tight dark:text-white drop-shadow-md">
          Users Management
        </h1>

        <p className="text-slate-500 mt-2 dark:text-slate-300">
          View and manage all registered users.
        </p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={itemVariants}
        className="
        grid
        md:grid-cols-2
        gap-6
        "
      >
        <motion.div
          whileHover={{ y: -5, scale: 1.02 }}
          className="
          glass-card-premium
          rounded-[24px]
          p-6
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
              h-14
              w-14
              rounded-2xl
              bg-purple-100
              text-purple-600
              flex
              items-center
              justify-center
              text-2xl
              "
            >
              <FaUsers />
            </div>

            <div>
              <h3 className="text-slate-500">
                Total Users
              </h3>

              <h2 className="text-3xl font-bold">
                {users.length}
              </h2>
            </div>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -5, scale: 1.02 }}
          className="
          glass-card-premium
          rounded-[24px]
          p-6
          "
        >
          <div className="flex items-center gap-4">
            <div
              className="
              h-14
              w-14
              rounded-2xl
              bg-green-100
              text-green-600
              flex
              items-center
              justify-center
              text-2xl
              "
            >
              <FaUserCheck />
            </div>

            <div>
              <h3 className="text-slate-500">
                Active Users
              </h3>

              <h2 className="text-3xl font-bold">
                {users.length}
              </h2>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        variants={itemVariants}
        className="
        glass-card-premium
        rounded-[24px]
        p-5
        "
      >
        <div className="relative">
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
            placeholder="Search users..."
            onChange={handleSearch}
            className="
            w-full
            pl-12
            pr-4
            py-3
            border
            border-slate-200
            dark:border-white/10
            dark:bg-white/5
            dark:text-white
            rounded-2xl
            focus:outline-none
            focus:ring-2
            focus:ring-neon-purple
            transition-all
            "
          />
        </div>
      </motion.div>

      {/* Users Table */}
      <motion.div variants={itemVariants}>
        <UserTable 
          users={filteredUsers} 
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </motion.div>

      {/* Modals wrapped in AnimatePresence */}
      <AnimatePresence>
        {/* View Modal */}
        {isViewModalOpen && selectedUser && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass-card-premium bg-white/80 dark:bg-[#12141a]/90 rounded-[32px] p-8 w-full max-w-md shadow-2xl border border-white/20 dark:border-white/10"
            >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">User Details</h2>
              <button onClick={() => setIsViewModalOpen(false)} className="text-slate-500 hover:text-slate-800">
                <FaTimes />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-slate-500 block">Name</label>
                <p className="font-semibold text-lg">{selectedUser.name}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500 block">Email</label>
                <p className="font-semibold text-lg">{selectedUser.email}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500 block">ID</label>
                <p className="font-semibold text-lg">#{selectedUser.id}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500 block">Status</label>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">Active</span>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setIsViewModalOpen(false)}
                className="bg-slate-100/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 px-6 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-white/20 transition font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Edit Modal */}
      {isEditModalOpen && selectedUser && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass-card-premium bg-white/80 dark:bg-[#12141a]/90 rounded-[32px] p-8 w-full max-w-md shadow-2xl border border-white/20 dark:border-white/10"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Edit User</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="text-slate-500 hover:text-slate-800">
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div>
                <label className="text-sm text-slate-500 block mb-1">Name</label>
                <input 
                  type="text" 
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({...editFormData, name: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-neon-purple transition-all"
                  required
                />
              </div>
              <div>
                <label className="text-sm text-slate-500 block mb-1">Email</label>
                <input 
                  type="email" 
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 dark:border-white/10 bg-white/50 dark:bg-white/5 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-neon-purple transition-all"
                  required
                />
              </div>
              <div className="mt-8 flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="bg-slate-100/50 dark:bg-white/10 text-slate-700 dark:text-slate-200 px-6 py-2 rounded-xl hover:bg-slate-200 dark:hover:bg-white/20 transition font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="bg-gradient-to-r from-neon-purple to-neon-blue text-white px-6 py-2 rounded-xl hover:scale-105 transition shadow-neon font-medium"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Users;