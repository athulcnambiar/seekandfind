import React, { useState } from "react";

const PASSWORD = "athul123"; // CHANGE THIS ANYTIME

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const handleLogin = () => {
    if (enteredPassword === PASSWORD) {
      setAuthenticated(true);
      localStorage.setItem("auth", "true");
    } else {
      alert("❌ Wrong password");
    }
  };

  React.useEffect(() => {
    if (localStorage.getItem("auth") === "true") {
      setAuthenticated(true);
    }
  }, []);

  if (!authenticated) {
    return (
      <div style={styles.container}>
        <h1>🔒 Private Access Only</h1>
        <input
          type="password"
          placeholder="Enter Password"
          value={enteredPassword}
          onChange={(e) => setEnteredPassword(e.target.value)}
          style={styles.input}
        />
        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1>📈 Weekly Stock Idea</h1>
      <h2>
        Stock: <span style={{ color: "green" }}>TCS</span>
      </h2>

      <p>
        TCS remains one of the strongest compounders in the Indian IT space.
        Strong cash flows, high ROE, recession resilient portfolio mix, and
        management stability make it a safe long-term bet.
      </p>

      <button
        onClick={() => {
          localStorage.removeItem("auth");
          window.location.reload();
        }}
        style={styles.logout}
      >
        🚪 Logout
      </button>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    fontFamily: "Arial",
  },
  input: {
    padding: "10px",
    fontSize: "18px",
    width: "250px",
  },
  button: {
    padding: "10px 15px",
    fontSize: "18px",
    cursor: "pointer",
  },
  page: {
    padding: "40px",
    fontFamily: "Arial",
    maxWidth: "700px",
  },
  logout: {
    marginTop: "30px",
    padding: "10px 15px",
    cursor: "pointer",
  },
};
