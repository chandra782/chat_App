module.exports = {
  sessions: [
    { id: "session_1", title: "First Chat" },
    { id: "session_2", title: "Sales Report" },
  ],

  conversations: {
    session_1: [
      {
        user: "Hello",
        bot: {
          text: "Hi! This is mock data.",
          table: [
            { key: "Name", value: "ChatGPT" },
            { key: "Version", value: "Mock v1" },
          ],
        },
      },
    ],
    session_2: [],
  },
};
