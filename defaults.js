"use strict";
// 実行環境ごとの既定ショートカット。Macは Cmd+Option+↑/↓、Windows/Linuxは Ctrl+Alt+↑/↓。
const SWR_IS_MAC = /Mac|iPhone|iPad/.test(navigator.platform || "") || /Macintosh/.test(navigator.userAgent);

const SWR_DEFAULTS = {
  next: { ctrl: !SWR_IS_MAC, alt: true, shift: false, meta: SWR_IS_MAC, key: "ArrowDown" },
  prev: { ctrl: !SWR_IS_MAC, alt: true, shift: false, meta: SWR_IS_MAC, key: "ArrowUp" }
};

// 「Cmd+Option+↓」のような表示用の文字列を作る
function swrLabel(b) {
  if (!b || !b.key) return "未設定";
  const parts = [];
  if (b.ctrl) parts.push("Ctrl");
  if (b.alt) parts.push(SWR_IS_MAC ? "Option" : "Alt");
  if (b.shift) parts.push("Shift");
  if (b.meta) parts.push(SWR_IS_MAC ? "Cmd" : "Win");
  const names = { ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→" };
  parts.push(names[b.key] || b.key.toUpperCase());
  return parts.join("+");
}
