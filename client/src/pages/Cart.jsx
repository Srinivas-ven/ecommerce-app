import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Cart() {

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {

    fetchCart();

  }, []);

  const fetchCart = async () => {

    try {

      const res = await API.get("/cart");

      setCartItems(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const removeItem = async (id) => {

    try {

      await API.delete(`/cart/${id}`);

      alert("Item Removed");

      fetchCart();

    } catch (error) {

      console.log(error);
    }
  };

  const placeOrder = async () => {

    try {

      await API.post("/orders", {
        userId: 2,
        totalAmount: 69999
      });

      alert("Order Placed");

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
          Your Cart
        </h1>

        <div style={{
          display: "grid",
          gap: "25px"
        }}>

          {cartItems.map((item) => (

            <div
              key={item.id}
              style={{
                background: "#111111",
                padding: "25px",
                borderRadius: "20px",
                border: "1px solid rgba(255,159,67,0.15)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >

              <div>

                <h2 style={{
                  color: "#fff"
                }}>
                  Product ID: {item.productId}
                </h2>

                <p style={{
                  color: "#aaa"
                }}>
                  Quantity: {item.quantity}
                </p>

              </div>

              <button
                onClick={() => removeItem(item.id)}
                style={{
                  padding: "12px 20px",
                  border: "none",
                  borderRadius: "12px",
                  background: "#ff9f43",
                  color: "#111",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                Remove
              </button>

            </div>

          ))}

        </div>

        <button
          onClick={placeOrder}
          style={{
            marginTop: "40px",
            width: "100%",
            padding: "18px",
            border: "none",
            borderRadius: "14px",
            background: "linear-gradient(to right, #ff9f43, #ffb366)",
            color: "#111",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Place Order
        </button>

      </div>

    </div>
  );
}

export default Cart;