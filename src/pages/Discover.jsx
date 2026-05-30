import { useState } from "react";
import ClubCard from "../components/ClubCard";

const filters = ["All", "Technology", "Arts", "Sports", "Music", "Business"];

export default function Discover({ clubs, toggleJoin, openProfile }) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = clubs.filter((c) => {
    const matchCat = activeFilter === "All" || c.cat === activeFilter;
    const matchSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.desc.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <div className="section-title" style={{ marginBottom: ".5rem" }}>
        🔍 All Club
      </div>
      <div className="search-bar">
        <input
          className="search-input"
          placeholder="Search for club name or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {filters.map((f) => (
          <button
            key={f}
            className={`filter-btn ${activeFilter === f ? "active" : ""}`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p style={{ color: "var(--muted)", textAlign: "center", padding: "2rem" }}>
          No matching clubs 😅
        </p>
      ) : (
        <div className="club-grid">
          {filtered.map((club) => (
            <ClubCard
              key={club.id}
              club={club}
              onJoin={toggleJoin}
              onClick={() => openProfile(club.id, "discover")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
