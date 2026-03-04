"use client";

import { Board } from "./components/Board";

export default function Home() {
  return (
    <main className="app-shell">
      <header>
        <h1>Flowboard</h1>
        <p className="subhead">Single-board Kanban with fast drag and drop.</p>
      </header>
      <Board />
    </main>
  );
}
