'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createTicket } from '@/services/ticketService';

export default function CreateTicketPage() {
  const router = useRouter();

  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('HIGH');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!subject || !description) {
      alert('All fields required');
      return;
    }

    setLoading(true);

    try {
      await createTicket({
        userId: 1,
        subject,
        description,
        priority,
      });

      alert('Ticket created successfully');
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Failed to create ticket');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>🎫 Create Support Ticket</h2>

        <div style={fieldStyle}>
          <label style={labelStyle}>Subject</label>
          <input
            style={inputStyle}
            placeholder="Enter ticket subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Description</label>
          <textarea
            style={textareaStyle}
            placeholder="Describe your issue in detail"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Priority</label>
          <select
            style={inputStyle}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>

        <button
          style={buttonStyle}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? 'Submitting...' : 'Submit Ticket'}
        </button>
      </div>
    </div>
  );
}

/* ---------- Styles ---------- */

const pageStyle = {
  minHeight: '100vh',
  background: '#f4f6f8',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const cardStyle = {
  width: '100%',
  maxWidth: 500,
  background: '#fff',
  padding: 30,
  borderRadius: 10,
  boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
};

const titleStyle = {
  marginBottom: 20,
  textAlign: 'center' as const,
};

const fieldStyle = {
  marginBottom: 16,
};

const labelStyle = {
  display: 'block',
  marginBottom: 6,
  fontWeight: 600,
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: 6,
  border: '1px solid #ccc',
};

const textareaStyle = {
  ...inputStyle,
  height: 100,
};

const buttonStyle = {
  width: '100%',
  padding: '12px',
  background: '#1976d2',
  color: '#fff',
  border: 'none',
  borderRadius: 6,
  fontSize: 16,
  cursor: 'pointer',
};
