
import { useAuth } from "../context/AuthContext";

const DoctorPanel = () => {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h2>Doctor Panel</h2>

      <p>Welcome, Dr. {user?.name}</p>

      <h3>Manage Your Appointments</h3>
      <p>View and manage patient appointments here.</p>
    </div>
  );
};

export default DoctorPanel;
