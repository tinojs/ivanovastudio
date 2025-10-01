import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./pages/login/Login";
import ProtectedRoute from "./layouts/ProtectedRoute";
import Layout from "./layouts/Layout";
import DashboardPage from "./pages/dashboard/DashboardPage";
import AllAppointmentsPage from "./pages/allAppointments/AllAppointmentsPage";
import ClientsPage from "./pages/clients/ClientsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="today-appointments" replace />} />
          <Route path="today-appointments" element={<DashboardPage />} />
          <Route path="all-appointments" element={<AllAppointmentsPage />} />
          <Route path="clients" element={<ClientsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
