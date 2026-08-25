"use strict";
// Slack は navigator.userAgent に CrOS が含まれるときだけブラウザ版でワークスペースレールを表示する。
// 実UAの末尾に " CrOS" を追記するだけで、他には何もしない。
Object.defineProperty(Navigator.prototype, "userAgent", {
  value: window.navigator.userAgent + " CrOS",
  configurable: false,
  enumerable: true,
  writable: false
});
