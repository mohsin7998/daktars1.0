import React, { useState } from "react";
import { auth, db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import Swal from "sweetalert2";
import Logo from "./Logo";

function SignupPage({ goToLogin, goToHome }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState([]);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ VALIDATION HELPERS

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const getPasswordStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 2) return "Weak";
    if (score === 3 || score === 4) return "Medium";
    return "Strong";
  };

  const getPasswordErrors = (password) => {
    const errors = [];

    if (password.length < 8) errors.push("Minimum 8 characters");

    if (!/[A-Z]/.test(password)) errors.push("At least one uppercase letter");

    if (!/[a-z]/.test(password)) errors.push("At least one lowercase letter");

    if (!/[0-9]/.test(password)) errors.push("At least one number");

    if (!/[@$!%*?&]/.test(password))
      errors.push("At least one special character");

    return errors;
  };

  const validateName = (name) => {
    return name.trim().length >= 3;
  };

  const handleSignup = async () => {
    const trimmedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // ✅ FIELD VALIDATION
    if (!trimmedName || !normalizedEmail || !password) {
      return Swal.fire("All fields are required");
    }

    if (!validateName(trimmedName)) {
      return Swal.fire("Name must be at least 3 characters");
    }

    if (!validateEmail(normalizedEmail)) {
      return Swal.fire("Invalid email format");
    }

    if (passwordErrors.length > 0) {
      return Swal.fire("Please fix password requirements");
    }

    if (loading) return; // ✅ prevent double click
    setLoading(true)

    try {
      // ✅ CREATE AUTH USER
      const result = await createUserWithEmailAndPassword(
        auth,
        normalizedEmail,
        password,
      );

      // ✅ CHECK IF USER ALREADY EXISTS (extra safety)
      const userRef = doc(db, "users", result.user.uid);
      const existing = await getDoc(userRef);

      if (existing.exists()) {
        return Swal.fire("User already exists");
      }

      // ✅ STORE CLEAN DATA
      await setDoc(userRef, {
        name: trimmedName,
        email: normalizedEmail,
        role: "customer", // ✅ strictly enforced
        createdAt: new Date(),
      });

      Swal.fire({
        icon: "success",
        title: "Account Created ✅",
        text: "Welcome!",
        timer: 1500,
        showConfirmButton: false
      });


      goToLogin();
    } catch (error) {
      // ✅ HANDLE FIREBASE ERRORS CLEANLY
      let message = error.message;

      if (error.code === "auth/email-already-in-use") {
        message = "Email already registered";
      }

      if (error.code === "auth/weak-password") {
        message = "Password too weak (min 6 characters)";
      }

      if (error.code === "auth/invalid-email") {
        message = "Please enter a valid email address";
      }

      if (error.code === "auth/email-already-in-use") {
        message = "This email is already registered";
      }

      Swal.fire({
        icon: "error",
        title: "Signup Failed",
        text: message,
      });
    } finally {
        setLoading(false); // ✅ stop spinner
    }

  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <Logo />

        <h2 style={styles.title}>Create Account</h2>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            const value = e.target.value;
            setPassword(value);
            setPasswordErrors(getPasswordErrors(value)); // ✅ LIVE UPDATE
            setPasswordStrength(getPasswordStrength(value));
          }}
          style={styles.input}
        />

        <div style={styles.passwordRules}>
          {[
            "Minimum 8 characters",
            "At least one uppercase letter",
            "At least one lowercase letter",
            "At least one number",
            "At least one special character",
          ].map((rule) => (
            <div
              key={rule}
              style={{
                color: passwordErrors.includes(rule) ? "red" : "green",
                fontSize: "12px",
              }}
            >
              {passwordErrors.includes(rule) ? "❌" : "✅"} {rule}
            </div>
          ))}
        </div>

        {password && (
          <div style={styles.strengthContainer}>
            <div
              style={{
                ...styles.strengthBar,
                backgroundColor:
                  passwordStrength === "Weak"
                    ? "#f44336"
                    : passwordStrength === "Medium"
                      ? "#ff9800"
                      : "#4CAF50",
              }}
            ></div>

            <p
              style={{
                ...styles.strengthText,
                color:
                  passwordStrength === "Weak"
                    ? "#f44336"
                    : passwordStrength === "Medium"
                      ? "#ff9800"
                      : "#4CAF50",
              }}
            >
              Strength: {passwordStrength}
            </p>
          </div>
        )}

        <button
            onClick={handleSignup}
            disabled={loading}
            style={{
                ...styles.primaryBtn,
                opacity: loading ? 0.7 : 1,
                cursor: loading ? "not-allowed" : "pointer"
            }}
            >
            {loading ? (
                <span style={styles.loader}></span>
            ) : (
                "Sign Up"
            )}
        </button>

        <p onClick={goToLogin} style={styles.link}>
          🔐 Already have an account? Login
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
  },

  card: {
    background: "#fff",
    padding: "35px",
    borderRadius: "14px",
    width: "350px",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  title: {
    marginBottom: "10px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    width: "100%",
  },

  primaryBtn: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    background: "#4CAF50",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },

  link: {
    marginTop: "6px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#2196F3",
  },

  passwordHint: {
    fontSize: "12px",
    color: "#777",
    textAlign: "left",
  },
  passwordRules: {
    textAlign: "left",
    marginTop: "5px",
  },
  strengthContainer: {
    marginTop: "10px",
    width: "100%",
  },

  strengthBar: {
    height: "6px",
    borderRadius: "4px",
    width: "100%",
  },

  strengthText: {
    fontSize: "12px",
    marginTop: "5px",
  },
  
  loader: {
    width: "18px",
    height: "18px",
    border: "2px solid #fff",
    borderTop: "2px solid transparent",
    borderRadius: "50%",
    display: "inline-block",
    animation: "spin 1s linear infinite"
  }

};

export default SignupPage;
