"use strict";
// Runs before the page is parsed, so the first downloads are already in the
// visitor's language and nothing is fetched twice.
const root = document.documentElement;
root.classList.add("js");

function pickLang() {
  try {
    const saved = localStorage.getItem("nook-lang");
    if (saved === "zh" || saved === "en") return saved;
  } catch {}
  const langs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language || ""];
  return langs.some((l) => /^zh\b/i.test(l)) ? "zh" : "en";
}
const firstLang = pickLang();
root.lang = firstLang === "zh" ? "zh-CN" : "en";

// Each language shows the app in that language. The revision skips day-old caches.
const shotSrc = (name) =>
  "/shots/" + name + (root.lang === "en" ? "-en" : "") + ".webp?v=31";
function setShot(el, name = el.dataset.shot) {
  el.dataset.shot = name;
  const attr = el.matches("source") ? "srcset" : "src";
  const src = shotSrc(name);
  if (el.getAttribute(attr) !== src) el.setAttribute(attr, src);
}

document.head.append(
  Object.assign(document.createElement("link"), {
    rel: "preload",
    as: "font",
    type: "font/woff2",
    crossOrigin: "",
    href: firstLang === "zh" ? "/fonts/hand.woff2" : "/fonts/title.woff2",
  }),
);

// The first screenshot starts as soon as it is parsed. The others wait for it:
// app.js gives them their source once it has arrived.
const parsing = new MutationObserver((records) => {
  for (const { addedNodes } of records)
    for (const el of addedNodes) {
      if (!el.dataset?.shot) continue;
      if (el.closest(".stage")) setShot(el);
      else el.removeAttribute(el.matches("source") ? "srcset" : "src");
    }
});
parsing.observe(root, { childList: true, subtree: true });
document.addEventListener("DOMContentLoaded", () => parsing.disconnect());
