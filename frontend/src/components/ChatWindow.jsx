import { useEffect, useState } from "react";
import ChatInput from "./ChatInput";
import TableResponse from "./TableResponse";
import AnswerFeedback from "./AnswerFeedback";

function ChatWindow({ sessionId }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!sessionId) return;
    
    setLoading(true);
    fetch(`http://localhost:5000/api/session/${sessionId}`)
      .then((res) => res.json())
      .then((data) => {
        setMessages(data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching session:", err);
        setLoading(false);
      });
  }, [sessionId]);

  const sendMessage = async (text) => {
    if (!text.trim() || !sessionId) return;

    const userMessage = { user: text, bot: null };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await fetch(`http://localhost:5000/api/chat/${sessionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text }),
      });

      const data = await res.json();
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = { user: text, bot: data };
        return updated;
      });
    } catch (err) {
      console.error("Error sending message:", err);
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          user: text,
          bot: { text: "Error: Could not send message" },
        };
        return updated;
      });
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {loading && (
          <div className="text-center text-gray-500 dark:text-gray-400">
            Loading...
          </div>
        )}
        
        {!loading && messages.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
            No messages yet. Start a conversation!
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm"
          >
            <p className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
              You:
            </p>
            <p className="mb-4 text-gray-700 dark:text-gray-300">{msg.user}</p>

            {msg.bot && (
              <>
                <p className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                  Bot:
                </p>
                <p className="mb-3 text-gray-700 dark:text-gray-300">
                  {msg.bot.text}
                </p>

                {msg.bot.table && msg.bot.table.length > 0 && (
                  <div className="mt-3">
                    <TableResponse data={msg.bot.table} />
                  </div>
                )}

                <AnswerFeedback
                  onFeedback={(f) => console.log("Feedback:", f)}
                />
              </>
            )}
          </div>
        ))}
      </div>

      <ChatInput onSend={sendMessage} />
    </div>
  );
}

export default ChatWindow;
