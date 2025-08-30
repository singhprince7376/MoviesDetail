import React from "react";
import { useNavigate } from "react-router-dom";

export default function ErrorPage() {
  const navigate = useNavigate();

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #1e293b, #0f172a)",
      color: "white",
      textAlign: "center"
    }}>
      <h1 style={{ fontSize: "5rem", marginBottom: "0.5rem" }}>404</h1>
      <h2 style={{ marginBottom: "1rem" }}>Oops! Page Not Found</h2>
      <p style={{ maxWidth: "400px", marginBottom: "1.5rem", opacity: 0.8 }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "10px 20px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "0.3s"
        }}
        onMouseOver={(e) => e.target.style.background = "#2563eb"}
        onMouseOut={(e) => e.target.style.background = "#3b82f6"}
      >
        Go Back Home
      </button>
    </div>
  );
}
