"use client";

import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { useMemo, useState } from "react";
import { initialBoard } from "@/lib/initialData";
import { useBoardState } from "@/lib/boardState";
import { Card, Column } from "@/lib/types";
import { Column as ColumnComponent } from "./Column";
import { CardItem } from "./CardItem";

export function Board() {
  const [board, actions] = useBoardState(initialBoard);
  const [activeCard, setActiveCard] = useState<Card | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const columnsById = useMemo(() => {
    const map: Record<string, Column> = {};
    board.columns.forEach((c) => (map[c.id] = c));
    return map;
  }, [board.columns]);

  const handleDragStart = (event: DragStartEvent) => {
    const card = board.cards[event.active.id as string];
    if (card) setActiveCard(card);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null);
    const { active, over } = event;
    if (!over) return;
    if (active.id === over.id) return;

    const sourceColumnId = actions.findColumnIdByCard(active.id as string);
    const targetColumnId = getTargetColumnId(over.id as string, actions, columnsById);
    if (!sourceColumnId || !targetColumnId) return;

    const targetColumn = columnsById[targetColumnId];
    const overCardId = board.cards[over.id as string] ? (over.id as string) : null;

    const targetIndex = overCardId
      ? targetColumn.cardIds.indexOf(overCardId)
      : targetColumn.cardIds.length;
    actions.moveCard(active.id as string, sourceColumnId, targetColumnId, targetIndex);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="board">
        {board.columns.map((column) => (
          <SortableContext key={column.id} items={column.cardIds}>
            <ColumnComponent
              column={column}
              cards={column.cardIds.map((id) => board.cards[id]).filter(Boolean)}
              onRename={actions.renameColumn}
              onAddCard={actions.addCard}
              onDeleteCard={actions.deleteCard}
            />
          </SortableContext>
        ))}
      </div>

      <DragOverlay>{activeCard ? <CardItem card={activeCard} columnId="overlay" onDelete={() => {}} isOverlay /> : null}</DragOverlay>
    </DndContext>
  );
}

const getTargetColumnId = (
  overId: string,
  actions: ReturnType<typeof useBoardState>[1],
  columnsById: Record<string, Column>
) => {
  if (columnsById[overId]) return overId;
  return actions.findColumnIdByCard(overId);
};
