"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [pilots, setPilots] = useState([]);

  useEffect(() => {
    fetch("[localhost](http://localhost:3001/pilots)")
      .then((res) => res.json())
      .then((data) => setPilots(data));
  }, []);

  return (
    <main style={{ padding: 20 }}>
      <h1>RaceFinder</h1>
      <h2>Piloti</h2>
      <ul>
        {pilots.map((p: any) => (
          <li key={p.id}>
            {p.name} - {p.category} - {p.country}
          </li>
        ))}
      </ul>
    </main>
  );
}
