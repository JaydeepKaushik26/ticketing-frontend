"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUserTickets } from "@/services/ticketService";

export default function Dashboard() {
  const [tickets, setTickets] = useState<any[]>([]);
  const userId = 1; // TEMP logged-in user

  useEffect(() => {
    getUserTickets(userId)
      .then((data) => {
        console.log("✅ Tickets received from backend:", data);
        setTickets(data);
      })
      .catch(console.error);
  }, []);

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* HEADER */}
        <div style={headerStyle}>
          <h2>User Dashboard</h2>
          <Link href="/tickets/create">
            <button style={createBtn}>+ Create Ticket</button>
          </Link>
        </div>

        <h3>My Tickets</h3>

        {/* TABLE */}
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Subject</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Priority</th>
            </tr>
          </thead>

          <tbody>
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={3} style={emptyStyle}>
                  No tickets found
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td style={tdStyle}>
                    <Link href={`/tickets/${ticket.id}`}>
                      {ticket.subject}
                    </Link>
                  </td>
                  <td style={tdStyle}>{ticket.status}</td>
                  <td style={tdStyle}>{ticket.priority}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const pageStyle = {
  minHeight: "100vh",
  background: "#f4f6f8",
  padding: 40,
};

const cardStyle = {
  maxWidth: 900,
  margin: "0 auto",
  background: "#fff",
  padding: 30,
  borderRadius: 8,
  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 20,
};

const createBtn = {
  padding: "10px 14px",
  background: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
};

const tableStyle = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const thStyle = {
  textAlign: "left" as const,
  padding: 12,
  background: "#f0f0f0",
};

const tdStyle = {
  padding: 12,
  borderBottom: "1px solid #ddd",
};

const emptyStyle = {
  textAlign: "center" as const,
  padding: 20,
  color: "#777",
};
