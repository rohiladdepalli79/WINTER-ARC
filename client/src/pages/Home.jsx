import { useApp } from "../context/AppContext.jsx";
import ProgressBar from "../components/ProgressBar.jsx";
import TaskList from "../components/TaskList.jsx";

export default function Home() {
  const { state, setState } = useApp();
  const done = state.tasks.filter(t => t.done).length;
  const next = state.tasks.find(t => !t.done);

  return (
    <>
      <header className="mast"><span className="kick">Winter Arc</span></header>
      <div className="dayrow"><span className="lbl">Day</span><span className="num">{state.day}</span><span className="of">/ {state.totalDays}</span></div>

      <section className="duo">
        <div>
          <div className="topline"><span className="wk">Today</span></div>
          <ProgressBar value={done} total={state.tasks.length} label="complete" />
        </div>
        <div className="col">
          <div className="topline"><span className="wk">Week</span><span className="wk">{state.week}</span></div>
          <div className="prog6">{Array.from({ length: 6 }, (_, i) => <i key={i} className={i < Math.min(6, Math.round(done / state.tasks.length * 6)) ? "on" : ""} />)}</div>
        </div>
      </section>

      {done === state.tasks.length
        ? <p className="allset">Everything done for today.</p>
        : <button className="cta" onClick={() => next && setState(s => ({ ...s, tasks: s.tasks.map(t => t.id === next.id ? { ...t, done: true } : t) }))}>
            <span>Complete next · {next?.name}</span><span>→</span>
          </button>
      }

      <TaskList />
    </>
  );
}
