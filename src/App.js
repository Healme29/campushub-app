import { useState } from "react";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import AIMatcher from "./pages/AIMatcher";
import MyClubs from "./pages/MyClubs";
import ClubProfile from "./pages/ClubProfile";
import { clubs as initialClubs } from "./data/clubs";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");
  const [clubs, setClubs] = useState(initialClubs);
  const [selectedClub, setSelectedClub] = useState(null);
  const [prevPage, setPrevPage] = useState("home");

  const toggleJoin = (id) => {
    setClubs((prev) =>
      prev.map((c) => (c.id === id ? { ...c, joined: !c.joined } : c))
    );
  };

  const openProfile = (id, from) => {
    setPrevPage(from || page);
    setSelectedClub(id);
    setPage("profile");
  };

  const navItems = [
    { key: "home", label: "🏠 Home" },
    { key: "discover", label: "🔍 Discover" },
    { key: "matcher", label: "✨ AI Matcher" },
    { key: "myclubs", label: "📋 My Clubs" },
  ];

  const props = { clubs, toggleJoin, openProfile };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          NJUPT<span>Clubs</span>Hub
        </div>
        <div className="nav-links">
          {navItems.map((n) => (
            <button
              key={n.key}
              className={`nav-btn ${page === n.key ? "active" : ""}`}
              onClick={() => setPage(n.key)}
            >
              {n.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        {page === "home" && <Home {...props} setView={setPage} />}
        {page === "discover" && <Discover {...props} />}
        {page === "matcher" && <AIMatcher {...props} />}
        {page === "myclubs" && <MyClubs {...props} />}
        {page === "profile" && (
          <ClubProfile
            club={clubs.find((c) => c.id === selectedClub)}
            toggleJoin={toggleJoin}
            onBack={() => setPage(prevPage)}
          />
        )}
      </main>
    </div>
  );
}
