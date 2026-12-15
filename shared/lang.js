/* Sabtou defense: language loader. Replaces the slides.js and speech.js tags.
 * ?lang=ar loads the Arabic content and, on the deck page, turns it right to left
 * (rtl.css for the layout, rtl-motion.js for the animations).
 * Without ?lang=ar it loads exactly the English files, nothing else.
 * Add data-content-only to the tag to load the content without switching direction (presenter window).
 */
(function () {
  const me = document.currentScript;
  const base = me.src.replace(/[^/]*$/, "");
  const ar = new URLSearchParams(location.search).get("lang") === "ar";
  window.LANG = ar ? "ar" : "en";
  const js = (f) => document.write(`<script src="${base}${f}"><\/script>`);
  if (ar && !me.hasAttribute("data-content-only")) {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    document.write(`<link rel="stylesheet" href="${base}rtl.css">`);
    js("rtl-motion.js");
  }
  js(ar ? "slides.ar.js" : "slides.js");
  js(ar ? "speech.ar.js" : "speech.js");
})();
