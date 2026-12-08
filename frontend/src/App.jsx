
import "./App.css";
import { lazy, Suspense } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import NavBar from "./components/NavBar";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import BookAppointmentPage from "./pages/BookAppointmentPage";
import MyAppointmentsPage from "./pages/MyAppointmentsPage";
import ProtectedRoute from "./routes/ProtectedRoute";

const DoctorPanel = lazy(() => import("./pages/DoctorPanel"));

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <NavBar />

        <Suspense fallback={<p>Loading Doctor Panel...</p>}>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route
                path="/book-appointment"
                element={<BookAppointmentPage />}
              />
              <Route
                path="/my-appointments"
                element={<MyAppointmentsPage />}
              />
            </Route>

            {/* Doctor Only Route */}
            <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
              <Route
                path="/doctor-panel"
                element={<DoctorPanel />}
              />
            </Route>

            {/* Unknown Route */}
            <Route
              path="*"
              element={<Navigate to="/" replace />}
            />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
