"use strict";
// 設定されたショートカットでワークスペースを上下に切り替える（レールの並び順・端でループ）。
// レールのボタンは [data-qa="team_sidebar_item"]。DOM順が画面の並び順と一致する。
// 現在地は data-team-active="true" が付いたボタン。
(function () {
  let binding = SWR_DEFAULTS;

  chrome.storage.sync.get("binding", function (r) {
    if (r && r.binding && r.binding.next && r.binding.prev) binding = r.binding;
  });
  chrome.storage.onChanged.addListener(function (changes, area) {
    // 設定画面で変更したら、タブを再読み込みせずに反映する
    if (area === "sync" && changes.binding && changes.binding.newValue) {
      binding = changes.binding.newValue;
    }
  });

  function hits(e, b) {
    return (
      !!b &&
      e.key === b.key &&
      e.ctrlKey === !!b.ctrl &&
      e.altKey === !!b.alt &&
      e.shiftKey === !!b.shift &&
      e.metaKey === !!b.meta
    );
  }

  function railButtons() {
    return [].slice.call(document.querySelectorAll("[data-qa=\"team_sidebar_item\"]"));
  }

  function switchBy(delta) {
    const items = railButtons();
    if (items.length < 2) return;
    const i = items.findIndex(function (el) {
      return el.getAttribute("data-team-active") === "true" || el.getAttribute("aria-selected") === "true";
    });
    if (i === -1) return;
    items[(i + delta + items.length) % items.length].click();
  }

  window.addEventListener(
    "keydown",
    function (e) {
      let delta = 0;
      if (hits(e, binding.next)) delta = 1;
      else if (hits(e, binding.prev)) delta = -1;
      else return;
      // preventDefault でブラウザ既定の動作より先に奪う
      e.preventDefault();
      e.stopImmediatePropagation();
      switchBy(delta);
    },
    true
  );
})();
