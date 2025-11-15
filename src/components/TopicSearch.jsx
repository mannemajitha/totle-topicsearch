import React, { useState, useMemo } from "react";

const topics = [
  { id: 1, name: "Thermodynamics", category: "Physics" },
  { id: 2, name: "Organic Chemistry", category: "Chemistry" },
  { id: 3, name: "Data Structures", category: "Computer Science" },
  { id: 4, name: "Linear Algebra", category: "Mathematics" },
  { id: 5, name: "Machine Learning", category: "Computer Science" }
];

export default function TopicSearch() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return topics.filter((t) => t.name.toLowerCase().includes(q));
  }, [query]);

  return (
    <div>
      <input
        type="text"
        placeholder="Search topics..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />

      <div className="topic-list">
        {filtered.length === 0 ? (
          <p className="no-topics">No topics found</p>
        ) : (
          filtered.map((t) => (
            <div key={t.id} className="topic-card">
              <h3>{t.name}</h3>
              <p>{t.category}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}