export default function ProgressBar({ value, total, label }) {
  return (
    <div className="prog">
      <span className="n">{value}</span>
      <span className="s">/ {total}</span>
      {label && <span className="c">{label}</span>}
    </div>
  );
}
