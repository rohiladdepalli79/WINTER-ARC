import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AppContext = createContext(null);
const STORAGE_KEY = "winter-arc-state-v1";

const initialState = {
  tab: "home",
  day: 1,
  totalDays: 84,
  week: 1,
  tasks: [
    { id: "workout", name: "Workout", detail: "Camera verified", done: false },
    { id: "water", name: "Water", detail: "2 litres", done: false },
    { id: "focus", name: "Focus", detail: "30 minutes", done: false },
    { id: "sleep", name: "Sleep", detail: "7+ hours", done: false },
    { id: "read", name: "Read", detail: "20 minutes", done: false },
    { id: "steps", name: "Steps", detail: "8,000 steps", done: false }
  ],
  focus: { seconds: 0, running: false },
  goals: [
    { id: "body", name: "Build consistency", value: 42, target: 100 },
    { id: "mind", name: "Deep work", value: 31, target: 100 }
  ],
  rank: [
    { name: "Rohil", score: 18, me: true },
    { name: "Friend 1", score: 16 },
    { name: "Friend 2", score: 13 },
    { name: "Friend 3", score: 11 }
  ]
};

function load() {
  try {
    return { ...initialState, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return initialState;
  }
}

export function AppProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  useEffect(() => {
    if (!state.focus.running) return;
    const id = setInterval(() => {
      setState(s => ({ ...s, focus: { ...s.focus, seconds: s.focus.seconds + 1 } }));
    }, 1000);
    return () => clearInterval(id);
  }, [state.focus.running]);

  const api = useMemo(() => ({
    state,
    setTab: tab => setState(s => ({ ...s, tab })),
    toggleTask: id => setState(s => ({
      ...s,
      tasks: s.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)
    })),
    toggleFocus: () => setState(s => ({
      ...s,
      focus: { ...s.focus, running: !s.focus.running }
    })),
    resetFocus: () => setState(s => ({ ...s, focus: { seconds: 0, running: false } })),
    setState
  }), [state]);

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export const useApp = () => useContext(AppContext);
