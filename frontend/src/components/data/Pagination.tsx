import React from 'react';

// Section 8.4: Pagination Configuration Requirements
interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  total: number;
  limit: number;
  setLimit: (limit: number) => void;
}

export  function Pagination({
  page,
  setPage,
  total,
  limit,
  setLimit,
}: PaginationProps) {

  const totalPages = Math.ceil(total / limit) || 1;

  // Handle Enter key for "Jump to page"
  const handleJumpPage = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const val = Number((e.target as HTMLInputElement).value);
      if (val >= 1 && val <= totalPages) {
        setPage(val);
      }
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mt-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">

      {/* 🔢 Page Info - Section 8.4 requirement: Total record count display */}
      <div className="text-sm text-gray-600">
        Showing page <span className="font-bold text-gray-900">{page}</span> of <span className="font-bold text-gray-900">{totalPages}</span> 
        <span className="ml-2 text-gray-400">({total.toLocaleString()} total records)</span>
      </div>

      <div className="flex items-center gap-4">
        {/* ⬅️➡️ Navigation - Section 8.4: Previous/Next navigation */}
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Prev
          </button>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>

        {/* 🔢 Jump to Page - Section 8.4 Requirement */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Go to:</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            placeholder="Page #"
            onKeyDown={handleJumpPage}
            className="border border-gray-300 px-3 py-1.5 rounded-lg w-20 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        {/* 📊 Page Size - Section 8.4: 500, 5000, 10000 rows */}
        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1); // Reset to page 1 when limit changes
          }}
          className="border border-gray-300 px-3 py-1.5 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none cursor-pointer"
        >
          <option value={500}>500 / page</option>
          <option value={5000}>5000 / page</option>
          <option value={10000}>10000 / page</option>
        </select>
      </div>
    </div>
  );
}