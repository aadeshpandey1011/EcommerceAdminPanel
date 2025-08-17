import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🛒 Welcome Admin</h1>
      <p style={styles.subtitle}>Your E-Commerce management starts here.</p>
      <div style={styles.buttonGroup}>
        <Link to="/register" style={styles.button}>Register</Link>
        <Link to="/login" style={styles.buttonOutline}>Login</Link>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "80px 20px",
    minHeight: "100vh",
    background: "linear-gradient(to right, #dbeafe, #eff6ff)", // light-blue gradient
    // backgroundColor:"#4a4a4a",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: "3rem",
    color: "#1e3a8a", // dark blue
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1.25rem",
    color: "#374151",
    marginBottom: "40px",
  },
  buttonGroup: {
    display: "flex",
    gap: "20px",
  },
  button: {
    padding: "14px 30px",
    backgroundColor: "#1d4ed8",
    color: "#fff",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    textDecoration: "none",
    boxShadow: "0 4px 8px rgba(0,0,0,0.15)",
    transition: "transform 0.2s ease",
  },
  buttonOutline: {
    padding: "14px 30px",
    backgroundColor: "#fff",
    color: "#1d4ed8",
    border: "2px solid #1d4ed8",
    borderRadius: "10px",
    fontSize: "1rem",
    fontWeight: "600",
    textDecoration: "none",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
    transition: "transform 0.2s ease",
  },
};

export default HomePage;
