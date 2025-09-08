const express = require("express");
const router = express.Router();
const Poll = require("../models/Poll");

// -------------------- CREATE NEW POLL --------------------
router.post("/", async (req, res) => {
  try {
    const { question, options } = req.body;
    const poll = new Poll({
      question,
      options: options.map((opt) => ({ text: opt })),
    });
    await poll.save();
    res.status(201).json(poll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- GET ALL POLLS --------------------
router.get("/", async (req, res) => {
  try {
    const polls = await Poll.find();
    res.json(polls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- VOTE FOR AN OPTION --------------------
router.post("/:pollId/vote", async (req, res) => {
  try {
    const { optionId } = req.body;
    const poll = await Poll.findById(req.params.pollId);
    if (!poll) return res.status(404).json({ message: "Poll not found" });

    const option = poll.options.id(optionId);
    if (!option) return res.status(404).json({ message: "Option not found" });

    option.votes += 1;
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// -------------------- DELETE A POLL --------------------
router.delete("/:pollId", async (req, res) => {
  try {
    const poll = await Poll.findByIdAndDelete(req.params.pollId);
    if (!poll) return res.status(404).json({ message: "Poll not found" });
    res.json({ message: "Poll deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
