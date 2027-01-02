(function () {
  const cfg = window.SS_CONFIG || {};
  const brand = cfg.brand || {};
  const routes = cfg.routes || {
    home: "index.html",
    courses: "courses.html",
    teachers: "teachers.html",
    lectures: "lectures.html",
    notes: "notes.html",
    tests: "tests.html",
    profile: "profile.html",
    register: "register.html",
    legal: "legal.html",
    student: "student.html",
    parent: "parent.html",
    admin: "admin.html"
  };

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeExternalUrl(url) {
    const s = String(url || "").trim();
    if (!s) return false;
    try {
      const u = new URL(s);
      return u.protocol === "https:" || u.protocol === "http:";
    } catch (_) {
      return false;
    }
  }

  function safeDriveFileLink(url) {
    if (!isSafeExternalUrl(url)) return "";
    if (/\/folders\//i.test(url)) return "";
    return url;
  }

  function navLinks(opts) {
    if (opts && opts.adminOnly) {
      return [
        { label: "Home", href: routes.home },
        { label: "Courses", href: routes.courses },
        { label: "Teachers", href: routes.teachers },
        { label: "Profile", href: routes.profile },
        { label: "Parent", href: routes.parent }
      ];
    }
    return [
      { label: "Home", href: routes.home },
      { label: "Courses", href: routes.courses },
      { label: "Teachers", href: routes.teachers },
      { label: "Lectures", href: routes.lectures },
      { label: "Notes", href: routes.notes },
      { label: "Tests", href: routes.tests },
      { label: "Profile", href: routes.profile },
      { label: "Register", href: routes.register },
      { label: "Parent", href: routes.parent }
    ];
  }

  function nav(activePage, opts) {
    const links = navLinks(opts);
    const desktopItems = links.map(l => {
      const isActive = l.href === activePage;
      const cls = isActive
        ? "px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
        : "px-3 py-1.5 rounded-lg text-slate-700 hover:text-slate-950 hover:bg-slate-100 text-xs font-medium transition";
      return `<a href="${esc(l.href)}" class="${cls}">${esc(l.label)}</a>`;
    }).join("");

    const drawerItems = links.map(l =>
      `<a href="${esc(l.href)}" class="block px-3 py-2.5 rounded-xl text-sm text-slate-800 hover:bg-slate-100">${esc(l.label)}</a>`
    ).join("");

    return `
      <header class="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="${esc(routes.home)}" class="flex items-center gap-2.5 min-w-0">
            <span class="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm shrink-0">SS</span>
            <div class="min-w-0">
              <div class="text-sm font-bold text-slate-900 leading-tight truncate">${esc(brand.name || "S.S. Shikshalaya")}</div>
              <div class="text-[11px] text-slate-500 leading-tight truncate">${esc(brand.tagline || "Strong basics today, confident results tomorrow")}</div>
            </div>
          </a>
          <nav class="hidden lg:flex items-center gap-1">${desktopItems}</nav>
          <button type="button" aria-label="Open menu" onclick="SS_UI.toggleDrawer(true)" class="lg:hidden px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 text-sm">&#9776;</button>
        </div>
      </header>
      <div id="ss-drawer" class="fixed inset-0 z-50 hidden">
        <div class="fixed inset-0 bg-slate-900/40" onclick="SS_UI.toggleDrawer(false)"></div>
        <aside class="relative ml-auto w-72 max-w-[85vw] h-full bg-white border-l border-slate-200 p-4 flex flex-col justify-between">
          <div class="space-y-1 overflow-y-auto">
            <div class="flex items-center justify-between pb-3 border-b border-slate-200">
              <span class="font-bold text-slate-900 text-sm">${esc(brand.name || "S.S. Shikshalaya")}</span>
              <button type="button" onclick="SS_UI.toggleDrawer(false)" class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs">Close</button>
            </div>
            ${drawerItems}
          </div>
          <div class="text-[11px] text-slate-500 pt-3 border-t border-slate-200">
            Contact: ${esc(brand.email || "s.s.shikshalaya@gmail.com")}
          </div>
        </aside>
      </div>
    `;
  }

  function toggleDrawer(open) {
    const el = document.getElementById("ss-drawer");
    if (!el) return;
    el.classList.toggle("hidden", !open);
  }

  function footer() {
    const wa = String(brand.whatsapp || "").replace(/\D/g, "");
    const waHref = wa ? `https://wa.me/${wa}` : "#";
    return `
      <footer class="border-t border-slate-200 bg-slate-50 mt-16">
        <div class="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            <div class="font-bold text-slate-900">${esc(brand.name || "S.S. Shikshalaya")}</div>
            <div>${esc(brand.founder || "Saurav Jain")} (${esc(brand.founderRole || "Founder")}) &middot; ${esc(brand.email || "s.s.shikshalaya@gmail.com")}</div>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="${esc(routes.courses)}" class="hover:text-slate-950">Courses</a>
            <a href="${esc(routes.register)}" class="hover:text-slate-950">Register</a>
            <a href="${esc(routes.teachers)}" class="hover:text-slate-950">Teachers</a>
            <a href="${esc(routes.legal)}#terms" class="hover:text-slate-950">Terms</a>
            <a href="${esc(routes.legal)}#privacy" class="hover:text-slate-950">Privacy</a>
            <a href="${esc(routes.legal)}#refund" class="hover:text-slate-950">Refund Policy</a>
            <a href="${esc(waHref)}" target="_blank" rel="noopener" class="hover:text-slate-950">WhatsApp</a>
          </div>
        </div>
      </footer>
    `;
  }

  async function api(payload) {
    const url = cfg.apiUrl;
    if (!url || url.indexOf("REPLACE_WITH_YOUR_DEPLOYMENT_ID") !== -1) {
      throw new Error("Configure a valid Apps Script /exec URL in js/config.js.");
    }
    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload || {})
    });
    const text = await resp.text();
    try {
      return JSON.parse(text);
    } catch (_) {
      return { ok: false, error: "Invalid response from API." };
    }
  }

  window.SS_UI = {
    esc,
    isSafeExternalUrl,
    safeDriveFileLink,
    nav,
    toggleDrawer,
    footer,
    api
  };
})();
