export default function ClubProfile({ club, toggleJoin, onBack }) {
  if (!club) return null;

  return (
    <div>
      <button className="back-btn" onClick={onBack}>
        ← Kembali
      </button>

      <div className="profile-banner" style={{ background: club.color }}>
        {club.emoji}
      </div>

      <div className="profile-info">
        <h2 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: 4 }}>
          {club.name}
        </h2>
        <div className="profile-tags">
          {club.tags.map((t) => (
            <span key={t} className="ptag">{t}</span>
          ))}
        </div>
        <p style={{ fontSize: ".85rem", color: "var(--muted)", lineHeight: 1.6, margin: ".75rem 0" }}>
          {club.desc}
        </p>
        <div className="stats-row">
          <div className="stat-box">
            <div className="stat-num">{club.members}</div>
            <div className="stat-lbl">Members</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">{club.events}</div>
            <div className="stat-lbl">Event/Year</div>
          </div>
          <div className="stat-box">
            <div className="stat-num">⭐ 4.8</div>
            <div className="stat-lbl">Rating</div>
          </div>
        </div>
        <button
          className="btn-primary"
          style={{ width: "100%" }}
          onClick={() => toggleJoin(club.id)}
        >
          {club.joined ? "✓ Already Joined — Leave?" : "+ Join Now"}
        </button>
      </div>

      <div className="section-title">📅 Upcoming Events</div>
      {club.upcoming.map((ev, i) => (
        <div key={i} className="event-item">
          <div className="event-date" style={{ background: club.accent }}>
            <div className="event-day">{ev.day}</div>
            <div className="event-mo">{ev.mo}</div>
          </div>
          <div>
            <div style={{ fontSize: ".85rem", fontWeight: 600 }}>{ev.name}</div>
            <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>📍 {ev.loc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
