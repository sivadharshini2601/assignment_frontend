import React from "react";
import { Route, Routes, Link } from "react-router-dom";
import Home from "./components/Home";
import Add from "./components/Add";
import Update from "./components/Update";
import Delete from "./components/Delete";

function App() {
  return (
    <>
      <div style={{ fontFamily: "Poppins, sans-serif", textAlign: "center" }}>
        {/* Header */}
        <h1
          style={{
            backgroundColor: "#e3f2fd",
            padding: "15px",
            margin: 0,
            color: "#0d47a1",
            fontWeight: "700",
            letterSpacing: "0.5px",
          }}
        >
          💰 Personal Expense Management System
        </h1>

        {/* Navigation Bar */}
        <nav
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            backgroundColor: "#bbdefb",
            padding: "12px",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
          }}
        >
          <Link style={linkStyle} to="/">
            Home
          </Link>
          <Link style={linkStyle} to="/add">
            Add Expense
          </Link>
          <Link style={linkStyle} to="/update">
            Update Expense
          </Link>
          <Link style={linkStyle} to="/delete">
            Delete Expense
          </Link>
        </nav>

        {/* Main Content */}
        <div style={{ marginTop: "40px", padding: "10px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add" element={<Add />} />
            <Route path="/update" element={<Update />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer
          style={{
            backgroundColor: "#e3f2fd",
            padding: "12px",
            marginTop: "40px",
            color: "#0d47a1",
            fontWeight: "500",
            borderTop: "1px solid #90caf9",
          }}
        >
          <p>© {new Date().getFullYear()} Personal Expense Management System</p>
        </footer>
      </div>
    </>
  );
}

const linkStyle = {
  textDecoration: "none",
  color: "#0d47a1",
  fontWeight: "bold",
  padding: "8px 14px",
  borderRadius: "6px",
  backgroundColor: "#ffffff",
  border: "1px solid #90caf9",
  transition: "all 0.3s ease",
};

linkStyle["hover"] = {
  backgroundColor: "#1976d2",
  color: "#fff",
};

export default App;
