/* Sabtou defense: right-to-left animations. Loaded by lang.js only in Arabic.
 * Every GSAP tween (gsap.to/from/fromTo/set and the same methods on every timeline) is mirrored:
 * horizontal moves, rotations and skews change sign; transform origins and clip insets swap sides.
 * The English deck never loads this file.
 */
(function () {
  const gs = window.gsap;
  if (!gs) return;
  // Animations that must keep their direction: a clock hand turns clockwise in every language,
  // and the Algeria map is geography, so its labels are not mirrored.
  const KEEP = ".rs-hand, .dz-label, .zm"; // .zm: zooms into screenshots, which are never mirrored
  const NEG = ["x", "xPercent", "rotation", "rotationZ", "rotationY", "skewX"];

  const neg = (v) => {
    if (typeof v === "number") return -v;
    if (typeof v === "function") return function () { return neg(v.apply(this, arguments)); };
    if (typeof v === "string") {
      const s = v.trim();
      if (s.startsWith("+=")) return "-=" + s.slice(2);
      if (s.startsWith("-=")) return "+=" + s.slice(2);
      if (/^-?[\d.]+[a-z%]*$/i.test(s)) return s.startsWith("-") ? s.slice(1) : "-" + s;
    }
    return v;
  };
  // "left" ↔ "right", "0%" ↔ "100%", "30%" → "70%" on the horizontal (first) value only.
  const origin = (v) => {
    if (typeof v !== "string") return v;
    const p = v.trim().split(/\s+/), h = p[0];
    if (h === "left") p[0] = "right";
    else if (h === "right") p[0] = "left";
    else if (h === "0") p[0] = "100%";
    else if (/^-?[\d.]+%$/.test(h)) p[0] = 100 - parseFloat(h) + "%";
    return p.join(" ");
  };
  // inset(top right bottom left): swap right and left.
  const clip = (v) => {
    if (typeof v !== "string") return v;
    return v.replace(/inset\(([^)]*)\)/, (m, inner) => {
      const q = inner.trim().split(/\s+/);
      const [t, r, b, l] = q.length === 1 ? [q[0], q[0], q[0], q[0]] : q.length === 2 ? [q[0], q[1], q[0], q[1]] : q.length === 3 ? [q[0], q[1], q[2], q[1]] : q;
      return `inset(${t} ${l} ${b} ${r})`;
    });
  };

  const isKept = (targets) => {
    const list = typeof targets === "string" ? Array.from(document.querySelectorAll(targets))
      : targets && (targets.length !== undefined && !(targets instanceof Element)) ? Array.from(targets) : [targets];
    return list.some((t) => t instanceof Element && t.matches(KEEP));
  };
  const mirror = (targets, vars) => {
    if (!vars || typeof vars !== "object" || isKept(targets)) return vars;
    const v = Object.assign({}, vars);
    NEG.forEach((k) => { if (k in v) v[k] = neg(v[k]); });
    if ("transformOrigin" in v) v.transformOrigin = origin(v.transformOrigin);
    if ("clipPath" in v) v.clipPath = clip(v.clipPath);
    return v;
  };

  ["to", "from", "set"].forEach((m) => {
    const g = gs[m].bind(gs);
    gs[m] = (t, v, ...rest) => g(t, mirror(t, v), ...rest);
  });
  const gft = gs.fromTo.bind(gs);
  gs.fromTo = (t, a, b, ...rest) => gft(t, mirror(t, a), mirror(t, b), ...rest);

  const P = gs.core.Timeline.prototype;
  ["to", "from", "set"].forEach((m) => {
    const f = P[m];
    P[m] = function (t, v, ...rest) { return f.call(this, t, mirror(t, v), ...rest); };
  });
  const tft = P.fromTo;
  P.fromTo = function (t, a, b, ...rest) { return tft.call(this, t, mirror(t, a), mirror(t, b), ...rest); };
})();
