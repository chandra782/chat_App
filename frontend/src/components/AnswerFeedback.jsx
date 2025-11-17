import { useState } from "react";

function AnswerFeedback({ onFeedback }) {
  const [selected, setSelected] = useState(null);

  const handleClick = (type) => {
    setSelected(type);
    if (onFeedback) onFeedback(type);
  };

  return (
    <div className="flex gap-2 mt-3">
      <button
        onClick={() => handleClick("like")}
        className={`px-3 py-1.5 rounded border transition-colors ${
          selected === "like"
            ? "bg-green-600 text-white border-green-600"
            : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-green-50 dark:hover:bg-green-900/20"
        }`}
      >
        👍
      </button>

      <button
        onClick={() => handleClick("dislike")}
        className={`px-3 py-1.5 rounded border transition-colors ${
          selected === "dislike"
            ? "bg-red-600 text-white border-red-600"
            : "bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20"
        }`}
      >
        👎
      </button>
    </div>
  );
}

export default AnswerFeedback;
