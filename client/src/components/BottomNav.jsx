export default function BottomNav({ tab, onChange }) {
  return (
    <div className="nav">
      <nav aria-label="Primary">
        {[
          ["home", "Home"],
          ["arc", "Arc"],
          ["rank", "Rank"],
          ["profile", "Profile"]
        ].map(([id, label]) => (
          <button key={id} aria-current={tab === id ? "page" : undefined} onClick={() => onChange(id)}>
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
