
import { Link } from "react-router-dom";

const doctors = [
  {
    name: "Dr. Rahul Sharma",
    specialty: "Cardiologist",
    experience: "8 Years Experience",
    fee: 800,
    icon: "❤️",
  },
  {
    name: "Dr. Priya Patel",
    specialty: "Dermatologist",
    experience: "6 Years Experience",
    fee: 600,
    icon: "🩺",
  },
  {
    name: "Dr. Amit Shah",
    specialty: "General Physician",
    experience: "10 Years Experience",
    fee: 500,
    icon: "👨‍⚕️",
  },
];

const HomePage = () => {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">YOUR HEALTH, OUR PRIORITY</span>

          <h1>
            Quality Healthcare,
            <span> One Click Away.</span>
          </h1>

          <p>
            Book appointments with trusted doctors easily.
            Your health journey starts with MediSlot.
          </p>

          <Link to="/book-appointment" className="primary-btn">
            Book Appointment →
          </Link>
        </div>

        <div className="hero-visual">
          <div className="hero-icon">🩺</div>
          <div className="floating-card">
            <span>✓</span>
            Easy Online Booking
          </div>
        </div>
      </section>

      <section className="features">
        <div>
          <h3>01</h3>
          <h4>Easy Booking</h4>
          <p>Book appointments in a few simple steps.</p>
        </div>

        <div>
          <h3>02</h3>
          <h4>Trusted Doctors</h4>
          <p>Connect with experienced healthcare professionals.</p>
        </div>

        <div>
          <h3>03</h3>
          <h4>Save Your Time</h4>
          <p>Manage your appointments in one place.</p>
        </div>
      </section>

      <section className="doctors-section">
        <div className="section-heading">
          <div>
            <span>OUR SPECIALISTS</span>
            <h2>Meet Our Doctors</h2>
          </div>

          <Link to="/book-appointment">View All Doctors →</Link>
        </div>

        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <div className="doctor-card" key={doctor.name}>
              <div className="doctor-avatar">{doctor.icon}</div>
              <h3>{doctor.name}</h3>
              <p>{doctor.specialty}</p>
              <small>{doctor.experience}</small>
              <h4>₹{doctor.fee} <span>/ consultation</span></h4>

              <Link to="/book-appointment" className="doctor-btn">
                Book Appointment
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
