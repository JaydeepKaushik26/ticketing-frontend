// src/services/ticketService.ts

export async function getUserTickets(userId: number) {
  const res = await fetch(
    `http://localhost:8080/tickets/user/${userId}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch tickets");
  }

  return res.json();
}

export async function createTicket(data: {
  userId: number;
  subject: string;
  description: string;
  priority: string;
}) {
  const query = new URLSearchParams({
    userId: data.userId.toString(),
    subject: data.subject,
    description: data.description,
    priority: data.priority,
  }).toString();

  const res = await fetch(
    `http://localhost:8080/tickets?${query}`,
    {
      method: "POST",
    }
  );

  if (!res.ok) {
    throw new Error("Failed to create ticket");
  }

  return res.json();
}
