import React from "react";

function Poll({ poll, onVote }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "10px", marginBottom: "20px" }}>
      <h2>{poll.question}</h2>
      {poll.options.map(opt => (
        <button
          key={opt._id}
          onClick={() => onVote(opt._id)}
          style={{
            display: "block",
            marginBottom: "8px",
            width: "100%",
            padding: "8px",
            borderRadius: "5px",
            backgroundColor: "#4f46e5",
            color: "#fff",
            border: "none",
            cursor: "pointer"
          }}
        >
          {opt.text}
        </button>
      ))}
    </div>
  );
}

export default Poll;
