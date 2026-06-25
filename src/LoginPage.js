import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import Logo from "./Logo";
import Swal from "sweetalert2";

function LoginPage({ goToSignup, goToHome }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      return Swal.fire({
        icon: "warning",
        title: "Missing Info",
        text: "Please enter email and password",
      });
    }

    if (loading) return; // ✅ prevent double click

    try {
      setLoading(true);

      await signInWithEmailAndPassword(auth, email, password);

      // ✅ Improved success popup
      Swal.fire({
        icon: "success",
        title: "Login Successful ✅",
        text: "Welcome back!",
        timer: 2000, // ✅ increased duration
        showConfirmButton: false,
      });

    } catch (error) {
      let message = "Something went wrong";

      if (error.code === "auth/user-not-found") {
        message = "No account found with this email";
      } else if (error.code === "auth/wrong-password") {
        message = "Incorrect password";
      } else if (error.code === "auth/invalid-email") {
        message = "Invalid email format";
      } else if (error.code === "auth/configuration-not-found") {
        message = "Authentication service not configured";
      }

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        {/* LOGO SECTION */}
        <div style={styles.logoContainer}>
          <div style={{ marginBottom: "8px" }}>
            <Logo />
          </div>
          <h2 style={styles.appName}>MediBook</h2>
        </div>

        <h3 style={styles.title}>Login</h3>

        {/* Email */}
        <div style={styles.inputGroup}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* Password */}
        <div style={styles.inputGroup}>
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* ✅ UPDATED BUTTON WITH SPINNER */}
        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            ...styles.loginBtn,
            opacity: loading ? 0.7 : 1,
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? (
            <span style={styles.loader}></span>
          ) : (
            "Login"
          )}
        </button>

        {/* Navigation */}
        <p onClick={goToSignup} style={styles.link}>
          🆕 Create Account
        </p>

        <p onClick={goToHome} style={styles.link}>
          🏠 Back to Home
        </p>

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
    alignItems: "center",
    fontFamily: "Arial",
  },

  card: {
    background: "#fff",
    padding: "30px 25px",
    borderRadius: "12px",
    width: "420px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  logoContainer: {
    marginBottom: "15px",
  },

  appName: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "600",
  },

  title: {
    marginBottom: "20px",
    marginTop: "10px",
  },

  inputGroup: {
    marginBottom: "15px",
  },

  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    marginBottom: "15px",
    boxSizing: "border-box"
  },

  loginBtn: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#4CAF50",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  // ✅ SPINNER
  loader: {
    width: "18px",
    height: "18px",
    border: "2px solid #fff",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    animation: "spin 1s linear infinite"
  },

  link: {
    marginTop: "10px",
    color: "#2196F3",
    cursor: "pointer",
    fontSize: "13px",
    textAlign: "center"
  }
};

export default LoginPage;