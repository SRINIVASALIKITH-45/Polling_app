import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function Results({ votes, options }) {
  const data = options.map(opt => ({
    name: opt.text,
    value: votes[opt._id] || 0
  }));

  const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#a29bfe"];

  return (
    <div style={{ border: "1px solid #ccc", padding: "15px", borderRadius: "10px" }}>
      <h2>Results</h2>
      <PieChart width={300} height={250}>
        <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
          {data.map(entry => <Cell key={entry.name} fill={COLORS[Math.floor(Math.random() * COLORS.length)]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default Results;
