export default function ClubCard({ club, onJoin, onClick }) {
  return (
    <div className="club-card" onClick={onClick}>
      <div className="club-banner" style={{ background: club.color }}>
        {club.emoji}
        <span className="club-tag">{club.cat}</span>
      </div>
      <div className="club-body">
        <div className="club-name">{club.short || club.name}</div>
        <div className="club-desc">{club.desc}</div>
        <div className="club-meta">
          <span className="club-members">👥 {club.members} anggota</span>
          <button
            className={`join-btn ${club.joined ? "joined" : "join"}`}
            onClick={(e) => {
              e.stopPropagation();
              onJoin(club.id);
            }}
          >
            {club.joined ? "✓ Joined" : "+ Join"}
          </button>
        </div>
      </div>
    </div>
  );
}
