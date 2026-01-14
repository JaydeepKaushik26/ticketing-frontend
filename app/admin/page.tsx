"use client";

import { useEffect, useState } from "react";
import { getAllTickets, updateTicketStatus } from "@/services/adminService";

export default function AdminPage() {
  const [tickets, setTickets] = useState<any[]>([]);

  useEffect(() => {
    getAllTickets().then(setTickets).catch(console.error);
  }, []);

  const handleStatusChange = async (id: number, status: string) => {
    await updateTicketStatus(id, status);
    alert("Status updated");
    const updated = await getAllTickets();
    setTickets(updated);
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2>👑 Admin Panel</h2>

        <table style={tableStyle}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Subject</th>
              <th>Status</th>
              <th>Priority</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.subject}</td>
                <td>
                  <select
                    value={t.status}
                    onChange={(e) => handleStatusChange(t.id, e.target.value)}
                  >
                    <option value="OPEN">OPEN</option>
                    <option value="IN_PROGRESS">IN_PROGRESS</option>
                    <option value="RESOLVED">RESOLVED</option>
                    <option value="CLOSED">CLOSED</option>
                  </select>
                </td>
                <td>{t.priority}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* styles */
const pageStyle = { minHeight: "100vh", padding: 40, background: "#f4f6f8" };
const cardStyle = { background: "#fff", padding: 30, borderRadius: 8 };
const tableStyle = { width: "100%", borderCollapse: "collapse" as const };
