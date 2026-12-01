import { useApp } from "../context/AppContext.jsx";

export default function Arc() {
  const { state } = useApp();
  const completedDays = Math.min(state.day - 1, state.totalDays);
  return (
    <>
      <p className="kick">Progress</p>
      <h1 className="page">The Arc</h1>
      <p className="lead">A twelve-week record of showing up.</p>
      <div className="arc">{Array.from({ length: state.totalDays }, (_, i) => <i key={i} className={i === state.day - 1 ? "today" : i < completedDays ? "past" : ""} />)}</div>
      <div className="rowline"><span>Days completed</span><b>{completedDays} / {state.totalDays}</b></div>
      <hr className="rule" />
      <ul className="facts">
        <li><div className="fact"><span className="k">Current week</span><span className="v">{state.week}</span></div></li>
        <li><div className="fact"><span className="k">Remaining</span><span className="v">{state.totalDays - state.day + 1} days</span></div></li>
      </ul>
    </>
  );
}
