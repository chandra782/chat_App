import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import ChatWindow from "../components/ChatWindow";
import ThemeToggle from "../components/ThemeToggle";

function ChatPage() {
  const { sessionId } = useParams();

  return (
    <div className="flex h-screen dark:bg-gray-900 bg-gray-100 overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <ThemeToggle />
        <ChatWindow sessionId={sessionId} />
      </div>
    </div>
  );
}

export default ChatPage;
