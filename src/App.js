import React, { useState, useEffect, useCallback } from "react";
import PollCreator from "./components/PollCreator";
import Poll from "./components/Poll";
import Results from "./components/Results";
import axios from "axios";

function App() {
  const [polls, setPolls] = useState([]);
  const [selectedPoll, setSelectedPoll] = useState(null);
  const [votes, setVotes] = useState({});

  // Fetch all polls
  const fetchPolls = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/polls");
      setPolls(res.data);
      if (res.data.length > 0 && !selectedPoll) {
        selectPoll(res.data[0]);
      }
    } catch (err) {
      console.error(err);
    }
  }, [selectedPoll]);

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);

  // Select a poll to vote on
  const selectPoll = (poll) => {
    setSelectedPoll(poll);
    const initialVotes = {};
    poll.options.forEach((opt) => (initialVotes[opt._id] = opt.votes));
    setVotes(initialVotes);
  };

  // Create a new poll
  const createPoll = async (newPoll) => {
    try {
      const res = await axios.post("http://localhost:5000/api/polls", newPoll);
      setPolls([...polls, res.data]);
      selectPoll(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Vote for an option
  const handleVote = async (optionId) => {
    try {
      const res = await axios.post(
        `http://localhost:5000/api/polls/${selectedPoll._id}/vote`,
        { optionId }
      );
      setSelectedPoll(res.data);
      const updatedVotes = {};
      res.data.options.forEach((opt) => (updatedVotes[opt._id] = opt.votes));
      setVotes(updatedVotes);
    } catch (err) {
      console.error(err);
    }
  };

  // Delete a poll
  const handleDelete = async (pollId) => {
    try {
      await axios.delete(`http://localhost:5000/api/polls/${pollId}`);
      const updatedPolls = polls.filter((p) => p._id !== pollId);
      setPolls(updatedPolls);
      if (selectedPoll && selectedPoll._id === pollId) {
        setSelectedPoll(updatedPolls[0] || null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📊 React Polling App</h1>

      {/* Poll Creator */}
      <PollCreator onCreate={createPoll} />

      {/* List of all polls */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "15px", marginTop: "20px" }}>
        {polls.map((p) => (
          <div
            key={p._id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <h3>{p.question}</h3>
            <button onClick={() => selectPoll(p)}>Select</button>
            <button
              onClick={() => handleDelete(p._id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* Selected Poll */}
      {selectedPoll && (
        <div style={{ marginTop: "30px" }}>
          <Poll poll={selectedPoll} onVote={handleVote} />
          <Results votes={votes} options={selectedPoll.options} />
        </div>
      )}
    </div>
  );
}

export default App;
