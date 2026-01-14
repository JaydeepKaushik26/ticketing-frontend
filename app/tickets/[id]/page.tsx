"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function TicketDetailsPage() {
  const { id } = useParams();
  const ticketId = Number(id);

  const [ticket, setTicket] = useState<any>(null);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetch(`http://localhost:8080/tickets/${ticketId}`)
      .then((res) => res.json())
      .then(setTicket);
  }, [ticketId]);

  const submitRating = async () => {
    await fetch(
      `http://localhost:8080/tickets/${ticketId}/rate?rating=${rating}&feedback=${feedback}`,
      { method: "POST" }
    );

    alert("Thanks for your feedback!");
    window.location.reload();
  };

  if (!ticket) return <p>Loading...</p>;

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2>🎫 Ticket #{ticket.id}</h2>

        <p><b>Subject:</b> {ticket.subject}</p>
        <p><b>Status:</b> {ticket.status}</p>

        {ticket.status === "RESOLVED" || ticket.status === "CLOSED" ? (
          <>
            <hr />
            <h3>⭐ Rate Resolution</h3>

            {ticket.rating ? (
              <>
                <p><b>Your Rating:</b> {ticket.rating} ⭐</p>
                <p><b>Feedback:</b> {ticket.feedback}</p>
              </>
            ) : (
              <>
                <select
                  value={rating}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      {r} Star{r > 1 && "s"}
                    </option>
                  ))}
                </select>

                <textarea
                  placeholder="Optional feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  style={textareaStyle}
                />

                <button onClick={submitRating} style={btnStyle}>
                  Submit Rating
                </button>
              </>
            )}
          </>
        ) : (
          <p>Rating available after resolution</p>
        )}
      </div>
    </div>
  );
}

/* styles */
const pageStyle = { minHeight: "100vh", padding: 40, background: "#f4f6f8" };
const cardStyle = { background: "#fff", padding: 30, borderRadius: 8 };
const textareaStyle = { width: "100%", height: 80, marginTop: 10 };
const btnStyle = { marginTop: 10, padding: "8px 12px" };