import React, { useEffect, useState, useCallback } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";
import Logo from "./Logo";

function AppointmentsPage({ goBack, role, doctorId, userEmail }) {

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const loadAppointments = useCallback(async () => {
    const snapshot = await getDocs(collection(db, "appointments"));
    let data = snapshot.docs.map(doc => doc.data());

    
    if (role === "doctor") {
      data = data.filter(a => a.doctor === doctorId);
    }

    if (role === "customer") {
      data = data.filter(a => a.userEmail === userEmail);
    }


    setAppointments(data);
  }, [role, doctorId, userEmail]);

  const loadDoctors = useCallback(async () => {
    const snapshot = await getDocs(collection(db, "doctors"));
    const data = snapshot.docs.map(doc => doc.data());
    setDoctors(data);
  }, []);

  useEffect(() => {
    loadAppointments();
    loadDoctors();
  }, [loadAppointments, loadDoctors]);

  const getDoctorName = () => {
    return doctors.find(d => d.id === doctorId)?.name || "Doctor";
  };

  return (
    <div style={styles.container}>

      {/* ✅ HEADER */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <Logo />

          <div>
            <h1 style={styles.heading}>
              {role === "doctor" ? "My Appointments" : "All Appointments"}
            </h1>

            {/* ✅ IMPROVED DOCTOR NAME */}
            {role === "doctor" && (
              <div style={styles.doctorTag}>
                Doctor: {getDoctorName()}
              </div>
            )}
          </div>
        </div>

        <button style={styles.backBtn} onClick={goBack}>
          ⬅ {role === "doctor" ? "Back to Dashboard" : "Back"}
        </button>
      </div>

      {/* ✅ CARD */}
      <div style={styles.card}>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID</th>
              <th style={styles.th}>Patient</th>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Time</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a, i) => (
              <tr key={i} style={styles.row}>
                <td style={styles.td}>{a.appointmentId}</td>
                <td style={styles.td}>{a.name}</td>
                <td style={styles.td}>{a.date}</td>
                <td style={styles.td}>{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {appointments.length === 0 && (
          <p style={styles.empty}>No appointments found</p>
        )}

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "30px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "25px",
    color: "#fff"
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },

  heading: {
    margin: 0,
    fontSize: "28px"
  },

  // ✅ NEW STYLE → DOCTOR NAME PROMINENT
  doctorTag: {
    marginTop: "6px",
    background: "rgba(255,255,255,0.2)",
    padding: "6px 12px",
    borderRadius: "20px",
    display: "inline-block",
    fontSize: "14px",
    fontWeight: "500"
  },

  backBtn: {
    background: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500"
  },

  card: {
    background: "#fff",
    borderRadius: "14px",
    padding: "25px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.3)",
    maxWidth: "850px",
    margin: "0 auto"
  },

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 10px"
  },

  th: {
    textAlign: "left",
    padding: "10px",
    color: "#555"
  },

  td: {
    padding: "14px",
    background: "#f9f9f9",
    borderRadius: "8px"
  },

  row: {
    transition: "0.2s"
  },

  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: "10px"
  }
};

export default AppointmentsPage;