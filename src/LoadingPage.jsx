import React from "react";

export default function LoadingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#121212",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      {/* Spinner */}
      <div
        style={{
          border: "6px solid rgba(255, 255, 255, 0.2)",
          borderTop: "6px solid #4CAF50",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          animation: "spin 1s linear infinite",
        }}
      ></div>

      {/* Loading Text */}
      <h2 style={{ marginTop: "20px", fontWeight: "normal", opacity: 0.8 }}>
        Please wait...
      </h2>

      {/* CSS Animation */}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
}
