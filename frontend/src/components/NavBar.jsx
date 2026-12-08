
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>MediSlot</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/book-appointment">Book Appointment</Link>
        <Link to="/my-appointments">My Appointments</Link>

        {user && (
          <button onClick={handleLogout}>Logout</button>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
