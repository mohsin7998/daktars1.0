import React from "react";
import Logo from "./Logo";
import { FaCalendarAlt, FaUserMd, FaChartLine, FaArrowLeft } from "react-icons/fa";

function ManagerDashboard({ goBack }) {
  return (
    <div style={styles.container}>

      {/* ✅ HEADER */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <Logo />
          <div>
            <h2 style={styles.title}>Manager Dashboard</h2>
            <p style={styles.subTitle}>Overview & Performance</p>
          </div>
        </div>

        <button style={styles.backBtn} onClick={goBack}>
          <FaArrowLeft /> Back
        </button>
      </div>

      {/* ✅ DASHBOARD GRID */}
      <div style={styles.grid}>

        <div style={styles.card}>
          <FaCalendarAlt size={22} />
          <h3>Today's Appointments</h3>
          <p>View today's bookings and activity</p>
        </div>

        <div style={styles.card}>
          <FaUserMd size={22} />
          <h3>Doctors Overview</h3>
          <p>Monitor doctor schedules & availability</p>
        </div>

        <div style={styles.card}>
          <FaChartLine size={22} />
          <h3>Performance</h3>
          <p>Track system performance & trends</p>
        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ffb74d, #ef6c00)",
    padding: "30px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px"
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },

  title: {
    margin: 0,
    color: "#fff"
  },

  subTitle: {
    margin: 0,
    fontSize: "13px",
    color: "#ffe0b2"
  },

  backBtn: {
    background: "#fff",
    border: "none",
    padding: "10px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px"
  },

  card: {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    cursor: "pointer",
    transition: "0.2s",

    display: "flex",
    flexDirection: "column",
    gap: "8px"
  }
};

export default ManagerDashboard;