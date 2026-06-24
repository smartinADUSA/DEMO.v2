"use client";
import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [cart, setCart] = useState([]);

  const search = async () => {
    const res = await fetch("/api/search?q=" + query);
    const data = await res.json();
    setResults(data);
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div style={{
      background: "#f4f7f6",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      padding: 20,
      fontFamily: "Arial"
    }}>

      <div style={{
        width: 360,
        background: "white",
        borderRadius: 25,
        padding: 20,
        boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
      }}>

        {/* ✅ LOGO */}
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <img 
            src="/logo.png"
            alt="Better Bites Logo"
            style={{ width: 80, height: 80 }}
          />
        </div>

        {/* Header */}
        <h2 style={{ textAlign: "center", color: "#005555" }}>
          Better Bites
        </h2>

        <p style={{ fontSize: 12, textAlign: "center" }}>
          nourishment that fits your goals
        </p>

        {/* Search */}
        <div style={{ marginBottom: 15 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search groceries..."
            style={{
              width: "70%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #ccc"
            }}
          />

          <button
            onClick={search}
            style={{
              padding: 10,
              marginLeft: 5,
              background: "#00C81E",
              color: "white",
              border: "none",
              borderRadius: 10
            }}
          >
            Search
          </button>
        </div>

        {/* Results */}
        {results.map((item, i) => (
          <div key={i} style={{
            background: "#f9f9f9",
            padding: 15,
            borderRadius: 15,
            marginBottom: 12
          }}>
            <h4>{item.name}</h4>

            <div style={{ marginBottom: 6 }}>
              {item.tags.map((tag, j) => (
                <span key={j} style={{
                  background: "#00C81E",
                  color: "white",
                  fontSize: 11,
                  padding: "3px 7px",
                  borderRadius: 20,
                  marginRight: 5
                }}>
                  {tag}
                </span>
              ))}
            </div>

            <p style={{ fontSize: 12 }}>
              {item.tags.length >= 3 && "🔥 Highly supportive choice"}
              {item.tags.length === 2 && "✅ Great option"}
              {item.tags.length === 1 && "👍 Contributes to your goals"}
              {item.tags.length === 0 && "⚠ Consider alternatives"}
            </p>

            <p style={{ fontSize: 12 }}>
              {item.availableAtGiant
                ? "✅ Available at Giant"
                : "❌ Not available at Giant"}
            </p>

            {item.recommendation && (
              <p style={{
                fontSize: 12,
                background: "#e6fff0",
                padding: 6,
                borderRadius: 8
              }}>
                💡 {item.recommendation}
              </p>
            )}

            <button
              onClick={() => addToCart(item)}
              style={{
                marginTop: 8,
                padding: 8,
                borderRadius: 10,
                border: "none",
                background: "#005555",
                color: "white",
                width: "100%"
              }}
            >
              Add to Cart
            </button>

          </div>
        ))}

        {/* Cart */}
        {cart.length > 0 && (
          <div style={{
            marginTop: 15,
            background: "#f0f0f0",
            padding: 12,
            borderRadius: 12
          }}>
            <h4>🛒 Cart</h4>
            <p>{cart.length} items</p>

            {cart.map((item, i) => (
              <div key={i} style={{ fontSize: 12 }}>
                • {item.name}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
``