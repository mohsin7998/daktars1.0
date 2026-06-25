import React from "react";

const Logo = () => (
  <svg
    width="70"
    height="70"
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    style={styles.logo}
  >
    {/* Circle */}
    <circle cx="50" cy="50" r="45" fill="#43A047" />

    {/* Cross */}
    <rect x="44" y="28" width="12" height="44" rx="3" fill="white" />
    <rect x="28" y="44" width="44" height="12" rx="3" fill="white" />
  </svg>
);

const styles = {
  logo: {
    display: "block",
    margin: "0 auto",
    transformOrigin: "center",   // ✅ FIX: prevents distortion
    animation: "heartbeat 1.8s ease-in-out infinite", // ✅ smoother timing
    filter: "drop-shadow(0 0 6px rgba(76,175,80,0.5))" // ✅ subtle glow
  }
};

export default Logo;