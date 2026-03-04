import { render, act } from "@testing-library/react";
import { initialBoard } from "@/lib/initialData";
import { useBoardState, BoardActions } from "@/lib/boardState";
import { BoardState } from "@/lib/types";

let latestState: BoardState;
let latestActions: BoardActions;

function Harness() {
  const [board, actions] = useBoardState(initialBoard);
  latestState = board;
  latestActions = actions;
  return null;
}

describe("useBoardState", () => {
  beforeEach(() => {
    render(<Harness />);
  });

  it("renames a column", () => {
    const firstId = latestState.columns[0].id;
    act(() => latestActions.renameColumn(firstId, "Renamed"));
    expect(latestState.columns[0].title).toBe("Renamed");
  });

  it("adds and deletes a card", () => {
    const colId = latestState.columns[0].id;
    const before = latestState.columns[0].cardIds.length;

    act(() => latestActions.addCard(colId, { title: "New", details: "Details" }));
    expect(latestState.columns[0].cardIds.length).toBe(before + 1);

    const newCardId = latestState.columns[0].cardIds[0];
    act(() => latestActions.deleteCard(newCardId));
    expect(latestState.columns[0].cardIds).not.toContain(newCardId);
  });

  it("moves a card between columns", () => {
    const sourceId = latestState.columns[0].id;
    const targetId = latestState.columns[1].id;
    const movingCard = latestState.columns[0].cardIds[0];

    act(() => latestActions.moveCard(movingCard, sourceId, targetId, 0));

    expect(latestState.columns[0].cardIds).not.toContain(movingCard);
    expect(latestState.columns[1].cardIds[0]).toBe(movingCard);
  });
});
