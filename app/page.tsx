"use client";

import { useState } from "react";
import { supabase } from "./lib/supabase";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [section, setSection] = useState("Dashboard");

  const categories = [
    "Clothing",
    "Electronics",
    "Groceries",
    "Building Materials",
    "Food Products",
  ];

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setLoggedIn(true);
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setLoggedIn(false);
    setEmail("");
    setPassword("");
  }

  const menu = [
    "Dashboard",
    "Customers",
    "Sellers",
    "Products",
    "Categories",
    "Orders",
  ];

  if (!loggedIn) {
    return (
      <main style={{
        minHeight: "100vh",
        background: "#fff7ed",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}>
        <section style={{
          background: "white",
          padding: "30px",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "400px",
          boxShadow: "0 4px 20px #00000015",
        }}>
          <h1 style={{
            color: "#f97316",
            textAlign: "center",
            fontSize: "30px",
          }}>
            Public Bazaar
          </h1>

          <p style={{ textAlign: "center", color: "#666" }}>
            Your Local Online Marketplace
          </p>

          <h2 style={{ textAlign: "center" }}>Login</h2>

          <form onSubmit={handleLogin}>
            <label>Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              style={inputStyle}
            />

            <label>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              style={inputStyle}
            />

            {message && (
              <p style={{ color: "red", fontSize: "14px" }}>
                {message}
              </p>
            )}

            <button type="submit" disabled={loading} style={buttonStyle}>
              {loading ? "Please wait..." : "Login"}
            </button>
          </form>

          <p style={{
            textAlign: "center",
            color: "#888",
            fontSize: "12px",
            marginTop: "25px",
          }}>
            © 2026 Public Bazaar
          </p>
        </section>
      </main>
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#fff7ed",
      fontFamily: "Arial",
    }}>
      <header style={{
        background: "#f97316",
        color: "white",
        padding: "18px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
      }}>
        <h2>Public Bazaar Admin</h2>
        <button onClick={handleLogout} style={{
          background: "white",
          color: "#f97316",
          border: 0,
          padding: "10px 18px",
          borderRadius: "8px",
        }}>
          Logout
        </button>
      </header>

      <div style={{ padding: "20px" }}>
        <h2>{section}</h2>
        <p>Welcome to Public Bazaar Marketplace.</p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          gap: "15px",
          marginTop: "20px",
        }}>
          {["Customers", "Sellers", "Products", "Orders"].map((item) => (
            <div key={item} style={cardStyle}>
              <h3>{item}</h3>
              <h2>0</h2>
              <p style={{ color: "#777" }}>Awaiting data connection</p>
            </div>
          ))}
        </div>

        <h3 style={{ marginTop: "30px" }}>Marketplace Categories</h3>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
          gap: "12px",
        }}>
          {categories.map((category) => (
            <div key={category} style={cardStyle}>
              <strong>{category}</strong>
            </div>
          ))}
        </div>

        <h3 style={{ marginTop: "30px" }}>Admin Menu</h3>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}>
          {menu.map((item) => (
            <button
              key={item}
              onClick={() => setSection(item)}
              style={{
                ...buttonStyle,
                width: "auto",
                padding: "12px 18px",
                background: section === item ? "#c2410c" : "#f97316",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <p style={{
          marginTop: "30px",
          color: "#777",
          fontSize: "13px",
        }}>
          Dashboard preview. Admin permissions, database records,
          product management and order management still need to be connected.
        </p>
      </div>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "13px",
  marginTop: "8px",
  marginBottom: "18px",
  border: "1px solid #ddd",
  borderRadius: "8px",
  boxSizing: "border-box",
};

const buttonStyle: React.CSSProperties = {
  width: "100%",
  padding: "14px",
  background: "#f97316",
  color: "white",
  border: 0,
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
};

const cardStyle: React.CSSProperties = {
  background: "white",
  padding: "18px",
  borderRadius: "12px",
  boxShadow: "0 2px 10px #00000010",
};
