import { useApp } from "../context/AppContext.jsx";

export default function Rank() {
  const { state } = useApp();
  return (
    <>
      <p className="kick">Leaderboard</p>
      <h1 className="page">Rank</h1>
      <div className="seg"><button aria-pressed="true">Week</button><button aria-pressed="false">Arc</button></div>
      {state.rank.map((person, i) => (
        <div className={`rank ${person.me ? "me" : ""}`} key={person.name}>
          <span className="n">{i + 1}</span><span className="who">{person.name}</span><span className="v">{person.score}</span>
        </div>
      ))}
    </>
  );
}
