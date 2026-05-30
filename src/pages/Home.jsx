import ClubCard from "../components/ClubCard";

export default function Home({ clubs, toggleJoin, openProfile, setView }) {
  const topClubs = clubs.slice(0, 4);
  const upcomingEvents = clubs
    .flatMap((c) => c.upcoming.map((ev) => ({ ...ev, club: c })))
    .slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <div className="hero">
        <div className="hero-badge">🎓 Student Platform</div>
        <h1>
          Find the Best <em>Clubs</em>
          <br />
          at Your Campus
        </h1>
        <p>
          Don't miss out on the exciting communities at your campus. Discover, join, and
          become part of them!
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={() => setView("discover")}>🔍 Explore Clubs</button>
          <button className="btn-outline" onClick={() => setView("matcher")}>✨ Find What You Like</button>
        </div>
      </div>

      {/* POPULAR CLUBS */}
      <div className="section-title">
        🔥 Popular Clubs <span className="section-badge">Trending</span>
      </div>
      <div className="club-grid">
        {topClubs.map((club) => (
          <ClubCard
            key={club.id}
            club={club}
            onJoin={toggleJoin}
            onClick={() => openProfile(club.id, "home")}
          />
        ))}
      </div>

      {/* UPCOMING EVENTS */}
      <div style={{ marginTop: "1.5rem" }}>
        <div className="section-title">
          📅 Upcoming Events <span className="section-badge">This Week</span>
        </div>
        {upcomingEvents.map((ev, i) => (
          <div key={i} className="event-item">
            <div className="event-date" style={{ background: ev.club.accent }}>
              <div className="event-day">{ev.day}</div>
              <div className="event-mo">{ev.mo}</div>
            </div>
            <div>
              <div style={{ fontSize: ".85rem", fontWeight: 600 }}>{ev.name}</div>
              <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>
                📍 {ev.loc} · {ev.club.short || ev.club.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
