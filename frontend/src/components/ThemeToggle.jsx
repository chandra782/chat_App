import { useEffect, useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="p-2 bg-gray-200 dark:bg-gray-800">
      <button
        onClick={() => setDark(!dark)}
        className="px-4 py-1 bg-gray-900 text-white dark:bg-white dark:text-black rounded"
      >
        {dark ? "Light Mode" : "Dark Mode"}
      </button>
    </div>
  );
}

export default ThemeToggle;
