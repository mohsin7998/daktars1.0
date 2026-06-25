import React, { useState } from "react";
import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";
import Swal from "sweetalert2";
import "animate.css";

function AddDoctorModal({ isOpen, onClose, onAdded }) {

  const [doctorId, setDoctorId] = useState("");
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!doctorId || !name || !specialty) {
      return Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill all fields"
      });
    }

    try {
      await addDoc(collection(db, "doctors"), {
        id: doctorId,
        name,
        specialty,
        isActive: true,
        createdAt: Date.now()
      });

      Swal.fire({
        title: "Doctor Added ✅",
        html: `<b>${name}</b> has been added successfully!`,
        icon: "success",
        confirmButtonColor: "#4CAF50",
        showClass: {
          popup: "animate__animated animate__zoomIn"
        },
        hideClass: {
          popup: "animate__animated animate__zoomOut"
        }
      });

      // ✅ Refresh doctors + pass new ID
      if (onAdded) {
        await onAdded(doctorId);
      }

      // ✅ Clear form
      setDoctorId("");
      setName("");
      setSpecialty("");

      onClose();

    } catch (error) {
      console.error(error);
      Swal.fire("Error", "Failed to add doctor", "error");
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>

        <h2>Add Doctor</h2>

        <form onSubmit={handleSubmit}>

          <input
            placeholder="Doctor ID"
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Doctor Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />

          <input
            placeholder="Specialty"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            style={styles.input}
          />

          <div style={styles.buttons}>
            <button type="submit" style={styles.saveBtn}>
              Save
            </button>

            <button type="button" onClick={onClose} style={styles.cancelBtn}>
              Cancel
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(4px)"
  },
  modal: {
    background: "#fff",
    padding: "25px",
    borderRadius: "10px",
    width: "350px"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },
  buttons: {
    display: "flex",
    justifyContent: "space-between"
  },
  saveBtn: {
    background: "#4CAF50",
    color: "#fff",
    padding: "10px",
    border: "none"
  },
  cancelBtn: {
    background: "#ccc",
    padding: "10px",
    border: "none"
  }
};

export default AddDoctorModal;