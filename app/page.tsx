"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#fff7ed",
      fontFamily: "Arial",
      padding: "25px"
    }}>
      <header style={{
        background: "#f97316",
        color: "white",
        padding: "25px",
        borderRadius: "15px",
        textAlign: "center"
      }}>
        <h1>PUBLIC BAZAAR</h1>
        <p>India's Multi-Vendor Marketplace</p>
      </header>

      <section style={{
        maxWidth: "400px",
        margin: "40px auto",
        background: "white",
        padding: "25px",
        borderRadius: "15px"
      }}>
        <h2>Admin Login</h2>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{width:"100%",padding:"12px",marginBottom:"15px"}}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{width:"100%",padding:"12px",marginBottom:"15px"}}
        />

        <button style={{
          width:"100%",
          padding:"14px",
          background:"#f97316",
          color:"white",
          border:0,
          borderRadius:"8px"
        }}>
          Login
        </button>
      </section>
    </main>
  );
}
