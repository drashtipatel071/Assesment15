import {
  FaEdit,
  FaTrash,
  FaEye,
} from "react-icons/fa";

const UserTable = ({ users, onView, onEdit, onDelete }) => {
  return (
    <div
      className="
      glass-card
      rounded-3xl
      shadow-premium
      overflow-hidden
      "
    >
      {/* Header */}
      <div className="p-6 border-b">
        <h2 className="text-2xl font-bold">
          User Management
        </h2>

        <p className="text-slate-500 mt-1">
          Manage and monitor all users
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead
            className="
            bg-slate-100
            text-slate-700
            "
          >
            <tr>
              <th className="p-4 text-left">
                User
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="
                border-b
                hover:bg-slate-50
                transition
                "
              >
                {/* User */}
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="
                      h-12
                      w-12
                      rounded-full
                      bg-gradient-to-r
                      from-purple-500
                      to-pink-500
                      text-white
                      flex
                      items-center
                      justify-center
                      font-bold
                      "
                    >
                      {user.name?.charAt(0)}
                    </div>

                    <div>
                      <p className="font-semibold">
                        {user.name}
                      </p>

                      <p className="text-sm text-slate-500">
                        ID #{user.id}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Email */}
                <td className="p-4 text-slate-600">
                  {user.email}
                </td>

                {/* Status */}
                <td className="p-4">
                  <span
                    className="
                    bg-green-100
                    text-green-700
                    px-3
                    py-1
                    rounded-full
                    text-sm
                    font-medium
                    "
                  >
                    Active
                  </span>
                </td>

                {/* Actions */}
                <td className="p-4">
                  <div className="flex gap-3">
                    <button
                      onClick={() => onView(user)}
                      className="
                      px-3
                      py-1
                      rounded-lg
                      bg-blue-100
                      text-blue-600
                      hover:bg-blue-200
                      transition
                      font-medium
                      "
                      title="View"
                    >
                      View
                    </button>

                    <button
                      onClick={() => onEdit(user)}
                      className="
                      px-3
                      py-1
                      rounded-lg
                      bg-yellow-100
                      text-yellow-600
                      hover:bg-yellow-200
                      transition
                      font-medium
                      "
                      title="Edit"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(user.id)}
                      className="
                      px-3
                      py-1
                      rounded-lg
                      bg-red-100
                      text-red-600
                      hover:bg-red-200
                      transition
                      font-medium
                      "
                      title="Delete"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {users.length === 0 && (
          <div className="p-10 text-center text-slate-500">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTable;