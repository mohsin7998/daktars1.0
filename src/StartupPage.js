import React from "react";
import Logo from "./Logo";

function StartupPage({ goToLogin, goToSignup }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <Logo />

        <h1 style={styles.title}>MediBook</h1>
        <p style={styles.subtitle}>Smart Appointment Management System</p>

        {/* ✅ BUTTON GROUP */}
        <div style={styles.buttonGroup}>

          <button style={styles.primaryBtn} onClick={goToLogin}>
            🔐 Login
          </button>

          <button style={styles.secondaryBtn} onClick={goToSignup}>
            🆕 Signup (Customer)
          </button>

        </div>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    background: "#fff",
    padding: "40px 35px",
    borderRadius: "16px",
    textAlign: "center",
    width: "360px",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },

  title: {
    margin: "10px 0 5px",
    fontSize: "28px",
    fontWeight: "700"
  },

  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#666",
    marginBottom: "15px"
  },

  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  primaryBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #2196F3, #1565c0)",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.2s"
  },

  secondaryBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "#f9f9f9",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "0.2s"
  }
};

export default StartupPage;
