import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      alert("Registered successfully!");
      window.location.href = "/login";
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div style={styles.outerContainer}>
      <div style={styles.container}>
        <form style={styles.card} onSubmit={registerUser}>
          <h2>Register</h2>

          <input
            type="text"
            placeholder="Name"
            style={styles.input}
            onChange={(e) => setName(e.target.value)}
          />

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
            Register
          </button>

          <p>
            Already have an account?{" "}
            <a href="/login" style={{ color: "blue" }}>
              Login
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
    height: "100vh", // full viewport height
    width: "100vw",  // full viewport width
  },
  container: {
    display: "flex",
    justifyContent: "center",
    width: "100%", // ensures form is centered horizontally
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
    backgroundColor: "green",
    color: "#fff",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Register;
