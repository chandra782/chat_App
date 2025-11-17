import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  const startNewChat = async () => {
    const res = await fetch("http://localhost:5000/api/new-chat");
    const data = await res.json();
    navigate(`/chat/${data.sessionId}`);
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
      <button
        onClick={startNewChat}
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
      >
        Start New Chat
      </button>
    </div>
  );
}

export default LandingPage;
