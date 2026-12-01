import { useApp } from "../context/AppContext.jsx";

const fmt = s => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function FocusTimer() {
  const { state, toggleFocus, resetFocus } = useApp();
  if (!state.focus.running && state.focus.seconds === 0) return null;
  return (
    <div className="backdrop">
      <section className="sheet">
        <div className="sheet-head"><h2>Focus</h2></div>
        <div className="timer">{fmt(state.focus.seconds)}</div>
        <button className="btn" onClick={toggleFocus}>{state.focus.running ? "Pause" : "Resume"}</button>
        <button className="btn ghost" onClick={resetFocus}>Reset</button>
      </section>
    </div>
  );
}
