import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Orders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    fetchOrders();

  }, []);

  const fetchOrders = async () => {

    try {

      const res = await API.get("/orders");

      setOrders(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div style={{
      minHeight: "100vh",
      background: "#050505",
      fontFamily: "Poppins, sans-serif"
    }}>

      <Navbar />

      <div style={{
        padding: "40px"
      }}>

        <h1 style={{
          color: "#ffb366",
          marginBottom: "40px",
          fontSize: "40px"
        }}>
          Your Orders
        </h1>

        <div style={{
          display: "grid",
          gap: "25px"
        }}>

          {orders.map((order) => (

            <div
              key={order.id}
              style={{
                background: "#111111",
                padding: "25px",
                borderRadius: "20px",
                border: "1px solid rgba(255,159,67,0.15)"
              }}
            >

              <h2 style={{
                color: "#ffffff",
                marginBottom: "12px"
              }}>
                Order ID: {order.id}
              </h2>

              <p style={{
                color: "#aaaaaa",
                marginBottom: "10px"
              }}>
                Total Amount: ₹ {order.totalAmount}
              </p>

              <p style={{
                color: "#ffb366",
                fontWeight: "bold"
              }}>
                Status: {order.status}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Orders;