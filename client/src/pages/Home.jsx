import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Home() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetchProducts();

  }, []);

  const fetchProducts = async () => {

    try {

      const res = await API.get("/products");

      setProducts(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  const addToCart = async (productId) => {

    try {

      await API.post("/cart/add", {
        userId: 2,
        productId: productId,
        quantity: 1
      });

      alert("Added To Cart");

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

        {/* Products */}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px"
        }}>

          {products.map((product) => (

            <div
              key={product.id}
              style={{
                background: "#111111",
                padding: "25px",
                borderRadius: "20px",
                border: "1px solid rgba(255,159,67,0.15)",
                boxShadow: "0 0 20px rgba(255,159,67,0.08)"
              }}
            >

              <img
                src="https://via.placeholder.com/250"
                alt=""
                style={{
                  width: "100%",
                  borderRadius: "15px",
                  marginBottom: "15px"
                }}
              />

              <h2 style={{
                color: "#fff",
                marginBottom: "10px"
              }}>
                {product.name}
              </h2>

              <p style={{
                color: "#aaa",
                marginBottom: "15px"
              }}>
                {product.description}
              </p>

              <h3 style={{
                color: "#ffb366",
                marginBottom: "20px"
              }}>
                ₹ {product.price}
              </h3>

              <button
                onClick={() => addToCart(product.id)}
                style={{
                  width: "100%",
                  padding: "14px",
                  border: "none",
                  borderRadius: "12px",
                  background: "linear-gradient(to right, #ff9f43, #ffb366)",
                  color: "#111",
                  fontWeight: "bold",
                  cursor: "pointer"
                }}
              >
                Add To Cart
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Home;