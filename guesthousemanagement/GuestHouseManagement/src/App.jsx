
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import { useGuestHouse } from "./context/GuestHouseContext";

// Login
import Login from "./pages/Login";

// Layouts
import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminCleaningSchedule from "./pages/admin/AdminCleaningSchedule";
import AdminWashingMachine from "./pages/admin/AdminWashingMachine";
import AdminBeds from "./pages/admin/AdminBeds";
import AdminIssues from "./pages/admin/AdminIssues";
import AdminGuestHouseSettings from "./pages/admin/AdminGuestHouseSettings";

// User Pages
import UserDashboard from "./pages/user/UserDashboard";
import UserCleaning from "./pages/user/UserCleaning";
import UserWashingMachine from "./pages/user/UserWashingMachine";
import UserBeds from "./pages/user/UserBeds";
import UserLocation from "./pages/user/UserLocation";
import UserRaiseIssue from "./pages/user/UserRaiseIssue";
import UserMyIssues from "./pages/user/UserMyIssues";

// Protected Route
function ProtectedRoute({ allowedRole }) {
  const { currentUser } = useGuestHouse();

  // If user is not logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // If user has the wrong role
  if (currentUser.role !== allowedRole) {
    if (currentUser.role === "ADMIN") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    return <Navigate to="/user/dashboard" replace />;
  }

  return <Outlet />;
}

// Main App
function App() {
  const { currentUser } = useGuestHouse();

  const dashboardPath = !currentUser
    ? "/login"
    : currentUser.role === "ADMIN"
      ? "/admin/dashboard"
      : "/user/dashboard";

  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route
          path="/"
          element={<Navigate to={dashboardPath} replace />}
        />

        {/* Login Route */}
        <Route
          path="/login"
          element={
            currentUser
              ? <Navigate to={dashboardPath} replace />
              : <Login />
          }
        />

        {/* ADMIN ROUTES */}
        <Route element={<ProtectedRoute allowedRole="ADMIN" />}>
          <Route path="/admin" element={<AdminLayout />}>

            <Route
              index
              element={<Navigate to="/admin/dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<AdminDashboard />}
            />

            <Route
              path="users"
              element={<AdminUsers />}
            />

            <Route
              path="cleaning"
              element={<AdminCleaningSchedule />}
            />

            <Route
              path="washing-machine"
              element={<AdminWashingMachine />}
            />

          <Route
  path="settings"
  element={<AdminGuestHouseSettings />}
/>

            <Route
              path="beds"
              element={<AdminBeds />}
            />

            <Route
              path="issues"
              element={<AdminIssues />}
            />

          </Route>
        </Route>

        {/* USER ROUTES */}
        <Route element={<ProtectedRoute allowedRole="USER" />}>
          <Route path="/user" element={<UserLayout />}>

            <Route
              index
              element={<Navigate to="/user/dashboard" replace />}
            />

            <Route
              path="dashboard"
              element={<UserDashboard />}
            />

            <Route
              path="cleaning"
              element={<UserCleaning />}
            />

            <Route
              path="washing-machine"
              element={<UserWashingMachine />}
            />

            <Route
              path="beds"
              element={<UserBeds />}
            />

            <Route
              path="location"
              element={<UserLocation />}
            />

            <Route
              path="raise-issue"
              element={<UserRaiseIssue />}
            />

            <Route
              path="my-issues"
              element={<UserMyIssues />}
            />

          </Route>
        </Route>

        {/* Invalid Route */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
