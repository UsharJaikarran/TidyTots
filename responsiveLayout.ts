// Scale layout dimensions, not the drag coordinate system.
export function getResponsiveScale(
  width: number,
  height: number,
  screen: "menu" | "game"
): number {
  const baseHeight = screen === "game" ? 720 : 760;
  const maxScale = screen === "game" ? 1.4 : 1.45;
  // Small windows get smaller artwork; the menu can also scroll.
  return Math.max(0.45, Math.min(width / 390, height / baseHeight, maxScale));
}
