"use client";

import { useEffect, useState } from "react";

export default function Veil() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className={`veil${done ? " is-done" : ""}`} aria-hidden="true">
      <span className="veil__word">Deliotte</span>
    </div>
  );
}
