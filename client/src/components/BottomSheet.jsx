import { useState } from "react";

export default function BottomSheet() {
  const [open, setOpen] = useState(false);
  if (!open) return null;
  return (
    <div className="backdrop" onClick={e => e.target === e.currentTarget && setOpen(false)}>
      <section className="sheet">
        <div className="sheet-head"><h2>Settings</h2><button className="x" onClick={() => setOpen(false)}>×</button></div>
        <p className="note">Settings and evidence flows are isolated here instead of being mixed into page rendering.</p>
        <button className="btn ghost" onClick={() => setOpen(false)}>Close</button>
      </section>
    </div>
  );
}
