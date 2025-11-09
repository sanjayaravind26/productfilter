import React from "react";

export default function ActiveFiltersBar({ active, onChange }) {
  const clearFilter = (key) => {
    const copy = { ...active };
    delete copy[key];
    onChange(copy);
  };

  const clearAll = () => onChange({});

  const activeKeys = Object.entries(active).filter(([_, v]) => v && v.length !== 0);

  if (activeKeys.length === 0) return null;

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {activeKeys.map(([key, val]) => (
        <span key={key} className="bg-blue-100 px-3 py-1 rounded-full text-sm">
          {key}: {Array.isArray(val) ? val.join(", ") : val}
          <button className="ml-1 text-red-500" onClick={() => clearFilter(key)}>
            ✕
          </button>
        </span>
      ))}
      <button onClick={clearAll} className="text-red-600 font-semibold ml-2">
        Clear All
      </button>
    </div>
  );
}
