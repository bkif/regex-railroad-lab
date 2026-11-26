import { renderRailroadSvg } from "./core/regexDiagram";

export function mountApp(root: HTMLElement): void {
  root.innerHTML = `
    <div style="padding:24px;max-width:720px;margin:0 auto;">
      <h1 style="margin:0 0 12px;font-size:20px;">Regex Railroad Lab</h1>
      <input id="rx" value="^[a-z]+$" style="width:100%;padding:8px;background:#0f172a;color:#fff;border:1px solid #334155;border-radius:6px;font-family:monospace;">
      <div id="diagram" style="margin-top:16px;overflow-x:auto;"></div>
    </div>
  `;

  const rxIn = root.querySelector<HTMLInputElement>("#rx")!;
  const diagram = root.querySelector<HTMLElement>("#diagram")!;
  const update = () => { diagram.innerHTML = renderRailroadSvg(rxIn.value); };
  rxIn.addEventListener("input", update);
  update();
}
