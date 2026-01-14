const API_BASE = "http://localhost:8080";

export async function getAllTickets() {
  const res = await fetch(`${API_BASE}/tickets/admin`);
  if (!res.ok) throw new Error("Failed to fetch tickets");
  return res.json();
}

export async function updateTicketStatus(ticketId: number, status: string) {
  const res = await fetch(
    `${API_BASE}/tickets/${ticketId}/status?status=${status}`,
    { method: "PUT" }
  );
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}
