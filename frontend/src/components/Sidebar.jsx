import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const [sessions, setSessions] = useState([]);
  const location = useLocation();

  useEffect(() => {
    fetch("http://localhost:5000/api/sessions")
      .then((res) => res.json())
      .then((data) => setSessions(data || []))
      .catch((err) => console.error("Error fetching sessions:", err));
  }, []);

  return (
    <div className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col h-full">
      <div className="p-4 border-b dark:border-gray-700">
        <h2 className="text-lg font-semibold dark:text-white">Chats</h2>
      </div>
      <div className="flex-1 overflow-y-auto p-2">
        {sessions.length === 0 && (
          <p className="text-sm text-gray-500 dark:text-gray-400 px-3 py-2">
            No chats yet
          </p>
        )}
        {sessions.map((s) => {
          const isActive = location.pathname === `/chat/${s.id}`;
          return (
            <Link
              key={s.id}
              to={`/chat/${s.id}`}
              className={`block px-3 py-2 mb-1 rounded transition-colors ${
                isActive
                  ? "bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100"
                  : "hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200"
              }`}
            >
              {s.title}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Sidebar;
