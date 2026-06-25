import React from "react";

function AdminDashboard({ goBack }) {
  return (
    <div style={styles.container}>
      <h2>Admin Dashboard</h2>

      <div style={styles.grid}>
        <div style={styles.card}>👥 Manage Users</div>
        <div style={styles.card}>🩺 Manage Doctors</div>
        <div style={styles.card}>📊 Reports</div>
        <div style={styles.card}>⚙️ System Settings</div>
      </div>

      <button onClick={goBack}>Back</button>
    </div>
  );
}

const styles = {
  container: { padding: "20px" },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "15px",
    marginTop: "20px"
  },

  card: {
    padding: "20px",
    background: "#f44336",
    color: "#fff",
    borderRadius: "10px"
  }
};

export default AdminDashboard;