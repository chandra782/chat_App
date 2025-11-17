const express = require("express");
const cors = require("cors");
const mockData = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// 1. List all sessions
app.get("/api/sessions", (req, res) => {
  res.json(mockData.sessions);
});

// 2. Create new chat session
app.get("/api/new-chat", (req, res) => {
  const newId = "session_" + Date.now();
  mockData.sessions.push({ id: newId, title: "New Chat" });
  mockData.conversations[newId] = [];
  res.json({ sessionId: newId });
});

// 3. Get conversation by session ID
app.get("/api/session/:id", (req, res) => {
  const id = req.params.id;
  res.json(mockData.conversations[id] || []);
});

// 4. POST new chat message → return mock structured reply
app.post("/api/chat/:id", (req, res) => {
  const id = req.params.id;
  const question = req.body.question;

  const reply = {
    text: `Mock response for: ${question}`,
    table: [
      { key: "Example 1", value: "Value 1" },
      { key: "Example 2", value: "Value 2" },
    ],
  };

  if (!mockData.conversations[id]) {
    mockData.conversations[id] = [];
  }

  mockData.conversations[id].push({
    user: question,
    bot: reply,
  });

  res.json(reply);
});

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
