import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {

    e.preventDefault();

    try {

      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");

      navigate("/home");

      console.log(res.data);

    } catch (error) {

      alert(error.response.data.message);
    }
  };

  return (

    <div style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#050505",
      fontFamily: "Poppins, sans-serif",
      overflow: "hidden",
      position: "relative"
    }}>

      {/* Orange Glow */}

      <div style={{
        position: "absolute",
        width: "350px",
        height: "350px",
        background: "#ff9f43",
        borderRadius: "50%",
        top: "-120px",
        left: "-120px",
        filter: "blur(160px)",
        opacity: "0.25"
      }} />

      <div style={{
        position: "absolute",
        width: "350px",
        height: "350px",
        background: "#ffb366",
        borderRadius: "50%",
        bottom: "-120px",
        right: "-120px",
        filter: "blur(160px)",
        opacity: "0.18"
      }} />

      {/* Login Card */}

      <form
        onSubmit={handleLogin}
        style={{
          width: "390px",
          padding: "45px",
          borderRadius: "28px",
          background: "rgba(18,18,18,0.92)",
          border: "1px solid rgba(255,159,67,0.15)",
          boxShadow: "0 0 40px rgba(255,159,67,0.12)",
          zIndex: "10"
        }}
      >

        <h1 style={{
          color: "#ffb366",
          textAlign: "center",
          marginBottom: "35px",
          fontSize: "42px",
          fontWeight: "700",
          letterSpacing: "1px"
        }}>
          Welcome Back
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "16px",
            marginBottom: "22px",
            borderRadius: "14px",
            border: "1px solid rgba(255,159,67,0.12)",
            background: "#111111",
            color: "#ffffff",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "16px",
            marginBottom: "28px",
            borderRadius: "14px",
            border: "1px solid rgba(255,159,67,0.12)",
            background: "#111111",
            color: "#ffffff",
            fontSize: "15px",
            outline: "none",
            boxSizing: "border-box"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "16px",
            border: "none",
            borderRadius: "14px",
            background: "linear-gradient(to right, #ff9f43, #ffb366)",
            color: "#111",
            fontSize: "16px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 0 20px rgba(255,159,67,0.25)"
          }}
        >
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;