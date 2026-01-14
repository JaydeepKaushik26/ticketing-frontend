"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "@/services/authService";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    const data = await login(email);
    localStorage.setItem("user", JSON.stringify(data));
    router.push("/dashboard");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>Login</h2>

        <input
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <button onClick={handleLogin} style={buttonStyle}>
          Login
        </button>
      </div>
    </div>
  );
}


const pageStyle = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #667eea, #764ba2)",
};

const cardStyle = {
  background: "#fff",
  padding: 32,
  borderRadius: 10,
  minWidth: 320,
  boxShadow: "0 15px 35px rgba(0,0,0,0.15)",
};

const titleStyle = {
  marginBottom: 20,
  textAlign: "center" as const,
  fontWeight: 600,
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: 16,
  borderRadius: 6,
  border: "1px solid #ddd",
  fontSize: 14,
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: 6,
  border: "none",
  background: "#667eea",
  color: "#fff",
  fontSize: 14,
  fontWeight: 600,
  cursor: "pointer",
};
