"use client";

import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import clsx from "clsx";
import { Card } from "@/lib/types";

interface Props {
  card: Card;
  columnId: string;
  onDelete: (cardId: string) => void;
  isOverlay?: boolean;
}

export function CardItem({ card, columnId, onDelete, isOverlay }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
    data: { type: "card", columnId },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging && !isOverlay ? 0.5 : 1,
    cursor: "grab",
  } as const;

  const body = (
    <div
      className={clsx("card-shadow fade-border", "card-item", { dragging: isDragging })}
      style={style}
      ref={isOverlay ? undefined : setNodeRef}
      {...attributes}
      {...listeners}
    >
      <div className="card-header">
        <span className="badge">Task</span>
        <button className="icon-btn" onClick={() => onDelete(card.id)} aria-label="Delete card">
          ×
        </button>
      </div>
      <div className="card-title">{card.title}</div>
      <div className="card-details">{card.details}</div>
    </div>
  );

  if (isOverlay) return body;
  return body;
}
