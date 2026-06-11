import { useEffect, useState } from "react";
import api from "../services/api";
import UserTable from "../components/tables/UserTable";
import {
  FaUsers,
  FaSearch,
  FaUserCheck,
} from "react-icons/fa";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] =
    useState([]);
  const [loading, setLoading] =
    useState(true);
  const [error, setError] =
    useState("");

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

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold dark:text-white">
          Users Management
        </h1>

        <p className="text-slate-500 mt-2 dark:text-slate-300">
          View and manage all registered users.
        </p>
      </div>

      {/* Stats Cards */}
      <div
        className="
        grid
        md:grid-cols-2
        gap-6
        "
      >
        <div
          className="
          bg-white
          rounded-3xl
          p-6
          shadow-lg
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
        </div>

        <div
          className="
          bg-white
          rounded-3xl
          p-6
          shadow-lg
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
        </div>
      </div>

      {/* Search Bar */}
      <div
        className="
        bg-white
        rounded-3xl
        shadow-lg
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
            rounded-2xl
            focus:outline-none
            focus:ring-2
            focus:ring-purple-500
            "
          />
        </div>
      </div>

      {/* Users Table */}
      <UserTable users={filteredUsers} />
    </div>
  );
};

export default Users;