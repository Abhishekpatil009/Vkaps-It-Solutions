import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleAdminClick = (e) => {
    e.preventDefault();

    if (!token) {
      alert("You must be logged in first");
      navigate("/login");
      return;
    }

    if (role === "admin") {
      navigate("/admin/products");
    } else {
      alert("You are not an admin");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav style={styles.navbar}>
      
      {/* LEFT SIDE */}
      <h2 style={styles.logo}>Product App</h2>

      {/* RIGHT SIDE */}
      <div style={styles.menu}>
        <Link to="/" style={styles.link}>Home</Link>

        {/* Admin link visible to ALL logged-in users */}
        {token && (
          <a href="#" onClick={handleAdminClick} style={styles.link}>
            Admin
          </a>
        )}

        {!token && (
          <>
            <Link to="/register" style={styles.link}>Register</Link>
            <Link to="/login" style={styles.link}>Login</Link>
          </>
        )}

        {token && (
          <button onClick={handleLogout} style={styles.logoutBtn}>
            Logout
          </button>
        )}
      </div>

    </nav>
  );
}

const styles = {
  navbar: {
    width: "100%",
    padding: "15px 25px",
    background: "#222",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "bold"
  },
  menu: {
    display: "flex",
    gap: "20px",
    alignItems: "center"
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    fontSize: "16px",
    cursor: "pointer"
  },
  logoutBtn: {
    background: "red",
    color: "#fff",
    border: "none",
    padding: "7px 14px",
    borderRadius: "4px",
    cursor: "pointer"
  }
};
