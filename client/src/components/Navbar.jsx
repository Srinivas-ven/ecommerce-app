import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/");
  };

  return (

    <div style={{
      width: "100%",
      padding: "20px 40px",
      background: "#111111",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxSizing: "border-box",
      borderBottom: "1px solid rgba(255,159,67,0.15)"
    }}>

      <h1 style={{
        color: "#ffb366",
        margin: "0",
        fontSize: "32px"
      }}>
        LuxeCart
      </h1>

      <div style={{
        display: "flex",
        gap: "20px"
      }}>

        <Link
          to="/home"
          style={{
            textDecoration: "none",
            color: "#ffffff",
            fontWeight: "600"
          }}
        >
          Home
        </Link>

        <Link
          to="/cart"
          style={{
            textDecoration: "none",
            color: "#ffffff",
            fontWeight: "600"
          }}
        >
          Cart
        </Link>

        <button
          onClick={handleLogout}
          style={{
            background: "#ff9f43",
            border: "none",
            padding: "10px 18px",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;