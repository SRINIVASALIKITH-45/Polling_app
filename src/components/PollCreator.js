import React, { useState } from "react";
import { generateId } from "../utils/generateId";

function PollCreator({ onCreate }) {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState([
    { id: generateId(), value: "" },
    { id: generateId(), value: "" },
  ]);

  const handleOptionChange = (id, value) => {
    setOptions(prev => prev.map(opt => opt.id === id ? { ...opt, value } : opt));
  };

  const addOption = () => {
    setOptions([...options, { id: generateId(), value: "" }]);
  };

  const handleCreate = () => {
    if (!question.trim() || options.some(o => !o.value.trim())) {
      alert("Please fill in all fields");
      return;
    }
    onCreate({
      question,
      options: options.map(o => o.value)
    });
    // Reset form
    setQuestion("");
    setOptions([
      { id: generateId(), value: "" },
      { id: generateId(), value: "" }
    ]);
  };

  return (
    <div style={{ border: "1px solid #ddd", padding: "20px", borderRadius: "15px", maxWidth: "500px" }}>
      <h2>Create a New Poll</h2>
      <input
        type="text"
        placeholder="Poll question..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "8px", borderRadius: "5px" }}
      />
      {options.map(opt => (
        <input
          key={opt.id}
          type="text"
          placeholder="Option"
          value={opt.value}
          onChange={(e) => handleOptionChange(opt.id, e.target.value)}
          style={{ width: "100%", marginBottom: "8px", padding: "8px", borderRadius: "5px" }}
        />
      ))}
      <button onClick={addOption} style={{ marginRight: "10px" }}>➕ Add Option</button>
      <button onClick={handleCreate}>✅ Create Poll</button>
    </div>
  );
}

export default PollCreator;
