import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs, query, where } from "firebase/firestore";

function DoctorDashboard({ doctorId, goBack }) {

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    const q = query(
      collection(db, "appointments"),
      where("doctor", "==", doctorId)
    );

    const snapshot = await getDocs(q);
    setAppointments(snapshot.docs.map(doc => doc.data()));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2>Doctor Dashboard</h2>

        <button onClick={goBack}>⬅ Back</button>

        <h3>Your Appointments</h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((a, i) => (
              <tr key={i}>
                <td>{a.appointmentId}</td>
                <td>{a.name}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #667eea, #764ba2)"
  },
  card: {
    background: "#fff",
    padding: "20px",
    width: "600px",
    borderRadius: "10px"
  },
  table: {
    width: "100%"
  }
};

export default DoctorDashboard;