"use client";

import { useDroppable } from "@dnd-kit/core";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { Card, Column as ColumnType } from "@/lib/types";
import { CardItem } from "./CardItem";

interface Props {
  column: ColumnType;
  cards: Card[];
  onRename: (columnId: string, title: string) => void;
  onAddCard: (columnId: string, payload: { title: string; details: string }) => void;
  onDeleteCard: (cardId: string) => void;
}

export function Column({ column, cards, onRename, onAddCard, onDeleteCard }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id, data: { type: "column" } });
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [title, setTitle] = useState(column.title);
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDetails, setNewDetails] = useState("");

  useEffect(() => setTitle(column.title), [column.title]);

  const submitTitle = () => {
    const next = title.trim() || "Untitled";
    onRename(column.id, next);
    setTitle(next);
    setIsEditingTitle(false);
  };

  const submitCard = () => {
    if (!newTitle.trim()) return;
    onAddCard(column.id, { title: newTitle, details: newDetails });
    setNewTitle("");
    setNewDetails("");
    setShowForm(false);
  };

  return (
    <div
      className={clsx("column", "card-shadow", "fade-border", { hovered: isOver })}
      ref={setNodeRef}
    >
      <div className="column-header">
        {isEditingTitle ? (
          <input
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={submitTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") submitTitle();
              if (e.key === "Escape") setIsEditingTitle(false);
            }}
            autoFocus
          />
        ) : (
          <button className="column-title" onClick={() => setIsEditingTitle(true)}>
            {column.title}
          </button>
        )}
        <button className="icon-btn" onClick={() => setShowForm((v) => !v)} aria-label="Add card">
          +
        </button>
      </div>

      {showForm && (
        <div className="card-form fade-border">
          <input
            className="input"
            placeholder="Card title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <textarea
            className="textarea"
            placeholder="Details"
            value={newDetails}
            onChange={(e) => setNewDetails(e.target.value)}
          />
          <div className="form-actions">
            <button className="btn btn-primary" onClick={submitCard}>
              Add card
            </button>
            <button className="btn btn-ghost" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="cards">
        {cards.map((card) => (
          <CardItem key={card.id} card={card} columnId={column.id} onDelete={onDeleteCard} />
        ))}
        {cards.length === 0 && <div className="empty">Drop cards here</div>}
      </div>
    </div>
  );
}
