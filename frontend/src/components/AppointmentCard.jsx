
const AppointmentCard = ({ appointment, onCancel }) => {
  return (
    <div className="appointment-card">
      <h3>{appointment.doctorName}</h3>

      <p>Date: {appointment.date}</p>
      <p>Visit Type: {appointment.visitType}</p>
      <p>Fee: ₹{appointment.fee}</p>
      <p>Status: {appointment.status}</p>

      {appointment.status === "Booked" && (
        <button onClick={() => onCancel(appointment._id)}>
          Cancel Appointment
        </button>
      )}
    </div>
  );
};

export default AppointmentCard;
