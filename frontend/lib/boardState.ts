import { useMemo, useState } from "react";
import { BoardState, Card } from "./types";

export type BoardActions = {
  renameColumn: (columnId: string, title: string) => void;
  addCard: (columnId: string, payload: Pick<Card, "title" | "details">) => void;
  deleteCard: (cardId: string) => void;
  moveCard: (cardId: string, sourceColumnId: string, targetColumnId: string, targetIndex: number) => void;
  findColumnIdByCard: (cardId: string) => string | undefined;
};

export const useBoardState = (initial: BoardState): [BoardState, BoardActions] => {
  const [board, setBoard] = useState<BoardState>(initial);

  const cardToColumn = useMemo(() => buildCardToColumnMap(board), [board]);

  const renameColumn = (columnId: string, title: string) => {
    setBoard((prev) => ({
      ...prev,
      columns: prev.columns.map((col) => (col.id === columnId ? { ...col, title } : col)),
    }));
  };

  const addCard = (columnId: string, payload: Pick<Card, "title" | "details">) => {
    const id = crypto.randomUUID();
    const newCard: Card = { id, title: payload.title.trim(), details: payload.details.trim() };
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, cardIds: [id, ...col.cardIds] } : col
      ),
      cards: { ...prev.cards, [id]: newCard },
    }));
  };

  const deleteCard = (cardId: string) => {
    const columnId = cardToColumn[cardId];
    if (!columnId) return;
    setBoard((prev) => ({
      columns: prev.columns.map((col) =>
        col.id === columnId ? { ...col, cardIds: col.cardIds.filter((id) => id !== cardId) } : col
      ),
      cards: Object.fromEntries(Object.entries(prev.cards).filter(([id]) => id !== cardId)),
    }));
  };

  const moveCard = (cardId: string, sourceColumnId: string, targetColumnId: string, targetIndex: number) => {
    setBoard((prev) => {
      if (!prev.cards[cardId]) return prev;
      const source = prev.columns.find((c) => c.id === sourceColumnId);
      const target = prev.columns.find((c) => c.id === targetColumnId);
      if (!source || !target) return prev;

      const withoutCard = source.cardIds.filter((id) => id !== cardId);
      const insertionTarget = sourceColumnId === targetColumnId ? withoutCard : [...target.cardIds];
      const clampedIndex = Math.max(0, Math.min(targetIndex, insertionTarget.length));
      const nextCardIds = [
        ...insertionTarget.slice(0, clampedIndex),
        cardId,
        ...insertionTarget.slice(clampedIndex),
      ];

      return {
        ...prev,
        columns: prev.columns.map((col) => {
          if (col.id === sourceColumnId) return { ...col, cardIds: withoutCard };
          if (col.id === targetColumnId) return { ...col, cardIds: nextCardIds };
          return col;
        }),
      };
    });
  };

  const findColumnIdByCard = (cardId: string) => cardToColumn[cardId];

  return [board, { renameColumn, addCard, deleteCard, moveCard, findColumnIdByCard }];
};

const buildCardToColumnMap = (state: BoardState) => {
  const map: Record<string, string> = {};
  state.columns.forEach((col) => {
    col.cardIds.forEach((cardId) => {
      map[cardId] = col.id;
    });
  });
  return map;
};
