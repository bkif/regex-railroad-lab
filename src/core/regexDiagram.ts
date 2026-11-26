export function renderRailroadSvg(pattern: string): string {
  const tokens = pattern.split("").filter((c) => c.trim().length > 0);
  const width = Math.max(240, tokens.length * 46 + 40);
  const boxes = tokens
    .map((tok, i) => {
      const x = 20 + i * 46;
      return `<rect x="${x}" y="30" width="36" height="30" rx="6" fill="#1e293b" stroke="#38bdf8"/><text x="${x + 18}" y="50" text-anchor="middle" fill="#f8fafc" font-size="13" font-family="monospace">${tok}</text>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="90" viewBox="0 0 ${width} 90"><line x1="10" y1="45" x2="${width - 10}" y2="45" stroke="#475569" stroke-width="2"/>${boxes}</svg>`;
}
