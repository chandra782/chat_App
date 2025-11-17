function TableResponse({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="overflow-x-auto mt-3">
      <table className="table-auto border-collapse w-full text-left text-sm">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-600">
            <th className="border border-gray-300 dark:border-gray-500 px-3 py-2 font-semibold text-gray-800 dark:text-gray-200">
              Key
            </th>
            <th className="border border-gray-300 dark:border-gray-500 px-3 py-2 font-semibold text-gray-800 dark:text-gray-200">
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              className="bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <td className="border border-gray-300 dark:border-gray-500 px-3 py-2 text-gray-800 dark:text-gray-200">
                {row.key}
              </td>
              <td className="border border-gray-300 dark:border-gray-500 px-3 py-2 text-gray-700 dark:text-gray-300">
                {row.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableResponse;
