"use strict";
// ショートカットの記録と保存。押されたキーをそのまま binding として chrome.storage.sync に保存する。
(function () {
  let draft = JSON.parse(JSON.stringify(SWR_DEFAULTS));
  let recording = null;

  function render() {
    document.getElementById("next").textContent = swrLabel(draft.next);
    document.getElementById("prev").textContent = swrLabel(draft.prev);
  }

  function status(text) {
    const el = document.getElementById("status");
    el.textContent = text;
    setTimeout(function () { el.textContent = ""; }, 2000);
  }

  function startRecording(which) {
    recording = which;
    const el = document.getElementById(which);
    el.classList.add("recording");
    el.textContent = "キーを押してください";
  }

  function stopRecording() {
    if (!recording) return;
    document.getElementById(recording).classList.remove("recording");
    recording = null;
    render();
  }

  ["next", "prev"].forEach(function (which) {
    document.getElementById(which).addEventListener("click", function () {
      stopRecording();
      startRecording(which);
    });
  });

  window.addEventListener("keydown", function (e) {
    if (!recording) return;
    e.preventDefault();
    // 修飾キー単体は無視する（組み合わせの一部として押されている途中のため）
    if (["Control", "Alt", "Shift", "Meta"].indexOf(e.key) !== -1) return;
    if (e.key === "Escape") { stopRecording(); return; }
    if (!e.ctrlKey && !e.altKey && !e.metaKey) {
      status("修飾キーを1つ以上含めてください");
      return;
    }
    draft[recording] = { ctrl: e.ctrlKey, alt: e.altKey, shift: e.shiftKey, meta: e.metaKey, key: e.key };
    stopRecording();
  }, true);

  document.getElementById("save").addEventListener("click", function () {
    if (swrLabel(draft.next) === swrLabel(draft.prev)) {
      status("2つに同じ組み合わせは割り当てられません");
      return;
    }
    chrome.storage.sync.set({ binding: draft }, function () { status("保存しました"); });
  });

  document.getElementById("reset").addEventListener("click", function () {
    draft = JSON.parse(JSON.stringify(SWR_DEFAULTS));
    render();
    chrome.storage.sync.set({ binding: draft }, function () { status("既定に戻しました"); });
  });

  chrome.storage.sync.get("binding", function (r) {
    if (r && r.binding && r.binding.next && r.binding.prev) draft = r.binding;
    render();
  });
})();
