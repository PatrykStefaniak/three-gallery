import "./animation-grid.css";

const GRID_SIZE = new Array(12).fill(null);

export function AnimationGrid() {
  return GRID_SIZE.map((_, i) =>
    GRID_SIZE.map((_, j) => (
      <div
        key={`${i}-${j}`}
        style={{ "--x": j, "--y": i } as React.CSSProperties}
      />
    )),
  );
}
