import { useState } from "react";

const PRIMARY = "#1a1a2e";
const ACCENT = "#e94560";
const CARD = "#16213e";
const SOFT = "#0f3460";
const TEXT = "#eaeaea";
const MUTED = "#a0a0b0";

const styles = {
  app: {
    minHeight: "100vh",
    background: `linear-gradient(135deg, ${PRIMARY} 0%, #0d0d1a 60%, #1a0a2e 100%)`,
    fontFamily: "'Georgia', serif",
    color: TEXT,
    padding: "0",
  },
  header: {
    textAlign: "center",
    padding: "48px 24px 24px",
    borderBottom: `1px solid rgba(233,69,96,0.2)`,
  },
  logo: {
    fontSize: "13px",
    letterSpacing: "6px",
    color: ACCENT,
    textTransform: "uppercase",
    marginBottom: "12px",
    fontFamily: "'Georgia', serif",
  },
  title: {
    fontSize: "clamp(2rem, 5vw, 3.5rem)",
    fontWeight: "700",
    margin: "0 0 10px",
    background: `linear-gradient(90deg, #fff 30%, ${ACCENT})`,
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    lineHeight: 1.1,
  },
  subtitle: {
    color: MUTED,
    fontSize: "16px",
    margin: 0,
    fontStyle: "italic",
  },
  container: {
    maxWidth: "760px",
    margin: "0 auto",
    padding: "40px 20px",
  },
  card: {
    background: CARD,
    border: `1px solid rgba(233,69,96,0.15)`,
    borderRadius: "16px",
    padding: "32px",
    marginBottom: "24px",
    boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
  },
  sectionTitle: {
    fontSize: "11px",
    letterSpacing: "4px",
    textTransform: "uppercase",
    color: ACCENT,
    marginBottom: "20px",
    fontFamily: "'Georgia', serif",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
  },
  label: {
    display: "block",
    fontSize: "13px",
    color: MUTED,
    marginBottom: "8px",
    letterSpacing: "1px",
  },
  select: {
    width: "100%",
    background: SOFT,
    border: `1px solid rgba(233,69,96,0.25)`,
    borderRadius: "8px",
    color: TEXT,
    padding: "12px 14px",
    fontSize: "14px",
    outline: "none",
    cursor: "pointer",
    appearance: "none",
    boxSizing: "border-box",
  },
  input: {
    width: "100%",
    background: SOFT,
    border: `1px solid rgba(233,69,96,0.25)`,
    borderRadius: "8px",
    color: TEXT,
    padding: "12px 14px",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  chipGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: "4px",
  },
  chip: (active) => ({
    padding: "8px 16px",
    borderRadius: "999px",
    border: `1px solid ${active ? ACCENT : "rgba(233,69,96,0.25)"}`,
    background: active ? `rgba(233,69,96,0.18)` : "transparent",
    color: active ? "#fff" : MUTED,
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.2s",
    userSelect: "none",
  }),
  btn: {
    width: "100%",
    padding: "16px",
    background: ACCENT,
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    letterSpacing: "2px",
    textTransform: "uppercase",
    cursor: "pointer",
    fontFamily: "inherit",
    fontWeight: "700",
    transition: "opacity 0.2s",
    marginTop: "8px",
  },
  loading: {
    textAlign: "center",
    padding: "48px 24px",
    color: MUTED,
    fontSize: "15px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: `3px solid rgba(233,69,96,0.2)`,
    borderTop: `3px solid ${ACCENT}`,
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    margin: "0 auto 20px",
  },
  dayCard: {
    background: SOFT,
    borderRadius: "12px",
    padding: "20px 24px",
    marginBottom: "16px",
    borderLeft: `3px solid ${ACCENT}`,
  },
  dayTitle: {
    fontSize: "12px",
    letterSpacing: "3px",
    color: ACCENT,
    textTransform: "uppercase",
    marginBottom: "14px",
  },
  mealRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "10px",
    alignItems: "flex-start",
  },
  mealLabel: {
    fontSize: "11px",
    letterSpacing: "2px",
    color: MUTED,
    textTransform: "uppercase",
    minWidth: "70px",
    paddingTop: "2px",
  },
  mealText: {
    fontSize: "14px",
    color: TEXT,
    lineHeight: "1.5",
  },
  error: {
    background: "rgba(233,69,96,0.1)",
    border: `1px solid rgba(233,69,96,0.4)`,
    borderRadius: "10px",
    padding: "16px 20px",
    color: "#ff8095",
    fontSize: "14px",
    marginBottom: "20px",
  },
  resetBtn: {
    background: "transparent",
    border: `1px solid rgba(233,69,96,0.4)`,
    color: MUTED,
    borderRadius: "8px",
    padding: "10px 20px",
    cursor: "pointer",
    fontSize: "13px",
    fontFamily: "inherit",
    marginTop: "24px",
    display: "block",
    margin: "24px auto 0",
  },
};

const GOALS = ["Weight Loss", "Muscle Gain", "Healthy Eating", "Budget Meals"];
const DIETS = ["No Restriction", "Vegetarian", "Vegan", "Keto", "Gluten-Free", "Dairy-Free"];
const BUDGETS = ["Very Low (<$30/week)", "Low ($30–$60/week)", "Medium ($60–$100/week)", "High (No limit)"];

function MultiChip({ options, value, onChange }) {
  const toggle = (opt) => {
    if (value.includes(opt)) onChange(value.filter((v) => v !== opt));
    else onChange([...value, opt]);
  };
  return (
    <div style={styles.chipGroup}>
      {options.map((opt) => (
        <div key={opt} style={styles.chip(value.includes(opt))} onClick={() => toggle(opt)}>
          {opt}
        </div>
      ))}
    </div>
  );
}

function SingleChip({ options, value, onChange }) {
  return (
    <div style={styles.chipGroup}>
      {options.map((opt) => (
        <div key={opt} style={styles.chip(value === opt)} onClick={() => onChange(opt)}>
          {opt}
        </div>
      ))}
    </div>
  );
}

function parseMealPlan(text) {
  const days = [];
  const dayBlocks = text.split(/\*\*Day \d+[^*]*\*\*|\bDay \d+\b[:\-]?/i).filter((b) => b.trim());
  const dayHeaders = [...text.matchAll(/(?:\*\*)?Day (\d+)[^*\n]*(?:\*\*)?/gi)];

  if (dayHeaders.length >= 5) {
    for (let i = 0; i < dayHeaders.length; i++) {
      const start = dayHeaders[i].index + dayHeaders[i][0].length;
      const end = i + 1 < dayHeaders.length ? dayHeaders[i + 1].index : text.length;
      const block = text.slice(start, end);
      const breakfast = block.match(/(?:breakfast|morning)[:\-]?\s*([^\n]+)/i)?.[1]?.trim() || "";
      const lunch = block.match(/(?:lunch|midday)[:\-]?\s*([^\n]+)/i)?.[1]?.trim() || "";
      const dinner = block.match(/(?:dinner|evening|supper)[:\-]?\s*([^\n]+)/i)?.[1]?.trim() || "";
      const snack = block.match(/(?:snack)[:\-]?\s*([^\n]+)/i)?.[1]?.trim() || "";
      days.push({ day: `Day ${i + 1}`, breakfast, lunch, dinner, snack });
    }
    return days;
  }
  return null;
}

export default function MealPlanner() {
  const [goals, setGoals] = useState([]);
  const [diet, setDiet] = useState("No Restriction");
  const [budget, setBudget] = useState("Medium ($60–$100/week)");
  const [allergies, setAllergies] = useState("");
  const [calories, setCalories] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [rawText, setRawText] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (goals.length === 0) { setError("Please select at least one goal."); return; }
    setError("");
    setLoading(true);
    setResult(null);
    setRawText("");

    const prompt = `Create a personalized 7-day meal plan for someone with the following profile:
- Goals: ${goals.join(", ")}
- Diet type: ${diet}
- Weekly budget: ${budget}
- Allergies/restrictions: ${allergies || "None"}
- Daily calorie target: ${calories || "Not specified"}

For each day (Day 1 through Day 7), provide:
- Breakfast
- Lunch
- Dinner
- Snack

Format each day clearly like:
**Day 1 – Monday**
Breakfast: ...
Lunch: ...
Dinner: ...
Snack: ...

Keep meals practical, delicious, and aligned with the goals. Add a short tip at the end.`;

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
      const text = data.content?.map((i) => i.text || "").join("\n") || "";
      setRawText(text);
      const parsed = parseMealPlan(text);
      setResult(parsed);
    } catch (e) {
      setError("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const reset = () => { setResult(null); setRawText(""); setError(""); };

  return (
    <div style={styles.app}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } select option { background: #16213e; }`}</style>
      <div style={styles.header}>
        <div style={styles.logo}>✦ AI Powered ✦</div>
        <h1 style={styles.title}>Meal Planner</h1>
        <p style={styles.subtitle}>Your personal 7-day nutrition plan, crafted by AI</p>
      </div>

      <div style={styles.container}>
        {error && <div style={styles.error}>{error}</div>}

        {!result && !loading && (
          <>
            <div style={styles.card}>
              <div style={styles.sectionTitle}>Your Goals</div>
              <MultiChip options={GOALS} value={goals} onChange={setGoals} />
            </div>

            <div style={styles.card}>
              <div style={styles.sectionTitle}>Diet Preference</div>
              <SingleChip options={DIETS} value={diet} onChange={setDiet} />
            </div>

            <div style={styles.card}>
              <div style={styles.sectionTitle}>Weekly Budget</div>
              <SingleChip options={BUDGETS} value={budget} onChange={setBudget} />
            </div>

            <div style={styles.card}>
              <div style={styles.sectionTitle}>More Details</div>
              <div style={styles.grid2}>
                <div>
                  <label style={styles.label}>Allergies / Avoid</label>
                  <input
                    style={styles.input}
                    placeholder="e.g. nuts, shellfish"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                  />
                </div>
                <div>
                  <label style={styles.label}>Daily Calories (optional)</label>
                  <input
                    style={styles.input}
                    placeholder="e.g. 1800"
                    value={calories}
                    onChange={(e) => setCalories(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button style={styles.btn} onClick={handleGenerate}>
              Generate My Meal Plan →
            </button>
          </>
        )}

        {loading && (
          <div style={styles.loading}>
            <div style={styles.spinner} />
            <p>Crafting your personalized 7-day meal plan...</p>
          </div>
        )}

        {result && result.length > 0 && (
          <>
            <div style={{ ...styles.card, borderColor: "rgba(233,69,96,0.4)" }}>
              <div style={styles.sectionTitle}>✦ Your 7-Day Meal Plan</div>
              {result.map((day, i) => (
                <div key={i} style={styles.dayCard}>
                  <div style={styles.dayTitle}>{day.day}</div>
                  {[["Breakfast", day.breakfast], ["Lunch", day.lunch], ["Dinner", day.dinner], ["Snack", day.snack]].map(
                    ([label, val]) =>
                      val ? (
                        <div key={label} style={styles.mealRow}>
                          <span style={styles.mealLabel}>{label}</span>
                          <span style={styles.mealText}>{val}</span>
                        </div>
                      ) : null
                  )}
                </div>
              ))}
            </div>
            <button style={styles.resetBtn} onClick={reset}>← Generate New Plan</button>
          </>
        )}

        {result === null && rawText && !loading && (
          <>
            <div style={styles.card}>
              <div style={styles.sectionTitle}>✦ Your 7-Day Meal Plan</div>
              <div style={{ fontSize: "14px", lineHeight: "1.8", color: TEXT, whiteSpace: "pre-wrap" }}>{rawText}</div>
            </div>
            <button style={styles.resetBtn} onClick={reset}>← Generate New Plan</button>
          </>
        )}
      </div>
    </div>
  );
}
