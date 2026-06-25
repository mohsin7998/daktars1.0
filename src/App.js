import StartupPage from "./StartupPage";
import React, { useState, useEffect } from "react";
import { db, auth } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where
} from "firebase/firestore";
import {
  FaUserMd,
  FaCalendarAlt,
  FaUser,
  FaSignOutAlt,
  FaFileAlt,
  FaPlus
} from "react-icons/fa";

import { onAuthStateChanged, signOut } from "firebase/auth";
import Swal from "sweetalert2";
import "animate.css";

import AddDoctorModal from "./AddDoctorModal";
import AppointmentsPage from "./AppointmentsPage";
import DoctorDashboard from "./DoctorDashboard";
import LoginPage from "./LoginPage";
import Logo from "./Logo";

import AdminDashboard from "./AdminDashboard";
import ManagerDashboard from "./ManagerDashboard";

import SignupPage from "./SignupPage";

function App() {

  const [doctors, setDoctors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [page, setPage] = useState("booking");

  const [doctor, setDoctor] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  const [user, setUser] = useState(null);
  const [role, setRole] = useState("");
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  const [currentDoctorId, setCurrentDoctorId] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // ✅ NEW
  const [appMode, setAppMode] = useState("startup");

  // ✅ ROLE THEME
  const getTheme = () => {
    if (role === "admin") {
      return {
        primary: "#f44336",
        gradient: "linear-gradient(135deg, #ff6b6b, #c62828)"
      };
    }
    if (role === "manager") {
      return {
        primary: "#ff9800",
        gradient: "linear-gradient(135deg, #ffb74d, #ef6c00)"
      };
    }
    if (role === "doctor") {
      return {
        primary: "#2196F3",
        gradient: "linear-gradient(135deg, #64b5f6, #1565c0)"
      };
    }
    return {
      primary: "#764ba2",
      gradient: "linear-gradient(135deg, #667eea, #764ba2)"
    };
  };

  const theme = getTheme();

  // ✅ AUTH LISTENER
  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {

      if (firebaseUser) {
        setUser(firebaseUser);

        try {
          const q = query(
            collection(db, "users"),
            where("email", "==", firebaseUser.email)
          );

          const snapshot = await getDocs(q);

          if (!snapshot.empty) {
            const userData = snapshot.docs[0].data();

            setRole(userData.role || "customer");
            setUserName(userData.name || firebaseUser.email);

            if (userData.role === "doctor") {
              setCurrentDoctorId(userData.doctorId);
            }
          } else {
            setRole("customer");
            setUserName(firebaseUser.email);
          }

        } catch (err) {
          console.error(err);
          setRole("customer");
          setUserName(firebaseUser.email);
        }

      } else {
        setUser(null);
        setRole("");
        setUserName("");
        setCurrentDoctorId(null);
      }

      setLoading(false);

    });

    return () => unsubscribe();

  }, []);

  // ✅ AUTO LOGOUT
  useEffect(() => {
    const TIMEOUT = 15 * 60 * 1000;

    let timeoutId;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => signOut(auth), TIMEOUT);
    };

    ["mousemove", "keydown", "click", "scroll"].forEach(event =>
      window.addEventListener(event, resetTimer)
    );

    resetTimer();

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      ["mousemove", "keydown", "click", "scroll"].forEach(event =>
        window.removeEventListener(event, resetTimer)
      );
    };

  }, []);

  useEffect(() => {
    loadDoctors();
    loadSlots();
    loadAppointments();
  }, []);

  const loadDoctors = async () => {
    const snapshot = await getDocs(collection(db, "doctors"));
    setDoctors(snapshot.docs.map(doc => doc.data()));
  };

  const loadSlots = async () => {
    const snapshot = await getDocs(collection(db, "slots"));

    const data = snapshot.docs.map(doc => doc.data().time);
    setSlots(data);
  };

  const loadAppointments = async () => {
    const snapshot = await getDocs(collection(db, "appointments"));
    setAppointments(snapshot.docs.map(doc => doc.data()));
  };

  const handleDoctorAdded = async (newDoctorId) => {
    await loadDoctors();
    if (newDoctorId) setDoctor(newDoctorId);
  };

  // ✅ UPDATED
  const handleLogout = async () => {
    await signOut(auth);
    setAppMode("startup");
  };

  const book = async () => {

    if (role === "admin") {
      return Swal.fire("Access Denied", "Admin cannot book appointments", "error");
    }

    const missingFields = [];

    if (!doctor) missingFields.push("Doctor is not selected");
    if (!date) missingFields.push("Date is not selected");
    if (!time) missingFields.push("Time slot is not selected");
    if (!name) missingFields.push("Patient name is required");

    if (missingFields.length > 0) {
      return Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        html: `
          <div style="text-align:left">
            ${missingFields.map(f => `⚠️ ${f}`).join("<br/>")}
          </div>
        `
      });
    }

    const q = query(
      collection(db, "appointments"),
      where("doctor", "==", doctor),
      where("date", "==", date),
      where("time", "==", time)
    );

    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      return Swal.fire("Slot Taken", "Already booked", "error");
    }

    const doctorName = doctors.find(d => d.id === doctor)?.name;
    const appointmentId = "APT-" + Date.now().toString().slice(-6);

    await addDoc(collection(db, "appointments"), {
      appointmentId,
      doctor,
      doctorName,
      date,
      time,
      name,
      userEmail: user.email
    });

    Swal.fire("Appointment Confirmed 🎉");

    loadAppointments();

    setName("");
    setDate("");
    setTime("");
    setDoctor("");
  };

  const isSlotBooked = (slot) => {
    return appointments.some(a =>
      a.doctor === doctor &&
      a.date === date &&
      a.time === slot
    );
  };

  if (loading) {
    return (
      <div style={{ ...styles.container, background: theme.gradient }}>
        <p>Loading...</p>
      </div>
    );
  }

  // ✅ LOGIN FLOW FIX
    
  if (!user && appMode === "login") {
    return (
      <LoginPage
        goToSignup={() => setAppMode("signup")}
        goToHome={() => setAppMode("startup")}
      />
    );
  }

  if (role === "admin" && page === "dashboard") {
    return <AdminDashboard goBack={() => setPage("booking")} />;
  }

  if (role === "manager" && page === "dashboard") {
    return <ManagerDashboard goBack={() => setPage("booking")} />;
  }

  if (page === "doctor") {
    return (
      <DoctorDashboard
        doctorId={currentDoctorId}
        goBack={() => setPage("booking")}
      />
    );
  }

  if (page === "appointments") {
    return <AppointmentsPage
      goBack={() => setPage("booking")}
      role={role}
      doctorId={currentDoctorId}
      userEmail={user?.email}
    />
  }
  
  if (appMode === "startup") {
    return (
      <StartupPage
        goToLogin={() => setAppMode("login")}
        goToSignup={() => setAppMode("signup")}
      />
    );
  }
  
  if (appMode === "signup") {
    return (
      <SignupPage
        goToLogin={() => setAppMode("login")}
        goToHome={() => setAppMode("startup")}
      />
    );
  }

  return (
    <div style={{ ...styles.container, background: theme.gradient }}>
      <div style={styles.card}>

        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <Logo />
            <div>
              <h2 style={styles.heading}>MediBook</h2>
              <p style={styles.subTitle}>Appointment Booking</p>
            </div>
          </div>

          <button onClick={handleLogout} style={styles.logoutBtn}>
            <FaSignOutAlt />
          </button>
        </div>

        {/* USER */}
        {user && (
          <div style={styles.userRow}>
            <div style={{ ...styles.avatar, background: theme.primary }}>
              {userName ? userName.charAt(0).toUpperCase() : "U"}
            </div>

            <div style={styles.userInfo}>
              <span style={styles.userName}>{userName}</span>
              <span style={{
                ...styles.roleBadge,
                background: theme.primary,
                color: "#fff"
              }}>
                {role}
              </span>
            </div>
          </div>
        )}

        <button
          onClick={() => setPage("appointments")}
          style={{ ...styles.viewBtn, background: theme.primary }}
        >
          <FaFileAlt /> View Appointments
        </button>

        {(role === "admin" || role === "manager") && (
          <button style={styles.addBtn} onClick={() => setShowModal(true)}>
            <FaPlus /> Add Doctor
          </button>
        )}

        {/* ✅ CUSTOMER MODE ENABLED */}
        {(role !== "doctor") && (
          <>
            <div style={styles.inputWrapper}>
              <FaUserMd style={styles.icon} />
              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                style={{ ...styles.inputWithIcon, ...styles.select }}
              >
                <option value="">Select Doctor</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div style={styles.inputWrapper}>
              <FaCalendarAlt style={styles.icon} />
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={styles.inputWithIcon}
              />
            </div>

            {doctor && date && (
              <div style={styles.slotGrid}>
                {slots.map(slot => {
                  const booked = isSlotBooked(slot);
                  return (
                    <button
                      key={slot}
                      disabled={booked}
                      onClick={() => setTime(slot)}
                      style={{
                        ...styles.slotBtn,
                        background: booked ? "#eee" : time === slot ? theme.primary : "#fff"
                      }}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            )}

            <div style={styles.inputWrapper}>
              <FaUser style={styles.icon} />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Patient Name"
                style={styles.inputWithIcon}
              />
            </div>

            {(role !== "admin" && role !== "doctor") && (
              <button
                onClick={book}
                style={{ ...styles.bookBtn, background: theme.primary }}
              >
                Book Appointment
              </button>
            )}
          </>
        )}

        {role !== "customer" && (
          <button
            onClick={() => setPage("dashboard")}
            style={{ ...styles.viewBtn, background: theme.primary }}
          >
            🚀 Open Dashboard
          </button>
        )}

      </div>

      <AddDoctorModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onAdded={handleDoctorAdded}
      />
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
    padding: "30px",
    borderRadius: "14px",
    width: "420px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
    display: "flex",
    flexDirection: "column",
    gap: "14px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  heading: { margin: 0, fontSize: "24px" },

  subTitle: { margin: 0, fontSize: "16px", color: "#555" },

  logoutBtn: {
    background: "#f44336",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    padding: "10px",
    cursor: "pointer"
  },

  userRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginTop: "5px"
  },

  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "16px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  },

  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  userName: {
    fontSize: "15px",
    fontWeight: "600"
  },

  roleBadge: {
    padding: "4px 10px",
    borderRadius: "20px",
    fontSize: "11px",
    textTransform: "uppercase",
    fontWeight: "600",
    letterSpacing: "0.5px"
  },

  inputWrapper: { position: "relative", width: "100%" },

  icon: {
    position: "absolute",
    top: "50%",
    left: "12px",
    transform: "translateY(-50%)",
    color: "#777"
  },

  inputWithIcon: {
    width: "100%",
    padding: "12px 12px 12px 40px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    background: "#fff",
    boxSizing: "border-box",
    height: "44px"
  },

  select: { appearance: "none" },

  viewBtn: {
    width: "100%",
    padding: "10px",
    background: "#2196F3",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  },

  addBtn: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "8px"
  },

  bookBtn: {
    width: "100%",
    padding: "12px",
    background: "#4CAF50",
    color: "#fff",
    borderRadius: "8px",
    border: "none"
  },

  slotGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
    gap: "10px"
  },

  slotBtn: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ddd"
  }
};

export default App;