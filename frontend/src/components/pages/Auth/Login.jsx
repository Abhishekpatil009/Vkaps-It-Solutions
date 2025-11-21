import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      alert("Login successful!");

      if (res.data.user.role === "admin") {
        window.location.href = "/admin/products";
      } else {
        window.location.href = "/";
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.container}>
        <form style={styles.card} onSubmit={loginUser}>
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button style={styles.btn} type="submit">
            Login
          </button>

          <p>
            Don’t have an account?{" "}
            <a href="/register" style={{ color: "blue" }}>
              Register
            </a>
          </p>
        </form>
      </div>
    </div>
  );
};

const styles = {
  outerContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",       // full viewport height
    width: "100vw",        // full viewport width
  },
  container: {
    display: "flex",
    justifyContent: "center",
    width: "100%",          // ensures the form is centered horizontally
  },
  card: {
    width: "350px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    textAlign: "center",
  },
  input: {
    width: "90%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  btn: {
    width: "95%",
    padding: "10px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Login;
