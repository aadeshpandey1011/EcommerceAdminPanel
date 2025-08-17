// src/pages/DashboardPage.jsx
import { Link } from "react-router-dom";

const DashboardPage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📊 Admin Dashboard</h1>
      <p style={styles.welcome}>Welcome, aadesh1@ecommerce.com 👋</p>

      <div style={styles.cardContainer}>
        <Link to="/products" style={styles.card}>
          <h3>📦 Manage Products</h3>
          <p>Add, edit & delete products</p>
        </Link>
        <Link to="/" style={styles.card}>
          <h3>🏠 Home</h3>
          <p>Back to main site</p>
        </Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
    color: "#fff",
    padding: "40px 20px",
    textAlign: "center",
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "10px",
  },
  welcome: {
    marginBottom: "30px",
    fontSize: "1.2rem",
    opacity: 0.9,
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  card: {
    backgroundColor: "#ffffff20",
    color: "#fff",
    padding: "25px",
    borderRadius: "12px",
    width: "260px",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
    textDecoration: "none",
    transition: "all 0.3s ease-in-out",
  },
  cardHover: {
    transform: "scale(1.05)",
  },
};

export default DashboardPage;










