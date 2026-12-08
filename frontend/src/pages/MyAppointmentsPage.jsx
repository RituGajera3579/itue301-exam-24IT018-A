
import { useEffect, useState } from "react";
import AppointmentCard from "../components/AppointmentCard";
import { useAuth } from "../context/AuthContext";

const MyAppointmentsPage = () => {
  const { token } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAppointments = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/appointments",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load appointments");
      }

      setAppointments(data.appointments || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const handleCancel = async (id) => {
    if (!window.confirm("Are you sure you want to cancel?")) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/appointments/${id}/cancel`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Cancellation failed");
      }

      fetchAppointments();
    } catch (err) {
      setError(err.message);
    }
  };

  const filteredAppointments =
    filter === "All"
      ? appointments
      : appointments.filter((item) => item.status === filter);

  if (loading) return <p>Loading appointments...</p>;

  return (
    <div className="page-container">
      <h2>My Appointments</h2>

      <label>Filter by Status: </label>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="All">All</option>
        <option value="Booked">Booked</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      {error && <p className="error">{error}</p>}

      {filteredAppointments.length === 0 ? (
        <p>No appointments found.</p>
      ) : (
        filteredAppointments.map((appointment) => (
          <AppointmentCard
            key={appointment._id}
            appointment={appointment}
            onCancel={handleCancel}
          />
        ))
      )}
    </div>
  );
};

export default MyAppointmentsPage;
