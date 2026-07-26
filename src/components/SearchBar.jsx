import { useState } from "react";

function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");

  function handleSearch() {
    if (!input.trim()) return;

    onSearch(input.trim());
    setInput("");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4">

      <input
        type="text"
        placeholder="Search city..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSearch();
        }}
        className="flex-1 rounded-xl p-3 text-black outline-none"
      />

      <button
        onClick={handleSearch}
        className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-xl font-bold transition"
      >
        Search
      </button>

    </div>
  );
}

export default SearchBar;