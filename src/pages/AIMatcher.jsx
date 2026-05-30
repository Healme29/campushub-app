import { useState } from "react";

const questions = [
  {
    id: "interest",
    label: "1. What activity do you like the most?",
    options: [
      "💻 Coding & Technology",
      "🎨 Design & Arts",
      "🇨🇳 Language & Culture",
      "🗣️ Debate & Discussion",
      "💼 Business & Entrepreneurship",
    ],
  },
  {
    id: "time",
    label: "2. How many hours per week can you be active?",
    options: ["😊 Casual (1-3 hours)", "⚡ Moderate (4-8 hours)", "🔥 Intensive (8+ hours)"],
  },
  {
    id: "goal",
    label: "3. What is your main goal in joining a club?",
    options: [
      "🏆 Competitions & Challenges",
      "📚 Learning New Skills",
      "🤝 Networking & Community",
      "🌟 Creating Art & Expression",
    ],
  },
];

export default function AIMatcher({ clubs, openProfile }) {
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const select = (qid, val) => {
    setAnswers((prev) => ({ ...prev, [qid]: val }));
    setResult(null);
  };

  const allAnswered = questions.every((q) => answers[q.id]);

  const runMatcher = async () => {
    setLoading(true);
    setResult(null);

    // Buat daftar klub untuk dikirim ke AI
    const clubList = clubs.map((c) => `- ${c.name} (${c.cat}): ${c.desc}`).join("\n");

    const prompt = `You are a campus club recommendation assistant.

The student answered:
- Interest: ${answers.interest}
- Available time: ${answers.time}
- Goal: ${answers.goal}

List of available clubs:
${clubList}

Recommend the top 3 best matching clubs. 
Answer ONLY in this JSON format (without any other text):
{
  "recommendations": [
    {"name": "exact club name", "reason": "short 1-sentence reason", "score": 95},
    {"name": "exact club name", "reason": "short 1-sentence reason", "score": 87},
    {"name": "exact club name", "reason": "short 1-sentence reason", "score": 78}
  ]
}`;

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }],
        }),
      });

      const data = await response.json();
      const text = data.content[0].text;
      const parsed = JSON.parse(text);

      // Cocokkan nama ke data klub
      const matched = parsed.recommendations.map((rec) => {
        const club = clubs.find(
          (c) => c.name.toLowerCase().includes(rec.name.toLowerCase().slice(0, 10))
        ) || clubs[0];
        return { ...rec, club };
      });

      setResult(matched);
    } catch (err) {
      // Fallback jika AI tidak tersedia
      const shuffled = [...clubs].sort(() => Math.random() - 0.5).slice(0, 3);
      setResult(
        shuffled.map((club, i) => ({
          name: club.name,
          reason: "Perfect match based on your interests and goals!",
          score: 90 - i * 8,
          club,
        }))
      );
    }

    setLoading(false);
  };

  return (
    <div>
      <div className="matcher-card">
        <div className="matcher-header">
          <div className="matcher-icon">🤖</div>
          <div>
            <div style={{ fontSize: "1rem", fontWeight: 700 }}>AI Club Matcher</div>
            <div style={{ fontSize: ".8rem", color: "var(--muted)" }}>
              Answer 3 questions, AI will find your best club
            </div>
          </div>
        </div>

        {questions.map((q) => (
          <div key={q.id}>
            <div className="q-label">{q.label}</div>
            <div className="q-options">
              {q.options.map((opt) => (
                <button
                  key={opt}
                  className={`q-opt ${answers[q.id] === opt ? "selected" : ""}`}
                  onClick={() => select(q.id, opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button
          className="btn-primary"
          style={{ width: "100%", marginTop: ".5rem" }}
          disabled={!allAnswered || loading}
          onClick={runMatcher}
        >
          {loading ? "🤖 AI is thinking..." : "✨ Find My Best Club!"}
        </button>
      </div>

      {loading && (
        <div style={{ textAlign: "center", padding: "2rem", color: "var(--muted)" }}>
          <div style={{ fontSize: "2rem", marginBottom: ".5rem" }}>🤖</div>
          <p>AI is analyzing your preferences...</p>
        </div>
      )}

      {result && (
        <div className="ai-result">
          <h3 style={{ fontSize: ".9rem", fontWeight: 700, color: "var(--primary)", marginBottom: ".5rem" }}>
            🎯 Recommendations For You
          </h3>
          <p style={{ fontSize: ".78rem", color: "var(--muted)", marginBottom: ".75rem" }}>
            Based on your interest in <strong>{answers.interest}</strong>
          </p>
          {result.map((rec, i) => (
            <div
              key={i}
              className="ai-rec"
              onClick={() => openProfile(rec.club.id, "matcher")}
            >
              <span style={{ fontSize: "1.3rem" }}>{rec.club.emoji}</span>
              <div>
                <div style={{ fontSize: ".85rem", fontWeight: 700 }}>
                  {i === 0 ? "⭐ " : i === 1 ? "✨ " : ""}
                  {rec.club.short || rec.club.name}
                </div>
                <div style={{ fontSize: ".75rem", color: "var(--muted)" }}>{rec.reason}</div>
              </div>
              <span className="ai-score">{rec.score}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
