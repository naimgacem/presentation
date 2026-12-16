/* Sabtou defense: slide content in Arabic (loaded by lang.js with ?lang=ar).
 * Same slides, ids, classes, element order and step counts as slides.js, so the motion files work unchanged.
 * Right to left: positioned diagrams are mirrored here (mx() for SVG paths, 1712 − x − w for boxes,
 * 100 − p for percentages). The Algeria map is geography and is never mirrored.
 * People's names stay as officially written in Latin script.
 */
(function () {
  const I = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${window.ICONS[n] || ""}</svg>`;
  const A = (f) => `../shared/assets/${f}`;
  const shot = (f, cls = "", style = "") => `<div class="shot ${cls}" style="${style}"><img src="${A("shot-" + f + ".png")}" alt=""></div>`;
  const M = window.DZ_MAP;
  const W = 1712;
  // Mirror an SVG path (absolute commands only) horizontally inside a box of width w.
  const mx = (d, w = W) => d.replace(/([MLHVCSQTA-Z])([^A-Z]*)/g, (m, c, args) => {
    const n = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
    if (c === "H") return `H ${n.map((x) => w - x).join(" ")} `;
    if (c === "V" || c === "Z") return m;
    return `${c} ${n.map((v, i) => (i % 2 === 0 ? w - v : v)).join(" ")} `;
  }).trim();

  const logo = (cls = "") => `<svg class="logo-svg ${cls}" viewBox="0 0 120 120">
    <rect class="lg-box" x="4" y="4" width="112" height="112" rx="30" />
    <path class="lg-s" d="M80 36 C 72 28, 46 26, 41 40 C 36 54, 56 57, 64 60 C 74 63, 84 70, 78 82 C 72 94, 46 94, 38 84" />
    <circle class="lg-dot" cx="88" cy="30" r="8" /></svg>`;

  // Algeria, not mirrored.
  const map = (pins, cls = "") => {
    const [x0, y0, x1, y1] = M.box;
    return `<svg class="dz-map ${cls}" viewBox="${x0 - 20} ${y0 - 20} ${x1 - x0 + 40} ${y1 - y0 + 40}">
      <path class="dz-land" d="${M.d}" />
      ${Object.entries(M.cities).map(([n, [x, y]]) => `<circle class="dz-town" data-city="${n}" cx="${x}" cy="${y}" r="5" />`).join("")}
      ${pins.map(([n, label, side]) => { const [x, y] = M.cities[n]; return `<g class="dz-pin" data-city="${n}" transform="translate(${x} ${y})">
        <circle class="dz-ripple" r="22" /><circle class="dz-dot" r="16" />
        <text class="dz-label" x="${side === "l" ? -28 : 28}" y="13" text-anchor="${side === "l" ? "end" : "start"}">${label}</text></g>`; }).join("")}
    </svg>`;
  };

  const S = [];

  // ── 1 · Cover ──────────────────────────────────────────────────────────────
  S.push({
    id: "cover", dark: true, nofoot: true, cls: "notitle", steps: 0,
    html: `
    <div class="cv-uni"><img src="${A("logo-uamob.png")}" alt=""><div><b>جامعة أكلي محند أولحاج – البويرة</b><span>كلية العلوم الدقيقة · قسم الإعلام الآلي</span></div></div>
    <div class="cv-left">
      <div class="cv-meta"><i></i><i></i>مناقشة مذكرة ماستر · تخصص الذكاء الاصطناعي · 2025/2026</div>
      <h1 class="cv-title"><span>Sabtou:</span> <span>منصة ذكية</span><br><span>للمفقودات</span> <span>والموجودات</span></h1>
      <div class="cv-sub">مشروع تخرج مقاولاتي · القرار الوزاري رقم 1275</div>
      <div class="cv-people">
        <div><span class="label">من إعداد</span><b>GACEM Abdelmounaim</b><b>AITRAHMANE Hocine</b></div>
        <div><span class="label">تحت إشراف</span><b>DJOUABRI Abderazzak</b><span class="label" style="margin-top:22px">رئيس اللجنة</span><b>GHARBI AHCENE Houcine</b></div>
      </div>
    </div>
    <div class="cv-right">
      <div class="cv-halo"></div>
      ${logo("cv-logo")}
      <div class="cv-word">sabtou</div>
      <div class="cv-tag"><span>استرجِع ما أضعتَه.</span><span class="accent">وأعِد ما وجدتَه.</span></div>
      <div class="cv-langs">منصة ذكية للمفقودات في الجزائر · العربية · Français · English</div>
    </div>`,
  });

  // ── 2 · Outline ────────────────────────────────────────────────────────────
  const parts = [
    ["lightbulb", "المشكلة والحل", "لماذا تبقى الأشياء المفقودة ضائعة، وماذا تفعل Sabtou"],
    ["workflow", "تصميم النظام", "طريقة العمل، البنية، الجديد، والمكافأة"],
    ["monitor-smartphone", "النموذج الأولي والنتائج", "ما بنيناه، وما قِسناه"],
    ["trending-up", "السوق وتحليل SWOT", "السوق، المنافسة، الاستراتيجية، SWOT"],
    ["coins", "النموذج الاقتصادي", "الفريق، الإيرادات، التكاليف، التمويل، نقطة التعادل، المخطط"],
    ["rocket", "خارطة الطريق", "من الفنادق الأولى إلى خدمة وطنية"],
  ];
  S.push({
    id: "outline", eyebrow: "المحاور", title: "عرضنا في ستة محاور", steps: 0,
    html: `<div class="ol-wrap"><div class="ol"><div class="ol-rail"><i></i></div>${parts.map(([ic, t, d], i) => `
      <div class="ol-step"><span class="badge ol-num">0${i + 1}</span>
      <div class="ol-txt">${I(ic, "ol-ic")}<h3>${t}</h3><p>${d}</p></div></div>`).join("")}</div></div>`,
  });

  // ── 3 · The problem ────────────────────────────────────────────────────────
  S.push({
    id: "problem", part: 1, dark: true, eyebrow: "01 — المشكلة", title: "بلاغات الضياع وبلاغات العثور لا تلتقي أبدًا", steps: 4,
    html: `
    <div class="pb-wrap">
      <div class="pb-left">
        <p class="lead pb-lead">كل يوم، يُضيّع الناس في الجزائر محافظ وهواتف ومفاتيح ووثائق، ويعثر عليها آخرون.</p>
        <p class="lead pb-lead2">صاحب الغرض يبحث في مكان، والذي وجده ينشر في مكان آخر. <b class="accent">لا أحد يقارن بين البلاغين</b>، فيبقى الغرض ضائعًا، حتى في المدينة نفسها.</p>
      </div>
      <div class="pb-story card">
        <div class="label accent">يوم في البويرة · مثال توضيحي</div>
        <div class="pb-line"><i></i></div>
        <div class="pb-m" data-k="1"><div class="pb-time num">09:00</div><div class="pb-dot lost">${I("wallet")}</div><div class="pb-txt"><b>أمينة تُضيّع محفظتها</b> في وسط المدينة، وفيها بطاقة تعريفها وبطاقتها البنكية.</div></div>
        <div class="pb-m" data-k="2"><div class="pb-time num">09:40</div><div class="pb-dot found">${I("camera")}</div><div class="pb-txt"><b>كريم يعثر عليها</b> وينشر صورتها في مجموعة على فيسبوك.</div>
          <div class="pb-feed"><div class="pb-post p3"></div><div class="pb-post p2"></div><div class="pb-post p1">${I("image")}<span>عُثر على محفظة سوداء قرب السوق</span></div></div></div>
        <div class="pb-m" data-k="3"><div class="pb-time num">18:00</div><div class="pb-dot muted">${I("hourglass")}</div><div class="pb-txt"><b>غاب المنشور في الأسفل.</b> وأمينة ما زالت تسأل في مكتب المفقودات.</div></div>
      </div>
    </div>
    <div class="pb-channels">
      <div class="label">لماذا تفشل الوسائل الحالية</div>
      <div class="grid3">
        ${[["landmark", "مكاتب المفقودات", "لكل مكتب سجلّه الخاص، ويُزار شخصيًا"], ["messages-square", "مجموعات التواصل الاجتماعي", "تختفي المنشورات في ساعات"], ["users", "الكلام المتناقل", "نادرًا ما يتجاوز حدود الحي"]].map(([ic, t, d]) => `
        <div class="pb-ch"><span class="chip-ic">${I(ic)}</span><div><b>${t}</b><span>${d}</span></div><span class="pb-x">${I("x")}</span></div>`).join("")}
      </div>
    </div>`,
  });

  // ── 4 · The solution ───────────────────────────────────────────────────────
  S.push({
    id: "solution", part: 1, eyebrow: "02 — الحل", title: "Sabtou تقارن البلاغات بدلًا منك، تلقائيًا", steps: 2,
    html: `
    <p class="lead so-lead">Sabtou موقع إلكتروني يُبلّغ فيه أي شخص عن غرض ضائع أو موجود في دقيقتين، من هاتفه. يقرأ ذكاؤه الاصطناعي كل بلاغ، كلماته وصوره، بالعربية أو الفرنسية أو الإنجليزية، ويقارنه بكل بلاغات الطرف الآخر.</p>
    <div class="so-stage">
      <div class="card so-rep so-lost"><span class="pill lost-pill">${I("search")} ضائع</span><h3>محفظة جلدية سوداء</h3><p>أمينة · البويرة، وسط المدينة · 09:00</p><div class="so-photo">${I("wallet")}</div></div>
      <div class="so-mid">
        <svg class="so-ring" viewBox="0 0 200 200"><circle class="so-ring-bg" cx="100" cy="100" r="86"/><circle class="so-ring-fg" cx="100" cy="100" r="86"/></svg>
        <div class="so-match">${I("sparkles")}<b>تطابق مرجَّح</b><span>نفس الغرض، نفس المدينة، نفس اليوم، وصورة متشابهة</span></div>
      </div>
      <div class="card so-rep so-found"><span class="pill found-pill">${I("hand-coins")} موجود</span><h3>محفظة داكنة فيها بطاقات</h3><p>كريم · البويرة، قرب السوق · 09:40</p><div class="so-photo">${I("camera")}</div></div>
    </div>
    <div class="so-alert band">${I("bell-ring")}<span><b>يُنبَّه الطرفان</b> مع ذكر الأسباب، وتبقى بيانات الاتصال سرية حتى يوافق من عثر على الغرض على المطالبة.</span></div>
    <div class="so-promises grid3">
      <div class="so-p">${I("lock-open")}<b>مجاني</b><span>للتبليغ والبحث والمطالبة</span></div>
      <div class="so-p">${I("smartphone")}<b>أي هاتف</b><span>دون أي تثبيت</span></div>
      <div class="so-p">${I("shield-check")}<b>خاص</b><span>حتى قبول المطالبة</span></div>
    </div>`,
  });

  // ── 5 · How it works ───────────────────────────────────────────────────────
  const how = [
    ["file-text", "التبليغ", "يصف صاحب الغرض الشيء والمكان والتاريخ، ويضيف صورًا.", "report-form"],
    ["scan-search", "المطابقة", "يقارنه الذكاء الاصطناعي بكل بلاغات العثور ويقترح أفضلها، مع نسبة الثقة والأسباب.", "item-matches"],
    ["key-round", "المطالبة", "يطالب صاحب الغرض به بالإجابة عن سؤال يضعه من عثر عليه.", "claim"],
    ["handshake", "التسليم", "يتحقق من عثر على الغرض من الإجابة ويوافق، وعندها فقط تُتبادل بيانات الاتصال للتسليم في مكان عام.", "reward-claims"],
  ];
  S.push({
    id: "how", part: 2, eyebrow: "03 — طريقة العمل", title: "من البلاغ إلى إعادة الغرض، في أربع خطوات", steps: 4,
    html: `
    <div class="hw-wrap">
      <div class="hw-steps">
        <div class="hw-rail"><i></i></div>
        ${how.map(([ic, t, d], i) => `<div class="hw-step" data-k="${i + 1}"><span class="badge">${i + 1}</span><div><h3>${I(ic)} ${t}</h3><p>${d}</p></div></div>`).join("")}
        <div class="tiny hw-note">وتسير العملية بالطريقة نفسها حين يُبلّغ من عثر على الغرض أولًا.</div>
      </div>
      <div class="hw-screen shot browser"><div class="hw-view"><div class="hw-layer zm">
        ${how.map(([, , , f], i) => `<img class="hw-img" data-k="${i + 1}" src="${A("shot-" + f + ".png")}" alt="">`).join("")}
      </div></div></div>
    </div>`,
  });

  // ── 6 · Architecture (mirrored: the report travels from right to left) ─────
  const node = (cls, x, y, w, h, t, d, ic) => `<div class="ar-node ${cls}" style="left:${W - x - w}px;top:${y}px;width:${w}px;height:${h}px">${I(ic)}<b>${t}</b><span>${d}</span></div>`;
  const wires = [
    "M 210 200 H 280", "M 490 200 H 560", "M 770 200 H 840",
    "M 1130 170 H 1160 Q 1175 170 1175 155 V 95 Q 1175 80 1190 80 H 1210",
    "M 1440 80 H 1460 Q 1475 80 1475 95 V 165 Q 1475 180 1490 180 H 1510",
    "M 1510 220 H 1490 Q 1475 220 1475 235 V 305 Q 1475 320 1460 320 H 1440",
    "M 1210 320 H 1190 Q 1175 320 1175 305 V 245 Q 1175 230 1160 230 H 1130",
  ].map((d) => mx(d));
  const routes = [
    "M 105 200 H 385", "M 385 200 H 665", "M 665 200 H 985",
    "M 985 200 Q 1060 200 1130 170 H 1160 Q 1175 170 1175 155 V 95 Q 1175 80 1190 80 H 1325",
    "M 1325 80 H 1460 Q 1475 80 1475 95 V 165 Q 1475 180 1490 180 H 1590 Q 1611 180 1611 200",
    "M 1611 200 Q 1611 220 1590 220 H 1490 Q 1475 220 1475 235 V 305 Q 1475 320 1460 320 H 1325",
    "M 1325 320 H 1190 Q 1175 320 1175 305 V 245 Q 1175 230 1160 230 H 1130 Q 1060 200 985 200",
  ].map((d) => mx(d));
  const flowSteps = ["البلاغ يغادر الهاتف", "حُفظ؛ ووُضعت مهمة في الطابور", "الذكاء الاصطناعي يقرأ النص والصور", "يُخزَّن المعنى ثم يُقارَن", "تطابق: يُنبَّه الطرفان"];
  S.push({
    id: "architecture", part: 2, eyebrow: "04 — البنية التقنية", title: "منصة ويب، والذكاء الاصطناعي يعمل في الخلفية", steps: 2,
    html: `
    <div class="ar-diagram">
      <svg class="ar-wires" viewBox="0 0 1712 400">
        ${wires.map((d, i) => `<path class="ar-w" data-w="${i}" d="${d}" />`).join("")}
        ${wires.map((d, i) => `<path class="ar-glow" data-w="${i}" d="${d}" />`).join("")}
        ${routes.map((d, i) => `<path class="ar-route" data-w="${i}" d="${d}" />`).join("")}
        <path class="ar-packet-path" d="${wires.join(" ").replace(/ M /g, " L ")}" />
      </svg>
      ${node("", 0, 140, 210, 120, "المتصفح", "هاتف أو حاسوب", "smartphone")}
      ${node("", 280, 140, 210, 120, "واجهة HTTPS", "Caddy", "shield-check")}
      ${node("", 560, 140, 210, 120, "واجهة الويب", "Next.js · ثلاث لغات", "languages")}
      ${node("ar-core", 840, 115, 290, 170, "خادم التطبيق", "FastAPI · الحسابات، البلاغات، المطالبات، الرصيد، الإدارة", "server")}
      ${node("", 1210, 20, 230, 120, "طابور المهام", "Redis", "layers")}
      ${node("", 1210, 260, 230, 120, "قاعدة البيانات", "PostgreSQL + pgvector", "database")}
      ${node("ar-ai", 1510, 125, 202, 150, "الذكاء الاصطناعي", "نموذج للنص وCLIP للصور، على المعالج", "brain")}
      <div class="ar-flow"><div class="ar-packet"><span class="pk pk-doc">${I("file-text")}</span><span class="pk pk-ai">${I("sparkles")}</span><span class="pk pk-bell">${I("bell-ring")}</span></div></div>
      <div class="ar-status">${flowSteps.map((t, i) => `<span data-f="${i}"><i>${i + 1}</i>${t}</span>`).join("")}</div>
    </div>
    <div class="ar-engine">
      <div class="label">محرك المطابقة، مع كل بلاغ جديد</div>
      <div class="grid4">
        ${[["القراءة", "يحوّل النص وكل صورة إلى أرقام تحمل معناها"], ["إيجاد المرشحين", "البلاغات المفتوحة من النوع المقابل، خلال الأشهر الستة الأخيرة"], ["تقييم كل زوج", "النص والصور والتفاصيل تعطي نسبة من 0 إلى 100 %"], ["القرار", "يُعرض ابتداءً من 55 %؛ ويُنبَّه الطرفان ابتداءً من 70 %"]].map(([t, d], i) => `<div class="card ar-e"><span class="badge">${i + 1}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
      </div>
      <div class="band ar-free">${I("sparkles")}<span>نموذجان مجانيان مدرَّبان مسبقًا، دون بطاقة رسومات: <b>لا رسوم على أي طلب لأي مزوّد ذكاء اصطناعي</b></span></div>
    </div>`,
  });

  // ── 7 · Innovation (mirrored: the three languages converge from the right) ──
  S.push({
    id: "innovation", part: 2, eyebrow: "05 — الابتكار والقيمة المضافة", title: "الابتكار: النظام هو من يبحث، لا المواطن", steps: 2,
    html: `
    <div class="in-top grid2">
      <div class="card in-today"><span class="label">اليوم</span><p>من أضاع شيئًا هو من يبحث: <b>مكتبًا بعد مكتب، ومنشورًا بعد منشور</b>، بكلمات مفتاحية، وبأي لغة كُتب بها كل بلاغ.</p></div>
      <div class="card in-sabtou"><span class="label accent">مع Sabtou</span><p>النظام هو من يبحث: <b>في كل البلاغات، طوال الوقت</b>، بالمعنى وبالصورة، عبر العربية والفرنسية والإنجليزية، ويُنبّه الطرفين.</p></div>
    </div>
    <div class="in-conv">
      <svg class="in-svg" viewBox="0 0 1712 230">
        <path class="in-ray" d="${mx("M 470 40 C 700 40, 760 115, 856 115")}" /><path class="in-ray" d="${mx("M 470 115 H 856")}" /><path class="in-ray" d="${mx("M 470 190 C 700 190, 760 115, 856 115")}" />
        <circle class="in-core-glow" cx="856" cy="115" r="46" /><circle class="in-core" cx="856" cy="115" r="18" />
        <path class="in-out" d="${mx("M 880 115 H 1180")}" />
      </svg>
      <div class="in-word w1" dir="rtl" lang="ar">محفظة جلدية سوداء</div>
      <div class="in-word w2" dir="ltr" lang="fr">portefeuille en cuir noir</div>
      <div class="in-word w3" dir="ltr" lang="en">black leather wallet</div>
      <div class="in-result"><b>معنى واحد، في مكان واحد</b><span>تلتقي البلاغات الثلاثة، فتمكن مطابقتها</span></div>
    </div>
    <div class="in-feats grid4">
      ${[["brain", "المعنى لا الكلمات المفتاحية", "«محفظة سوداء فيها بطاقات» تجد «حافظة داكنة فيها أوراق»"], ["languages", "ثلاث لغات", "بلاغ بالعربية يلتقي ببلاغ بالفرنسية"], ["camera", "الصور دليل", "صورة واضحة مع كلمتين تكفي لإيجاد التطابق"], ["eye-off", "مُفسَّر وخاص", "كل اقتراح يعرض أسبابه؛ والاتصال فقط بعد مطالبة موثَّقة"]].map(([ic, t, d]) => `<div class="card in-f"><span class="chip-ic">${I(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
    </div>`,
  });

  // ── 8 · The finder's reward ────────────────────────────────────────────────
  S.push({
    id: "reward", part: 2, eyebrow: "06 — مكافأة من عثر على الغرض", title: "مكافأة تشكر من عثر على الغرض، ولا مزايدة على صاحبه", steps: 2,
    html: `
    <div class="rw-wrap">
      <div class="rw-left"><div class="shot rw-shot"><div class="rw-layer zm"><img src="${A("shot-reward-claims.png")}" alt=""></div></div><div class="caption">هاتف واحد ومطالبتان: الدليل هو الحَكَم، لا المال</div></div>
      <div class="rw-right">
        <div class="card rw-risk"><span class="label lost">الخطر</span>
          <p>لو اختار كل صاحب غرض المبلغ بنفسه، لتحوّلت المطالبتان إلى مزاد:</p>
          <div class="rw-bids">
            <div class="rw-bid"><span>صاحب الغرض الحقيقي</span><i style="--w:0.80"></i><b class="num">1,000 دج</b></div>
            <div class="rw-bid imp"><span>منتحل</span><i style="--w:0.82"></i><b class="num">1,020 دج</b></div>
          </div>
          <div class="rw-stamp">لا مزاد</div>
        </div>
        <div class="rw-rules grid2">
          <div class="rw-rule">${I("scale")}<div><b>مبلغ واحد لكل فئة</b><span>الهواتف 1,000 دج · الحواسيب والحيوانات 2,000 · المحافظ والمفاتيح والوثائق 500</span></div></div>
          <div class="rw-rule rw-lock">${I("lock", "rw-l1")}${I("lock-open", "rw-l2")}<div><b>مخفية حتى يوافق من عثر على الغرض</b><span>يرى بدلها الأدلة: من بلّغ أولًا، ونسبة التطابق</span></div></div>
          <div class="rw-rule">${I("x")}<div><b>لا حديث عن المال</b><span>عبارة «Je vous donne 5000 DA» مرفوضة، بثلاث لغات</span></div></div>
          <div class="rw-rule">${I("hand-coins")}<div><b>الإثبات أولًا، ثم المكافأة</b><span>تُدفع يدًا بيد بعد التسليم · دون أي عمولة لنا</span></div></div>
        </div>
      </div>
    </div>`,
  });

  // ── 9 · Sabtou Hotels ──────────────────────────────────────────────────────
  const stops = [
    ["qr-code", "النزيل يمسح ملصق QR", "استمارة واحدة: الإقامة، رقم الحجز، الغرض · دون حساب"],
    ["scan-search", "الذكاء الاصطناعي يبحث في ذلك الفندق فقط", "الوصف والصورة، مع تواريخ الإقامة والغرفة"],
    ["badge-check", "الموظفون يتحققون من الحجز والهوية", "ثم يُحجز الغرض، ويتابعه النزيل عبر رابط خاص"],
    ["route", "يُستلم من الاستقبال، أو عبر شركة توصيل", "مجانًا برمز من 6 أرقام، أو بالتوصيل: سعر الناقل + 500 دج"],
  ];
  S.push({
    id: "hotels", part: 2, eyebrow: "07 — Sabtou Hotels", title: "Sabtou للفنادق: سجل خاص لكل فندق", steps: 4,
    html: `
    <div class="ht-top">
      <div class="ht-shotwrap"><div class="shot ht-shot"><img src="${A("shot-hotel-candidates.png")}" alt=""></div><div class="caption">صندوق الموظفين: الذكاء الاصطناعي يرتّب أغراض الفندق نفسه: 99 %، عُثر عليه أثناء الإقامة، في الغرفة نفسها</div></div>
      <div class="card ht-price">
        <span class="label gold">النشاط التجاري للفنادق</span>
        <div class="ht-big num">500 <small>دج</small></div>
        <p>عن كل إرسال عبر شركة التوصيل، <b>تُدفع مسبقًا</b> ببطاقة الذهبية أو CIB</p>
        <div class="ht-split"><div><b class="num">150</b><span>للفندق</span></div><div><b class="num">0</b><span>يدفعها الفندق</span></div></div>
      </div>
    </div>
    <div class="ht-route">
      <svg class="ht-road" viewBox="0 0 1712 60" preserveAspectRatio="none"><path class="ht-road-bg" d="${mx("M 110 30 H 1600")}" /><path class="ht-road-fg" d="${mx("M 110 30 H 1600")}" /></svg>
      <div class="ht-parcel">${I("building-2")}</div>
      <div class="grid4 ht-stops">${stops.map(([ic, t, d], i) => `<div class="ht-stop" data-k="${i + 1}"><span class="chip-ic">${I(ic)}</span><b>${t}</b><span>${d}</span></div>`).join("")}</div>
    </div>`,
  });

  // ── 10 · Prototype ─────────────────────────────────────────────────────────
  S.push({
    id: "prototype", part: 3, eyebrow: "08 — النموذج الأولي", title: "النموذج الأولي يُنجز الدورة كاملة، بثلاث لغات", steps: 1,
    html: `
    <div class="pt-wrap">
      <div class="pt-main"><div class="shot browser pt-ar"><img src="${A("shot-arabic.png")}" alt=""></div><div class="caption">الواجهة بالعربية، من اليمين إلى اليسار</div></div>
      <div class="pt-side">
        <div class="label">ما يعمل اليوم</div>
        <div class="pt-list">
          ${[["file-text", "بلاغات مع صور"], ["scan-search", "مطابقة ذكية وتنبيهات"], ["handshake", "المطالبة، التسليم، المكافأة"], ["wallet", "باقات الرصيد والدفع"], ["shield-check", "الإشراف وسجل التدقيق"], ["building-2", "Sabtou Hotels"]].map(([ic, t]) => `<div class="pt-item">${I(ic)}<span>${t}</span></div>`).join("")}
        </div>
        <div class="pt-minis"><div><div class="shot pt-mini"><img src="${A("shot-locked.png")}" alt=""></div><div class="caption">اقتراح مقفل: تظهر نسبة الثقة أولًا</div></div>
        <div><div class="shot pt-mini"><img src="${A("shot-admin-full.png")}" alt=""></div><div class="caption">لوحة الإدارة</div></div></div>
      </div>
    </div>
    <div class="pt-kpis">
      <div><b class="num" data-count="285">285</b><span>اختبارًا آليًا</span></div>
      <div><b class="num" data-count="113">113</b><span>مسارًا في الواجهة البرمجية</span></div>
      <div><b class="num">≈ <span data-count="43000">43,000</span></b><span>سطر برمجي</span></div>
      <div><b class="num" data-count="0">0</b><span>رسوم ترخيص: مفتوح المصدر</span></div>
    </div>`,
  });

  // ── 11 · Results ───────────────────────────────────────────────────────────
  S.push({
    id: "results", part: 3, eyebrow: "09 — النتائج", title: "قِسناها على النموذج الأولي: دقيقة، متعددة اللغات، سريعة", steps: 2,
    html: `
    <div class="rs-wrap">
      <div class="card rs-chart">
        <h3>البحث عبر اللغات: الغرض الصحيح في المرتبة الأولى</h3>
        <div class="rs-plot">
          <div class="rs-group"><div class="rs-bars"><div class="rs-bar us" style="--h:${72 / 80}"><b class="num" data-count="72">72</b></div><div class="rs-bar them" style="--h:${23 / 80}"><b class="num" data-count="23">23</b></div></div><span>كل عمليات البحث الـ 72</span></div>
          <div class="rs-group"><div class="rs-bars"><div class="rs-bar us" style="--h:${48 / 80}"><b class="num" data-count="48">48</b></div><div class="rs-bar them" style="--h:${4 / 80}"><b class="num" data-count="4">4</b></div></div><span>48 بحثًا تشمل العربية</span></div>
        </div>
        <div class="rs-legend"><span><i class="us"></i>نموذجنا متعدد اللغات</span><span><i class="them"></i>نموذج بالإنجليزية فقط</span></div>
        <div class="tiny">12 غرضًا، وُصف كل منها بثلاث لغات (المذكرة، الجدول 5.5)</div>
      </div>
      <div class="rs-kpis">
        <div class="card rs-hero"><div class="rs-big num"><span data-count="22">22</span> <small>من 24</small></div><p>طلبًا فندقيًا: الغرض الصحيح في المرتبة الأولى، على سجل تجريبي من 30 غرضًا، دون أي تنبيه خاطئ</p></div>
        <div class="grid3 rs-small">
          <div class="card rs-k"><svg class="rs-watch" viewBox="0 0 64 64"><circle cx="32" cy="34" r="24"/><path class="rs-hand" d="M32 34 V 16"/><path d="M26 6 H 38"/></svg><b class="num">≈ 0.6 ثانية</b><span>لمعالجة بلاغ</span></div>
          <div class="card rs-k">${I("zap", "rs-ic")}<b class="num">\u2066&lt; 40 ms\u2069</b><span>لاستجابة الخادم</span></div>
          <div class="card rs-k">${I("cpu", "rs-ic")}<b class="num">1.2 GB</b><span>من الذاكرة، دون بطاقة رسومات</span></div>
        </div>
      </div>
    </div>`,
  });

  // ── 12 · Market ────────────────────────────────────────────────────────────
  S.push({
    id: "market", part: 4, eyebrow: "10 — تحليل السوق", title: "سوق واسعة، متصلة، متعددة اللغات", steps: 3,
    html: `
    <div class="mk-wrap">
      <div class="mk-left">
        <div class="mk-hero"><b class="num"><span data-count="36.2" data-dec="1">36.2</span> مليون</b><span>مستخدم للإنترنت في الجزائر · جانفي 2025</span></div>
        <div class="mk-stats">
          <div class="mk-s" data-k="1"><svg class="mk-ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32"/><circle class="mk-ring-fg" cx="40" cy="40" r="32" style="--p:0.8871"/></svg><div><b class="num">88.71 %</b><span>من اشتراكات الإنترنت عبر الهاتف النقال</span><em>← موقع ويب، دون أي تثبيت</em></div></div>
          <div class="mk-s" data-k="1"><svg class="mk-ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="32"/><circle class="mk-ring-fg" cx="40" cy="40" r="32" style="--p:0.75"/></svg><div><b class="num">≈ 3 من 4</b><span>جزائريين يعيشون في المدن</span><em>← تقارب الناس يعني تطابقات أكثر</em></div></div>
          <div class="mk-s" data-k="2"><div class="mk-langs"><span lang="ar">ع</span><span>FR</span><span>EN</span></div><div><b class="num">AR · FR · EN</b><span>غالبًا ما تُمزج في الجملة الواحدة</span><em>← مجمّع واحد للغات الثلاث</em></div></div>
        </div>
        <div class="tiny">المصادر: DataReportal (جانفي 2025)؛ ARPCE (الثلاثي الثاني 2025)؛ البنك الدولي (2025): المذكرة، الفصل 3</div>
      </div>
      <div class="mk-right">
        ${map([["algiers", "الجزائر", "l"], ["bouira", "البويرة", "r"], ["adrar", "أدرار", "r"]], "mk-map")}
      </div>
    </div>`,
  });

  // ── 13 · Competition (mirrored: "any object" is now on the left) ───────────
  S.push({
    id: "competition", part: 4, eyebrow: "11 — المنافسة", title: "الخيارات الحالية تترك البحث للناس", steps: 1,
    html: `
    <div class="cp-wrap">
      <div class="cp-map">
        <div class="cp-axis-x"><span>يتطلب جهازًا أو تجهيزًا مسبقًا</span><span>أي غرض، دون تحضير</span></div>
        <div class="cp-axis-y"><span>الناس يبحثون ويقارنون</span><span>النظام يطابق تلقائيًا</span></div>
        <div class="cp-quad q1"></div><div class="cp-quad q2"></div><div class="cp-quad q3"></div><div class="cp-quad q4"></div>
        <div class="cp-dot rival" style="left:34%;top:66%">مجموعات التواصل الاجتماعي</div>
        <div class="cp-dot rival" style="left:20%;top:80%">الإعلانات المبوّبة</div>
        <div class="cp-dot rival" style="left:42%;top:86%">مكاتب المفقودات</div>
        <div class="cp-dot rival" style="left:78%;top:24%">متعقّبات Bluetooth</div>
        <div class="cp-dot rival" style="left:70%;top:40%">«Find My Device»</div>
        <div class="cp-dot sabtou" style="left:24%;top:22%"><img src="${A("logo.png")}" alt="">Sabtou</div>
      </div>
      <div class="cp-list">
        ${[["مجموعات التواصل الاجتماعي", "المنشورات تختفي؛ المقارنة متروكة للناس؛ بيانات من عثر على الغرض مكشوفة"], ["مكاتب المفقودات", "لكل مكتب سجلّه الخاص ويُزار شخصيًا؛ شركاء محتملون لا منافسون"], ["الإعلانات المبوّبة (Ouedkniss)", "مصمَّمة لمن يعرف مسبقًا ما يبحث عنه"], ["المتعقّبات، «Find My Device»", "يجب شراؤها وتركيبها قبل الضياع"], ["عدم فعل شيء", "الخيار الأكثر شيوعًا، ولا يُرجع شيئًا"]].map(([t, d]) => `<div class="cp-item"><b>${t}</b><span>${d}</span></div>`).join("")}
        <div class="band cp-band">${I("target")}<span><b>Sabtou وحدها:</b> النظام يبحث، عن أي غرض، دون أي تحضير</span></div>
      </div>
    </div>`,
  });

  // ── 14 · Strategy (mirrored road) ──────────────────────────────────────────
  const moves = [
    ["building-2", "التواصل المباشر مع الفنادق", "واحدًا تلو الآخر؛ كل فندق يجلب ملصقات ورموز QR ونزلاء"],
    ["megaphone", "تنمية البلاغات العامة", "دعوة السكان والزوار للتبليغ عمّا يُضيّعونه ويجدونه"],
    ["map-pin", "البداية في ثلاث مناطق", "البويرة والجزائر العاصمة وأدرار أولًا، ثم مدن أخرى"],
    ["search", "الحضور لحظة البحث", "الظهور حين يبحث الناس بعد الضياع، بثلاث لغات"],
    ["award", "الإقناع بالإرجاعات", "كل غرض يعود إلى صاحبه هو أفضل إعلان"],
  ];
  S.push({
    id: "strategy", part: 4, eyebrow: "12 — استراتيجية التسويق", title: "الفنادق أولًا، والبلاغات العامة في كل مكان", steps: 1,
    html: `
    <div class="st-road">
      <svg class="st-svg" viewBox="0 0 1712 180"><path class="st-path" d="${mx("M 0 38 L 160 38 C 300 38, 380 108, 504 108 S 720 38, 846 38 S 1062 108, 1188 108 S 1404 38, 1530 38 L 1712 38")}" /></svg>
      <div class="st-stops">${moves.map(([ic, t, d], i) => `<div class="st-stop" data-k="${i}"><span class="st-pin">${I(ic)}</span><div><b>${i + 1} · ${t}</b><span>${d}</span></div></div>`).join("")}</div>
    </div>
    <div class="st-channels">
      <div class="label">قناتا الإطلاق</div>
      <div class="grid4">
        ${[["globe", "المنصة العامة", "مفتوحة على المستوى الوطني، والتبليغ والبحث مجانيان"], ["building-2", "Sabtou Hotels", "سجل خاص لكل فندق شريك"], ["qr-code", "كيف يصل إلينا الناس", "ملصقات QR في الفنادق، محركات البحث، التواصل الاجتماعي، التوصيات"], ["school", "لاحقًا، بعد التجربة", "الجامعات ومتعاملو النقل"]].map(([ic, t, d]) => `<div class="card st-c"><span class="chip-ic">${I(ic)}</span><div><b>${t}</b><span>${d}</span></div></div>`).join("")}
      </div>
    </div>`,
  });

  // ── 15 · SWOT ──────────────────────────────────────────────────────────────
  const swot = [
    ["S", "نقاط القوة", "داخلي", "sw-s", ["مطابقة عبر العربية والفرنسية والإنجليزية، وبالصور", "نتائج مقاسة: 72 من 72 اختبارًا لغويًا؛ 22 من 24 طلبًا فندقيًا", "اتصال خاص؛ ومكافأة لا يمكن المزايدة عليها", "مصدرا دخل: الإرسال الفندقي عبر التوصيل، ثم فتح الاقتراحات"]],
    ["W", "نقاط الضعف", "داخلي", "sw-w", ["خدمة جديدة: يجب أن يزداد عدد البلاغات", "فريق مؤسس صغير من شخصين", "عقود الدفع والتوصيل لم تُوقَّع بعد", "الدفع بالبطاقة، بينما يفضّل كثيرون الدفع نقدًا"]],
    ["O", "الفرص", "خارجي", "sw-o", ["جمهور إنترنت واسع، عبر الهاتف، متعدد اللغات", "فنادق يقيم نزلاؤها بعيدًا", "قطاعات أخرى لاحقًا: المطارات، المحطات، المراكز التجارية", "موقع شاغر: مطابقة تلقائية لأي غرض"]],
    ["T", "التهديدات", "خارجي", "sw-t", ["قد تضيف مجموعات التواصل خاصية المطابقة", "الاحتيال أو الرسائل المزعجة قد يضرّان بالثقة", "قد يبحث المستخدمون في القوائم بدل الدفع", "تأخر طرد قد يضرّ بالثقة"]],
  ];
  S.push({
    id: "swot", part: 4, eyebrow: "13 — تحليل SWOT", title: "SWOT: التقنية تعمل؛ والخطوة التالية تنمية البلاغات", steps: 4,
    html: `
    <div class="sw-grid">${swot.map(([l, t, k, c, items], i) => `
      <div class="card sw-q ${c}" data-k="${i + 1}"><div class="sw-head"><span class="sw-letter">${l}</span><h3>${t}</h3><span class="label">${k}</span></div>
      <ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
    <div class="band sw-resp">${I("target")}<span><b>استجابتنا:</b> التعاقد مع الفنادق أولًا، الترويج في ثلاث مناطق، إبقاء التبليغ مجانيًا، وقياس كل نتيجة.</span></div>`,
  });

  // ── 16 · Organization ──────────────────────────────────────────────────────
  S.push({
    id: "organization", part: 5, eyebrow: "14 — الإنتاج والتنظيم", title: "البرمجيات تُنتج الخدمة؛ وفريق صغير يُديرها", steps: 2,
    html: `
    <div class="og-top">
      <div class="card og-prod"><span class="chip-ic">${I("cpu")}</span><h3>كيف تُنتَج الخدمة</h3>
        <p><b>المنصة تتولى العمل المتكرر:</b> تقرأ كل بلاغ، تقارن، ترتّب وتُنبّه، في نحو 0.6 ثانية.</p>
        <p><b>الناس يتخذون القرارات:</b> أصحاب الأغراض يحكمون، والمبلّغون يوافقون على المطالبات، والفريق يُشرف.</p>
        <p><b>لا مخزون ولا مقرات:</b> الأغراض لا تمر عبرنا أبدًا.</p></div>
      <div class="card og-team"><span class="chip-ic">${I("users-round")}</span><h3>الفريق</h3>
        <div class="og-person"><span class="og-av">GA</span><div><b>GACEM Abdelmounaim</b><span>التقنية والعمليات: المنصة، ذكاؤها الاصطناعي، الاستضافة، الأمن، الدفع</span></div></div>
        <div class="og-person"><span class="og-av">AH</span><div><b>AITRAHMANE Hocine</b><span>المنتج والمجتمع: الواجهة، اللغات، الإشراف، الشراكات مع الفنادق</span></div></div>
        <div class="tiny">المشرف: DJOUABRI Abderazzak</div></div>
      <div class="card og-partners"><span class="chip-ic">${I("handshake")}</span><h3>الشركاء الرئيسيون</h3>
        <p><b>الفنادق وشركة توصيل:</b> السجلات وإرسال أغراض النزلاء</p><p><b>Hostarts، ICOSNET، Chargily:</b> خوادم في الجزائر، ودفع بالدينار</p><p><b>المؤسسات:</b> لاحقًا، بعد التحقق</p></div>
    </div>
    <div class="og-phases">
      <div class="og-line"></div>
      ${[["المرحلة 0 · العرض التجريبي", "المؤسسان، دون أجر"], ["المرحلة 1 · التجربة العامة", "المؤسسان دون أجر؛ وأول راتب حين تسمح المبيعات"], ["المرحلة 2 · الشركة", "مطوّران، موظف دعم لكل 100 فندق، ومحاسب"]].map(([t, d], i) => `<div class="og-ph" data-k="${i}"><span class="badge">${i}</span><div><b>${t}</b><span>${d}</span></div></div>`).join("")}
    </div>`,
  });

  // ── 17 · Revenue ───────────────────────────────────────────────────────────
  S.push({
    id: "revenue", part: 5, eyebrow: "15 — نموذج الإيرادات", title: "الفنادق مصدر الدخل الرئيسي؛ وفتح الاقتراحات يأتي ثانيًا", steps: 2,
    html: `
    <div class="rv-free"><span class="label">مجاني دائمًا</span>
      ${[["file-text", "التبليغ والبحث والمطالبة"], ["hand-coins", "من يعثر على الغرض لا يدفع أبدًا"], ["building-2", "الفنادق لا تدفع أبدًا"], ["store", "الاستلام من مكتب الفندق"], ["gauge", "رؤية نسبة ثقة التطابق"], ["circle-check", "التطابق المؤكَّد لا يُقفل أبدًا"]].map(([ic, t]) => `<span class="rv-chip">${I(ic)}${t}</span>`).join("")}
    </div>
    <div class="rv-lines">
      <div class="card rv-main"><span class="label gold">1 · المصدر الرئيسي</span><h3>Sabtou Hotels: إرسال عبر شركة توصيل</h3><p class="tiny">مثال: توصيل إلى المنزل من وهران إلى الجزائر العاصمة، مدفوع مسبقًا عبر الإنترنت</p>
        <div class="rv-receipt">
          <div class="rv-r"><span>التوصيل، بسعر التكلفة</span><b class="num">600</b></div>
          <div class="rv-r strong"><span>رسوم خدمة Sabtou</span><b class="num">500</b></div>
          <div class="rv-r sub"><span>منها للفندق</span><b class="num">\u2066− 150\u2069</b></div>
          <div class="rv-r sub"><span>رسوم الدفع (1.5 %)</span><b class="num">\u2066− 16.5\u2069</b></div>
          <div class="rv-r total"><span>الصافي لـ Sabtou عن كل إرسال</span><b class="num">≈ 333 دج</b></div>
        </div>
        <div class="band gold rv-be">${I("building-2")}<span><b>36 فندقًا</b> بإرسالين شهريًا، أو <b>6</b> بعشرة، تغطي التجربة كاملة</span></div>
      </div>
      <div class="card rv-second"><span class="label accent">2 · المصدر الثاني</span><h3>فتح اقتراح تطابق</h3>
        <div class="rv-packs">
          <div class="rv-pack"><span>فتح واحد</span><b class="num">200 <small>دج</small></b></div>
          <div class="rv-pack mid"><span>باقة 3</span><b class="num">500 <small>دج</small></b></div>
          <div class="rv-pack"><span>باقة 10</span><b class="num">1,200 <small>دج</small></b></div>
        </div>
        <div class="rv-pay">${I("wallet")}<span>الدفع ببطاقة الذهبية أو CIB، عبر Chargily</span></div>
      </div>
    </div>`,
  });

  // ── 18 · Costs and financing ───────────────────────────────────────────────
  const fin = [["تأسيس الشركة (SARL)", 283610], ["رأس المال", 100000], ["التجهيزات: حاسوبان وهاتفان", 306000], ["تكاليف تشغيل ستة أشهر", 1554444]];
  S.push({
    id: "costs", part: 5, eyebrow: "16 — التكاليف والتمويل", title: "تكلفة التجربة نحو 18,300 دج شهريًا", steps: 2,
    html: `
    <div class="cs-wrap">
      <div class="cs-left">
        <div class="label">تكاليف التشغيل</div>
        <div class="cs-phases">
          <div class="card cs-ph"><span class="label">المرحلة 0 · العرض التجريبي</span><b class="num"><span data-count="0">0</span> <small>دج شهريًا</small></b><p>حاسوب التطوير وأدوات مجانية</p></div>
          <div class="card cs-ph on"><span class="label accent">المرحلة 1 · التجربة العامة</span><b class="num"><span data-count="18271">18,271</span> <small>دج شهريًا</small></b><p>219,254 سنويًا · خوادم في الجزائر، تسويق أساسي · المؤسسان دون أجر</p></div>
          <div class="card cs-ph"><span class="label">المرحلة 2 · الشركة</span><b class="num"><span data-count="259074">259,074</span> <small>دج شهريًا</small></b><p>مطوّران، موظف دعم، محاسب، خوادم جهوية</p></div>
        </div>
        <div class="card cs-five"><span class="label">توقعات خمس سنوات (المذكرة، الجدول 6.6)</span>
          <div class="cs-five-row"><div><b class="num found">+ <span data-count="13.96" data-dec="2">13.96</span> مليون دج</b><span>المتفائل: السيولة المتراكمة في السنة الخامسة</span></div>
          <div><b class="num">≈ <span data-count="574000">574,000</span> دج</b><span>المتشائم: أقصى عبء على المؤسسَين؛ إيجابي في السنة الخامسة</span></div></div></div>
      </div>
      <div class="card cs-fin">
        <h3>تمويل مرحلة الشركة: <span class="accent">≈ 2.24 مليون دج</span></h3>
        <div class="cs-stack">${fin.map(([t, v], i) => `<div class="cs-seg s${i}" style="--f:${(v / 1554444) * 0.72}"><span>${t}</span><div class="cs-track"><i></i><b class="num">${v.toLocaleString("en-US")}</b></div></div>`).join("")}</div>
        <div class="cs-src"><div>${I("wallet")}<span><b>التجربة:</b> مدخرات المؤسسَين، نحو 18,300 دج شهريًا</span></div>
        <div>${I("landmark")}<span><b>الشركة:</b> صيغ ANADE (حتى 10 ملايين دج) وتمويل المؤسسات الناشئة العمومي، المتاح بالأولوية بفضل علامة «مؤسسة ناشئة»</span></div></div>
      </div>
    </div>`,
  });

  // ── 19 · Break-even ────────────────────────────────────────────────────────
  S.push({
    id: "breakeven", part: 5, eyebrow: "17 — نقطة التعادل", title: "نقطة التعادل: من 6 إلى 36 فندقًا شريكًا تغطي التجربة", steps: 2,
    html: `
    <div class="be-wrap">
      <div class="card be-hotels"><span class="label gold">1 · الفنادق: كل إرسال عبر التوصيل يترك ≈ 333 دج</span>
        <div class="be-pict">
          <div class="be-row"><div class="be-icons n36">${Array.from({ length: 36 }, () => I("building-2", "be-h")).join("")}</div><div class="be-cap"><b class="num">36 فندقًا</b><span>بإرسالين شهريًا</span></div></div>
          <div class="be-or">أو</div>
          <div class="be-row"><div class="be-icons n6">${Array.from({ length: 6 }, () => I("building-2", "be-h")).join("")}</div><div class="be-cap"><b class="num">6 فنادق</b><span>بعشرة إرسالات شهريًا</span></div></div>
        </div>
        <table class="tbl compact be-tbl"><tr><th>الفنادق الشريكة اللازمة · الإرسالات لكل فندق شهريًا</th><th class="n">2</th><th class="n">5</th><th class="n">10</th></tr>
          <tr><td>التجربة · 18,271 دج شهريًا</td><td class="n strong">36</td><td class="n">13</td><td class="n strong">6</td></tr>
          <tr><td>الشركة · 259,074 دج شهريًا</td><td class="n">لا تتحقق</td><td class="n">383</td><td class="n">133</td></tr></table>
        <p class="tiny be-note">تحتاج مرحلة الشركة إلى 3 إرسالات على الأقل لكل فندق شهريًا (المذكرة، الجدول 6.7).</p>
      </div>
      <div class="be-right">
        <div class="card be-unlocks"><span class="label accent">2 · فتح الاقتراحات وحده: البلاغات الشهرية اللازمة للتعادل</span>
          <table class="tbl compact"><tr><th>مستوى التكاليف</th><th class="n">متشائم</th><th class="n">متفائل</th></tr>
            <tr><td>التجربة</td><td class="n">6,020</td><td class="n strong">706</td></tr>
            <tr><td>الشركة، جهويًا</td><td class="n">102,308</td><td class="n strong">11,990</td></tr>
            <tr><td>الشركة، وطنيًا</td><td class="n">127,621</td><td class="n strong">14,956</td></tr></table></div>
        <div class="be-notes">
          <div>${I("building-2")}<span>الفنادق تحمل النموذج؛ وفتح الاقتراحات يضيف دخلًا مع نمو البلاغات</span></div>
          <div>${I("trending-up")}<span>الرافعة هي عدد الإرسالات لكل فندق، ونقيسها من الفنادق الأولى</span></div>
        </div>
      </div>
    </div>`,
  });

  // ── 20 · Business Model Canvas ─────────────────────────────────────────────
  const bmc = {
    kp: ["handshake", "الشركاء الرئيسيون", ["الفنادق الشريكة وشركة توصيل", "Chargily Pay", "Hostarts، ICOSNET: خوادم في الجزائر", "لاحقًا: المؤسسات"]],
    ka: ["workflow", "الأنشطة الرئيسية", ["تشغيل المنصة وذكائها الاصطناعي", "الإشراف على البلاغات والمطالبات", "التعاقد مع الفنادق، وجلب المستخدمين"]],
    kr: ["database", "الموارد الرئيسية", ["محرك المطابقة", "مجمّع البلاغات", "سجل الرصيد والمدفوعات"]],
    vp: ["sparkles", "عرض القيمة", ["أصحاب الأغراض: المنصة تقارن بدلًا منهم، بثلاث لغات", "من يعثر على الغرض: مجاني، خاص، ومكافأة ثابتة", "الفنادق: سجل مجاني يبحث فيه الذكاء الاصطناعي، + 150 دج عن كل طرد"]],
    cr: ["bell-ring", "العلاقات", ["خدمة ذاتية", "تنبيهات التطابق", "المطالبات تُحسم بالأدلة"]],
    ch: ["qr-code", "القنوات", ["الويب عبر الهاتف", "رموز QR في الفنادق الشريكة", "محركات البحث، التواصل الاجتماعي، التوصيات"]],
    cs: ["users", "شرائح العملاء", ["الدافعون: نزلاء يختارون التوصيل؛ وأصحاب أغراض يفتحون الاقتراحات", "مجانًا: من يعثر على الأغراض والفنادق", "البداية: البويرة، الجزائر العاصمة، أدرار"]],
    co: ["receipt", "هيكل التكاليف", ["التجربة ≈ 18,300 دج شهريًا: الخوادم 12,938 · الضرائب والضمان الاجتماعي 2,833 · التسويق 2,500", "لا رسوم لمزوّدي الذكاء الاصطناعي · الشركة ≈ 259,100 دج شهريًا"]],
    rv: ["coins", "مصادر الإيرادات", ["الرئيسي: التوصيل بسعر التكلفة + 500 دج عن كل إرسال، 150 منها للفندق · يبقى ≈ 333 دج", "الثانوي: فتح الاقتراحات، 200 · 500 · 1,200 دج"]],
  };
  const order = ["kp", "ka", "kr", "vp", "cr", "ch", "cs", "co", "rv"];
  S.push({
    id: "canvas", part: 5, eyebrow: "18 — مخطط نموذج العمل", title: "النموذج كاملًا في صفحة واحدة", steps: 3,
    html: `<div class="bmc">${Object.entries(bmc).map(([k, [ic, t, items]]) => `
      <div class="bmc-b b-${k}" data-k="${order.indexOf(k) + 1}"><div class="bmc-h">${I(ic)}<b>${t}</b></div><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>`,
  });

  // ── 21 · Roadmap ───────────────────────────────────────────────────────────
  const road = [
    ["2025/2026 · الآن", "نموذج أولي مبني ومُقاس", ["الدورة كاملة تعمل، بثلاث لغات", "مناقشة المذكرة", "العرض التجريبي: 0 دج"]],
    ["السنة 1 · الإطلاق", "الإطلاق العام والفنادق الأولى", ["الشهران 1–2: التحضير؛ الفنادق الأولى في البويرة والجزائر العاصمة وأدرار", "الشهر 3: الفنادق تبدأ سجلاتها", "الأشهر 4–6: الإطلاق العام عبر الجزائر", "الأشهر 7–12: الإرسال عبر التوصيل؛ وقرار تأسيس الشركة"]],
    ["بعد الإطلاق · الشركة", "مرحلة الشركة", ["شركة SARL بشريكين: مطوّرون ودعم للفنادق", "علامة «مؤسسة ناشئة»", "مدن أكثر، وفنادق أكثر", "ثم المطارات والمحطات والمراكز التجارية"]],
    ["من 2 إلى 5 سنوات · التوسع", "خدمة وطنية موثوقة", ["فنادق في كل ولاية كبرى", "الجامعات والنقل، بموجب اتفاقيات", "استدامة مالية", "تُقاس بعدد الأغراض المُعادة"]],
  ];
  S.push({
    id: "roadmap", part: 6, eyebrow: "19 — خارطة الطريق", title: "من الإطلاق إلى خدمة وطنية موثوقة", steps: 4,
    html: `
    <div class="rm-track"><div class="rm-line"><i></i></div><div class="rm-runner">${I("rocket")}</div></div>
    <div class="rm-stages grid4">${road.map(([w, t, items], i) => `
      <div class="card rm-st" data-k="${i}"><span class="rm-dot"></span><span class="label ${i === 0 ? "accent" : ""}">${w}</span><h3>${t}</h3><ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}</div>
    <div class="rm-need"><span class="label">ما نحتاجه</span>
      ${["الفنادق الشريكة الأولى، ومستخدمون يُبلّغون", "نشاط مسجَّل ودفع إلكتروني فعلي", "نحو 2.24 مليون دج لمرحلة الشركة"].map((t, i) => `<div class="rm-n"><span class="badge">${i + 1}</span><span>${t}</span></div>`).join("")}
    </div>`,
  });

  // ── 22 · Conclusion ────────────────────────────────────────────────────────
  S.push({
    id: "conclusion", eyebrow: "الخاتمة", title: "حاجة حقيقية، وخدمة تعمل، جاهزة لتجربتها", steps: 1, dark: true,
    html: `
    <div class="cc-cards grid3">
      ${[["lightbulb", "فكرة واضحة", "مجمّع واحد تُقارَن فيه بلاغات الضياع والعثور تلقائيًا، بالمعنى وبالصورة، بثلاث لغات"], ["badge-check", "مبنية ومُقاسة", "72 من 72 بحثًا عبر اللغات · 22 من 24 طلبًا فندقيًا في المرتبة الأولى · نحو 0.6 ثانية لكل بلاغ"], ["coins", "نموذج اقتصادي واضح", "مجانية للمستخدمين والفنادق؛ الدخل من الإرسال الفندقي ثم فتح الاقتراحات؛ تجربة بنحو 18,300 دج شهريًا"]].map(([ic, t, d]) => `<div class="card cc-c"><span class="chip-ic">${I(ic)}</span><h3>${t}</h3><p>${d}</p></div>`).join("")}
    </div>
    <div class="cc-end">
      ${logo("cc-logo")}
      <div><div class="cc-thanks">شكرًا على حسن إصغائكم.</div><div class="cc-q">ويسعدنا تلقّي أسئلتكم.</div></div>
    </div>`,
  });

  // ── Appendix ───────────────────────────────────────────────────────────────
  const ap = [
    ["scoring", "كيف تُحسب نسبة الثقة في الاقتراح"], ["calibration", "معايرة الصور"], ["hoteltest", "المطابقة الفندقية على سجل تجريبي"],
    ["performance", "السرعة والذاكرة"], ["security", "الأمن والخصوصية"], ["infrastructure", "الخوادم في ثلاثة مستويات نشاط"],
    ["costdetail", "تكاليف التشغيل بالتفصيل"], ["forecast", "توقعات خمس سنوات"], ["risks", "المخاطر التشغيلية والاستجابة لها"],
    ["phases", "مراحل إنجاز المشروع"], ["flow", "الخدمة خطوة بخطوة"], ["hotelscreens", "Sabtou للفنادق كما بُنيت"],
  ];
  S.push({
    id: "appendix", appendix: true, eyebrow: "الملحق", title: "تفاصيل داعمة", steps: 0,
    html: `<div class="ap-index">${ap.map(([id, t], i) => `<a class="ap-link" data-goto="${id}"><span class="num">${String(i + 1).padStart(2, "0")}</span>${t}</a>`).join("")}</div>
    <div class="tiny" style="margin-top:24px">انقر على عنوان لفتحه؛ وفي كل شريحة رابط للعودة إلى هنا.</div>`,
  });
  const apx = (id, chapter, title, html) => S.push({ id, appendix: true, eyebrow: `الملحق · الفصل ${chapter}`, title, steps: 0, html });

  apx("scoring", 5, "كيف تُحسب نسبة الثقة في الاقتراح", `
    <table class="tbl compact"><tr><th style="width:26%">الدليل</th><th>طريقة احتسابه</th></tr>
    <tr><td class="strong">صياغة الأوصاف</td><td>تشابه المعنى، من 0 إلى 100 %. الكلمات المطابقة حرفيًا (رقم طراز، علامة تجارية) ترفعه حتى ربع المسافة المتبقية؛ وغيابها لا يُنقصه أبدًا</td></tr>
    <tr><td class="strong">الصور</td><td>أكثر زوج صور تشابهًا، بعد إعادة تدريجه بحيث تُحتسب صورتان لا علاقة بينهما صفرًا</td></tr>
    <tr><td class="strong">الصياغة والصور معًا</td><td>متوسطهما. الصور المتعارضة تُنقص نتيجة الوصف 10 نقاط على الأكثر؛ ودون صور، يُحتسب الوصف وحده</td></tr>
    <tr><td class="strong">التفاصيل المتطابقة</td><td>نفس الفئة 5 %، اللون 4 %، العلامة 4 %، الولاية 5 %، المكان حتى 5 %، تقارب التواريخ حتى 4 %: كلٌّ يقلّص تلك الحصة من المسافة المتبقية إلى 100 %</td></tr>
    <tr><td class="strong">فئات مختلفة</td><td>ناقص 5 نقاط</td></tr>
    <tr><td class="strong">مرشّح متصدّر بوضوح</td><td>حين يتقدم أفضل مرشح بوضوح على الثاني، يقلّص حتى 5 % إضافية من المسافة المتبقية</td></tr>
    <tr><td class="strong">القرار</td><td>أقل من 55 %: يُستبعد · من 55 %: يُعرض في صفحة البلاغ · من 70 %: يُنبَّه الطرفان</td></tr></table>
    <div class="band" style="margin-top:22px">${I("sparkles")}<span>مثال: زوج بنسبة 60 % يتشارك الفئة واللون والولاية (14 % إجمالًا) يبلغ 60 + 0.14 × 40 = 65.6 %، أي ما يزال دون عتبة التنبيه.</span></div>`);

  const bins = [0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.55, 0.6, 0.65, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1.0];
  const counts = [2, 9, 43, 41, 81, 109, 98, 102, 100, 78, 24, 6, 9, 8, 2, 0];
  apx("calibration", 5, "معايرة الصور: الصور غير المرتبطة لا تُحتسب دليلًا", `
    <div class="ca-wrap"><div class="ca-chart">${bins.map((b, i) => `<div class="ca-col"><div class="ca-bar ${b >= 0.65 ? "hi" : ""}" style="--h:${counts[i] / 120}"></div><span>${b.toFixed(2)}</span></div>`).join("")}
      <div class="ca-leg"><span><i></i>أقل من 0.65: لا يُحتسب دليلًا</span><span><i class="hi"></i>0.65 فأكثر</span></div></div>
    <div class="ca-facts">${[["712", "زوج صور من بلاغات مختلفة، ليست تطابقات مؤكدة"], ["0.578", "وسيط تشابهها الخام"], ["31.9 %", "منها تبلغ 0.65 أو أكثر"], ["0.861–0.949", "الأزواج الخمسة التي أكد أصحابها أنها الغرض نفسه"]].map(([n, t]) => `<div><b class="num">${n}</b><span>${t}</span></div>`).join("")}
      <p class="small">لو استُعملت خامًا، لأضافت كل صورة غير مرتبطة دليلًا زائفًا. ما دون 0.65 يُحتسب الآن صفرًا؛ والأزواج المؤكدة تحافظ على 60–85 %.</p></div></div>`);

  apx("hoteltest", 5, "المطابقة الفندقية: الغرض الصحيح أولًا في 22 من 24 طلبًا", `
    <div class="grid2" style="grid-template-columns:1.1fr 1fr;align-items:start">
      <div><table class="tbl"><tr><th>لغة الطلب</th><th class="n">الطلبات</th><th class="n">في المرتبة الأولى</th><th class="n">ضمن الثلاثة الأوائل</th></tr>
        <tr><td>الفرنسية</td><td class="n">9</td><td class="n">9</td><td class="n">9</td></tr><tr><td>العربية</td><td class="n">8</td><td class="n">7</td><td class="n">7</td></tr>
        <tr><td>الإنجليزية</td><td class="n">7</td><td class="n">6</td><td class="n">7</td></tr><tr class="total"><td>المجموع</td><td class="n">24</td><td class="n accent">22</td><td class="n">23</td></tr></table>
        <p class="small muted" style="margin-top:20px">تواريخ الإقامة والغرفة تساعد: الغرض الذي عُثر عليه أثناء الإقامة، في الغرفة نفسها، يأتي أولًا.</p></div>
      <div class="card"><h3>كيف أُجري الاختبار</h3><ul class="small">
        <li>سجل من 30 غرضًا، كما في فندق مزدحم: ثلاث محافظ سوداء، نظارتان، خاتمان ذهبيان، شاحنان.</li>
        <li>30 طلبًا من النزلاء بالفرنسية والعربية والإنجليزية؛ 6 منها عن أغراض غير موجودة في الفندق.</li>
        <li>لم يوجّه أي تنبيه الموظفين إلى غرض خاطئ، ولم يصدر أي تنبيه عن غرض غائب.</li>
        <li>نُفّذ بشيفرة الإنتاج: scripts/eval_hotel_matching.py.</li></ul></div></div>`);

  apx("performance", 5, "السرعة والذاكرة، مقيستان على حاسوب التطوير", `
    <div class="grid2" style="grid-template-columns:1.25fr 1fr">
      <table class="tbl compact"><tr><th>القياس</th><th class="n">الوسيط</th><th class="n">المئين 95</th></tr>
        <tr class="sub"><td colspan="3">نماذج الذكاء الاصطناعي، لكل استدعاء</td></tr><tr><td>قراءة وصف واحد</td><td class="n">24 ms</td><td class="n">28 ms</td></tr><tr><td>قراءة صورة واحدة (1,200 × 900)</td><td class="n">98 ms</td><td class="n">147 ms</td></tr>
        <tr class="sub"><td colspan="3">العمل في الخلفية، لكل بلاغ</td></tr><tr><td>قراءة البلاغ وكل صوره</td><td class="n">0.50 s (متوسط)</td><td class="n">أقصى 1.33 s</td></tr><tr><td>إيجاد المرشحين وتقييمهم</td><td class="n">0.09 s</td><td class="n">—</td></tr>
        <tr class="sub"><td colspan="3">زمن استجابة الخادم</td></tr><tr><td>تصفح صفحة بلاغات</td><td class="n">17 ms</td><td class="n">39 ms</td></tr><tr><td>فتح بلاغ</td><td class="n">9 ms</td><td class="n">14 ms</td></tr><tr><td>البحث بالكلمات المفتاحية</td><td class="n">16 ms</td><td class="n">38 ms</td></tr></table>
      <div><table class="tbl compact"><tr><th>الذاكرة المستعملة</th><th class="n"></th></tr><tr><td>عامل الذكاء الاصطناعي (النموذجان)</td><td class="n">872 MB</td></tr><tr><td>خادم التطبيق</td><td class="n">142 MB</td></tr><tr><td>واجهة الويب</td><td class="n">105 MB</td></tr><tr><td>قاعدة البيانات / طابور المهام</td><td class="n">56 / 7 MB</td></tr><tr class="total"><td>المجموع</td><td class="n">1,182 MB</td></tr></table>
        <p class="tiny" style="margin-top:18px">ثلاثة أرباع الذاكرة يشغلها نموذجا الذكاء الاصطناعي. حاسوب Intel Core i7-8850H، دون بطاقة رسومات، سبتمبر 2026 (المذكرة، الجدول 5.7).</p></div></div>`);

  apx("security", 5, "الأمن والخصوصية، كما بُنيا", `<div class="grid2 sec-grid">${[
    ["shield-check", "إرشادات OWASP؛ كلمات المرور مُجزّأة بـ Argon2"], ["lock", "بيانات الاتصال لا تُتبادل إلا بعد موافقة المبلّغ على مطالبة، وبين هذين الشخصين فقط"],
    ["key-round", "رموز الوصول صالحة 15 دقيقة، ورموز التجديد 30 يومًا، تتجدد مع كل استعمال؛ ويُكشف الرمز المسروق إذا أُعيد استعماله"], ["receipt", "الرصيد دفتر حسابات؛ ولا يُضاف إلا بتأكيد موقَّع من Chargily"],
    ["clock", "روابط إعادة تعيين كلمة المرور تنتهي بعد 30 دقيقة وتعمل مرة واحدة"], ["history", "كل إجراء إداري يُسجَّل في سجل التدقيق ضمن المعاملة نفسها"],
    ["eye-off", "الاقتراح المقفل يُجرَّد على الخادم: العنوان والصور والمكان والتاريخ والأسباب المُعرِّفة لا تصل أبدًا إلى المتصفح"]].map(([ic, t]) => `<div class="sec-i"><span class="chip-ic">${I(ic)}</span><span>${t}</span></div>`).join("")}</div>`);

  apx("infrastructure", 4, "الخوادم في ثلاثة مستويات نشاط", `
    <p class="small muted" style="margin:-10px 0 14px">أسعار Hostarts وICOSNET، ديسمبر 2026، دون احتساب الرسم على القيمة المضافة</p><table class="tbl compact"><tr><th></th><th>التجربة</th><th>جهوي</th><th>وطني</th></tr>
    ${[["البلاغات الجديدة شهريًا", "حتى 1,000", "حتى 15,000", "نحو 50,000"], ["الواجهة: HTTPS وموازنة الحمل", "خادم واحد 8 GB يشغّل الخدمات الخمس", "1 × 2 GB", "1 × 4 GB"], ["تطبيق الويب والواجهة البرمجية", "", "2 × 8 GB", "3 × 8 GB"], ["عامل الذكاء الاصطناعي", "", "1 × 16 GB", "2 × 8 GB"], ["الصور", "على العامل", "", "2 × 32 GB"], ["قاعدة البيانات", "", "2 × 16 GB", "2 × 32 GB"], ["الاختبار والمراقبة", "1 × 4 GB", "1 × 4 GB", "1 × 8 GB"], ["نسخ احتياطية خارجية", "100 GB", "500 GB", "1 TB"], ["الخوادم / مجموع الذاكرة", "2 / 12 GB", "7 / 70 GB", "11 / 180 GB"]].map((r) => `<tr>${r.map((c, i) => `<td class="${i ? "" : "strong"}">${c}</td>`).join("")}</tr>`).join("")}
    <tr class="total"><td>التكلفة الشهرية، دج</td><td>12,824</td><td>62,824</td><td>126,924</td></tr></table>`);

  const ctab = (rows, total) => `<table class="tbl compact"><tr><th>البند</th><th class="n">دج / شهريًا</th></tr>${rows.map(([a, b]) => `<tr><td>${a}</td><td class="n">${b}</td></tr>`).join("")}<tr class="total"><td>${total[0]}</td><td class="n">${total[1]}</td></tr></table>`;
  apx("costdetail", 6, "تكاليف التشغيل بالتفصيل", `<div class="grid2">
    <div><div class="label accent" style="margin-bottom:10px">المرحلة 1 · التجربة العامة (مقاول ذاتي)</div>${ctab([["خادم الإنتاج، 4 vCPU، 8 GB (Hostarts)", "7,200"], ["خادم الاختبار والمراقبة، 4 GB", "4,900"], ["نسخ خارجية، 100 GB (ICOSNET iBOX)", "713"], ["اسم النطاق ‎.dz (1,500 سنويًا)", "125"], ["HTTPS (Caddy) · البريد (خطة Brevo المجانية)", "0"], ["IFU، الحد الأدنى السنوي 10,000", "833"], ["CASNOS، 24,000 سنويًا", "2,000"], ["تسويق أساسي، 30,000 سنويًا", "2,500"]], ["المجموع · سنويًا 219,254", "18,271"])}</div>
    <div><div class="label accent" style="margin-bottom:10px">المرحلة 2 · الشركة (مع استرجاع الرسم على القيمة المضافة)</div>${ctab([["خوادم جهوية، نسخ خارجية، نطاق", "62,824"], ["مطوّران، 45,000 إجمالي لكل منهما", "90,000"], ["موظف دعم ومبيعات", "45,000"], ["اشتراكات صاحب العمل الاجتماعية، 25 %", "33,750"], ["محاسب", "15,000"], ["الإدارة والتوطين", "10,000"], ["تسويق أساسي", "2,500"]], ["المجموع · سنويًا 3,108,888", "259,074"])}
    <p class="tiny" style="margin-top:12px">المصادر: Hostarts، ICOSNET (ديسمبر 2026)؛ المديرية العامة للضرائب وUpGrowth؛ CLEISS: المذكرة، الجدولان 6.3 و6.4.</p></div></div>`);

  const fy = (label, cells, cls = "") => `<tr class="${cls}"><td>${label}</td>${cells.map((c) => `<td class="n">${c}</td>`).join("")}</tr>`;
  apx("forecast", 6, "توقعات خمس سنوات، بالدينار (المذكرة، الجدولان 6.5 و6.6)", `
    <table class="tbl compact"><tr><th></th><th class="n">N+1</th><th class="n">N+2</th><th class="n">N+3</th><th class="n">N+4</th><th class="n">N+5</th></tr>
    <tr class="sub"><td colspan="6">متفائل</td></tr>
    ${fy("الفنادق الشريكة نهاية السنة", ["10", "50", "120", "200", "300"])}${fy("البلاغات العامة شهريًا", ["1,000", "3,000", "6,000", "10,000", "15,000"])}
    ${fy("الإيرادات", ["541,920", "3,967,680", "7,676,773", "12,794,622", "19,191,933"])}${fy("النتيجة النقدية", ["159,727", "1,809,777", "329,173", "4,137,230", "7,522,789"], "strong")}
    ${fy("السيولة المتراكمة", ["159,727", "1,969,504", "2,298,677", "6,435,906", "13,958,695"])}
    <tr class="sub"><td colspan="6">متشائم</td></tr>
    ${fy("الفنادق الشريكة نهاية السنة", ["3", "10", "20", "30", "40"])}${fy("البلاغات العامة شهريًا", ["200", "400", "600", "800", "1,000"])}
    ${fy("الإيرادات", ["23,670", "135,120", "262,680", "390,240", "517,800"])}${fy("النتيجة النقدية", ["−218,684", "−177,645", "−123,320", "−53,995", "15,329"], "strong")}</table>`);

  apx("risks", 4, "المخاطر التشغيلية واستجابتنا", `
    <table class="tbl compact"><tr><th style="width:32%">الخطر</th><th>الاستجابة</th></tr>
    ${[["قلة البلاغات في منطقة ما", "الفنادق أولًا؛ وترويج مركّز في البويرة والجزائر العاصمة وأدرار"], ["مطالبة كاذبة، أو منتحل عند التسليم", "سؤال يضعه المبلّغ؛ ترتيب المطالبات حسب الأدلة؛ موافقة المبلّغ؛ مطالبة معلّقة واحدة لكل شخص؛ والتحقق من الإثبات عند التسليم"], ["مطالب يعرض مالًا أكثر", "مبلغ مكافأة واحد لكل فئة، مخفي حتى الموافقة؛ عروض المال مرفوضة؛ ولا يُدفع إلا بعد التسليم"], ["بلاغات مزعجة أو مسيئة", "حذف من قِبل مشرف مع سبب مسجَّل؛ وزر للتبليغ قبل التجربة"], ["تعطّل خادم أو مورّد؛ فقدان بيانات", "خادم اختبار يمكنه تولي العمل؛ نسخ مشفّرة ليلية لدى مورّد ثانٍ، تُستعاد تجريبيًا كل شهر"], ["تأخر حساب التاجر", "كل الوظائف المجانية تستمر؛ والمؤسسان يتحملان تكاليف التشغيل"], ["قانون حماية المعطيات الشخصية", "تصريح لدى ANPDP قبل الإطلاق؛ واستضافة في الجزائر"], ["فريق صغير من شخصين", "تشغيل بأمر واحد وحزمة اختبارات آلية، ليتسلم مطوّر جديد العمل بسرعة"]].map(([a, b]) => `<tr><td class="strong">${a}</td><td>${b}</td></tr>`).join("")}</table>`);

  apx("phases", 1, "مراحل إنجاز المشروع", `<div class="ph-list">${[["التخطيط والبنية", "نطاق المشروع، نموذج البيانات، وبنية النظام"], ["المنصة الأساسية", "المصادقة، الواجهة متعددة اللغات، البلاغات، رفع الصور، التصفح والبحث"], ["محرك المطابقة", "تمثيلات النص والصور متعددة اللغات، المعالجة في الخلفية، استرجاع المرشحين، التقييم، التفسيرات، التنبيهات"], ["المطالبات والدفع", "المطالبات الموثَّقة، مكافأة من عثر على الغرض، الاقتراحات المدفوعة، لوحة الإدارة"], ["Sabtou Hotels", "السجلات الخاصة، طلبات النزلاء، المطابقة داخل الفندق، الإرجاع من الاستقبال أو عبر التوصيل"], ["التقييم والتسليم", "قياس النموذج الأولي، إعداد حزمة النشر، كتابة المذكرة"]].map(([t, d], i) => `<div class="ph-i"><span class="badge">${i + 1}</span><div><b>${t}</b><span>${d}</span></div></div>`).join("")}</div>`);

  apx("flow", 4, "الخدمة خطوة بخطوة: المنصة تعمل، والناس يقررون", `
    <div class="fl-row">${[["التبليغ", "المستخدمون يُبلّغون علنًا؛ وأغراض الفنادق تبقى في سجلات خاصة", 0], ["المطابقة الذكية", "تمثيل ومقارنة وتقييم في نحو 0.6 ثانية", 1], ["الاقتراحات", "مرتّبة مع الأسباب؛ ويُنبَّه الطرفان من 70 %", 1], ["المطالبة", "المطالب يجيب عن سؤال المبلّغ؛ والمبلّغ يقرر", 0], ["التسليم", "في المكتب أو في مكان عام؛ ويُغلق البلاغ كمسترجَع", 0]].map(([t, d, auto]) => `<div class="fl-b ${auto ? "auto" : ""}"><b>${t}</b><span>${d}</span></div>`).join(`<span class="fl-arrow">${I("arrow-right")}</span>`)}</div>
    <div class="grid2" style="margin-top:34px"><div class="card"><h3>المنصة تتولى العمل المتكرر</h3><ul class="small"><li>تُمثّل كل بلاغ وصوره</li><li>تبحث في الطرف الآخر وتقيّم المرشحين</li><li>تُنبّه، تعيد المهام الفاشلة، وتكتب سجل التدقيق</li></ul></div>
    <div class="card"><h3>الناس يتخذون القرارات</h3><ul class="small"><li>أصحاب الأغراض يحكمون على الاقتراحات</li><li>المبلّغون يقبلون كل مطالبة أو يرفضونها</li><li>الفريق يُشرف على البلاغات والحسابات والنزاعات</li></ul></div></div>`);

  apx("hotelscreens", 5, "Sabtou للفنادق كما بُنيت", `<div class="hs-row">${[["hotel-item", "غرض في السجل مع فئته من الذكاء الاصطناعي (88 %، من الصورة)"], ["hotel-form", "طلب النزيل: الإقامة مع رقم الحجز، والمكان"], ["hotel-poster", "ملصق QR، مطبوع بثلاث لغات"], ["hotel-track-ar", "النزيل يتابع الطرد، هنا بالعربية"]].map(([f, c]) => `<div class="hs-c">${shot(f)}<div class="caption">${c}</div></div>`).join("")}</div>`);

  // A number followed by a Latin unit ("1.2 GB", "24 ms", "2 × 8 GB") would be reordered by the
  // right-to-left text ("GB 1.2"): isolate it as left-to-right with invisible marks (LRI … PDI).
  // Marks, not tags, because the digit animations rewrite the text of these elements.
  const unit = /(\d[\d.,]*(?:\s?[×/]\s?\d[\d.,]*)*\s(?:ms|s|MB|GB|TB|vCPU)(?:\s?[×/]\s?\d[\d.,]*\s(?:ms|s|MB|GB|TB))?)(?![\w])/g;
  S.forEach((s) => { s.html = s.html.replace(unit, "\u2066$1\u2069"); });
  // Ranges ("0.861–0.949", "60–85") keep their left-to-right order, as the jury reads them.
  const range = /(?<![\d.,\u2066])(\d[\d.,]*–\d[\d.,]*)(?![\d.,])/g;
  // Word joiners (U+2060) around the dash keep a range on one line.
  S.forEach((s) => { s.html = s.html.replace(range, (m, r) => "\u2066" + r.replace("–", "\u2060–\u2060") + "\u2069"); });

  S.forEach((s, i) => { s.speaker = s.appendix ? "" : (i >= 11 && i <= 20 ? "H" : "A"); });
  window.SLIDES = S;
})();
