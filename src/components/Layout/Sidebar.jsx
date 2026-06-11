import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBox,
  FaPlus,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside
      className="
      w-72
      bg-gradient-to-b
      from-slate-950
      via-slate-900
      to-purple-950
      text-white
      min-h-screen
      "
    >
      <h2
        className="
        p-6
        text-2xl
        font-bold
        "
      >
        Admin Panel
      </h2>

      <nav className="flex flex-col">
        <NavLink
          to="/"
          className="mx-3 my-1 p-4 rounded-xl hover:bg-slate-800"
        >
          <FaHome className="inline mr-3" />
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          className="mx-3 my-1 p-4 rounded-xl hover:bg-slate-800"
        >
          <FaBox className="inline mr-3" />
          Products
        </NavLink>

        <NavLink
          to="/users"
          className="mx-3 my-1 p-4 rounded-xl hover:bg-slate-800"
        >
          <FaUsers className="inline mr-3" />
          Users
        </NavLink>

        <NavLink
          to="/add-product"
          className="mx-3 my-1 p-4 rounded-xl hover:bg-slate-800"
        >
          <FaPlus className="inline mr-3" />
          Add Product
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;