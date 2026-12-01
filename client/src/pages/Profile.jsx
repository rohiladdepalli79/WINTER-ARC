import { useApp } from "../context/AppContext.jsx";

export default function Profile() {
  const { state, setState } = useApp();
  return (
    <>
      <p className="kick">You</p>
      <h1 className="page">Profile</h1>
      <section className="block">
        <p className="kick">Goals</p>
        {state.goals.map(g => (
          <div className="goal" key={g.id}>
            <div className="top"><b>{g.name}</b><span>{g.value}%</span></div>
            <div className="bar"><i style={{ width: `${g.value}%` }} /></div>
          </div>
        ))}
      </section>
      <section className="block">
        <p className="kick">Focus</p>
        <button className="cta ghost" onClick={() => setState(s => ({ ...s, focus: { ...s.focus, running: true } }))}>Start focus timer</button>
      </section>
    </>
  );
}
