import { lazy } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import DashboardLayout from
"../components/Layout/DashboardLayout";

const Dashboard = lazy(() =>
  import("../pages/Dashboard")
);

const Products = lazy(() =>
  import("../pages/Products")
);

const Users = lazy(() =>
  import("../pages/Users")
);

const AddProduct = lazy(() =>
  import("../pages/AddProduct")
);

const Reports = lazy(() =>
  import("../pages/Reports")
);

const Profile = lazy(() =>
  import("../pages/Profile")
);

const Notifications = lazy(() =>
  import("../pages/Notifications")
);

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={<DashboardLayout />}
        >
          <Route
            index
            element={<Dashboard />}
          />

          <Route
            path="products"
            element={<Products />}
          />

          <Route
            path="users"
            element={<Users />}
          />

          <Route
            path="add-product"
            element={<AddProduct />}
          />

          <Route
            path="reports"
            element={<Reports />}
          />

          <Route
            path="profile"
            element={<Profile />}
          />

          <Route
            path="notifications"
            element={<Notifications />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;