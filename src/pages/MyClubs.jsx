// src/pages/MyClubs.jsx
import ClubCard from "../components/ClubCard";

export default function MyClubs({ clubs, toggleJoin, openProfile }) {
  const joined = clubs.filter((c) => c.joined);

  return (
    <div>
      <div className="section-title">📋 My Club </div>
      {joined.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📭</div>
          <p style={{ marginBottom: "1rem" }}>You haven't joined any clubs yet.</p>
          <p style={{ fontSize: ".85rem" }}>Find clubs that match your interests on the Discover page!</p>
        </div>
      ) : (
        <div className="club-grid">
          {joined.map((club) => (
            <ClubCard
              key={club.id}
              club={club}
              onJoin={toggleJoin}
              onClick={() => openProfile(club.id, "myclubs")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
