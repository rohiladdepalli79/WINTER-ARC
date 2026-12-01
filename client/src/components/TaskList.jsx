import { useApp } from "../context/AppContext.jsx";

export default function TaskList() {
  const { state, toggleTask } = useApp();
  return (
    <ul className="tasks">
      {state.tasks.map(task => (
        <li key={task.id}>
          <button className={`task ${task.done ? "done" : ""}`} onClick={() => toggleTask(task.id)}>
            <span className={`tm ${task.done ? "on" : ""}`}>{task.done ? "✓" : ""}</span>
            <span className="tb"><span className="tn">{task.name}</span><span className="td">{task.detail}</span></span>
            <span className={`ta ${task.done ? "" : "next"}`}>{task.done ? "Done" : "Next"}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
