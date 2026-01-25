import React from "react";

export default function Dialog({ bgColor = "white", onClose, onConfirm, title, message, showConfirmButtons = false }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          backgroundColor: bgColor,
          padding: "20px",
          borderRadius: "10px",
          minWidth: "300px",
          maxWidth: "90%",
          position: "relative",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "5px",
            right: "5px",
            border: "none",
            background: "transparent",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ✖
        </button>

        <h2>{title}</h2>
        <p>{message}</p>

        {showConfirmButtons && (
          <div style={{ marginTop: "10px" }}>
            <button onClick={onConfirm} style={{ marginRight: "10px" }}>אישור</button>
            <button onClick={onClose}>ביטול</button>
          </div>
        )}
      </div>
    </div>
  );
}
