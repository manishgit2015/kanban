import { BoardState } from "./types";

export const initialBoard: BoardState = {
  columns: [
    { id: "col-1", title: "Backlog", cardIds: ["card-1", "card-2"] },
    { id: "col-2", title: "Ready", cardIds: ["card-3"] },
    { id: "col-3", title: "In Progress", cardIds: ["card-4", "card-5"] },
    { id: "col-4", title: "Review", cardIds: ["card-6"] },
    { id: "col-5", title: "Done", cardIds: ["card-7", "card-8"] },
  ],
  cards: {
    "card-1": { id: "card-1", title: "Define MVP scope", details: "Finalize the minimal features for launch." },
    "card-2": { id: "card-2", title: "Brand palette", details: "Lock the accent yellow, blue, and purple usage." },
    "card-3": { id: "card-3", title: "Wire Kanban UI", details: "Sketch the five columns and drag affordances." },
    "card-4": { id: "card-4", title: "Implement DnD", details: "Hook up @dnd-kit for cards between columns." },
    "card-5": { id: "card-5", title: "Column rename", details: "Allow inline editing for column titles." },
    "card-6": { id: "card-6", title: "Responsive polish", details: "Tweak grid for mobile and tablet widths." },
    "card-7": { id: "card-7", title: "Accessibility pass", details: "Contrast, focus rings, and keyboard tab order." },
    "card-8": { id: "card-8", title: "Demo prep", details: "Seed dummy data and record a walkthrough." },
  },
};
