"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type Role = "USER" | "SUPPORT" | "ADMIN";

// TEMP role (later comes from auth/JWT)
const USER_ROLE: Role = "ADMIN";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    // later: clear token
    router.push("/login");
  };

  return (
    <nav style={navStyle}>
      <div style={leftStyle}>
        <strong>🎫 Ticketing System</strong>
      </div>

      <div style={rightStyle}>
        <Link href="/dashboard" style={linkStyle}>
          Dashboard
        </Link>

        {USER_ROLE === "ADMIN" && (
          <Link href="/admin" style={linkStyle}>
            Admin
          </Link>
        )}

        {USER_ROLE === "SUPPORT" && (
          <Link href="/support" style={linkStyle}>
            Support
          </Link>
        )}

        <button
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

/* ---------- Styles ---------- */

const navStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "12px 24px",
  background: "#1f2937",
  color: "#fff",
};

const leftStyle = {
  fontSize: 18,
};

const rightStyle = {
  display: "flex",
  alignItems: "center",
  gap: 16,
};

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
};

const logoutBtn = {
  padding: "6px 10px",
  cursor: "pointer",
};
