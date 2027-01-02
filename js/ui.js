(function () {
  const cfg = window.SS_CONFIG || {};
  const brand = cfg.brand || {};
  const routes = cfg.routes || {
    home: "index.html",
    teachers: "teachers.html",
    student: "student.html",
    parent: "parent.html",
    tests: "tests.html",
    notes: "notes.html",
    lectures: "lectures.html",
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

  function classLabel(code) {
    const map = {
      CLASS_5: "Class 5",
      CLASS_6: "Class 6",
      CLASS_7: "Class 7",
      CLASS_8: "Class 8",
      CLASS_9: "Class 9",
      CLASS_10: "Class 10",
      CLASS_11: "Class 11",
      CLASS_12: "Class 12",
      COMPETITIVE: "Competitive",
      ALL: "All Classes"
    };
    return map[String(code || "").toUpperCase()] || esc(code || "General");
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
    // Block folder URLs so students cannot browse sibling files
    if (/\/folders\//i.test(url)) return "";
    return url;
  }

  function navLinks(opts) {
    const adminOnly = Boolean(opts && opts.adminOnly);
    if (adminOnly) {
      return [
        { label: "Home", href: routes.home },
        { label: "Teachers", href: routes.teachers },
        { label: "Student Portal", href: routes.student },
        { label: "Parent Portal", href: routes.parent }
      ];
    }
    return [
      { label: "Home", href: routes.home },
      { label: "Teachers", href: routes.teachers },
      { label: "Lectures", href: routes.lectures },
      { label: "Notes", href: routes.notes },
      { label: "Tests", href: routes.tests },
      { label: "Student", href: routes.student },
      { label: "Parent", href: routes.parent }
    ];
  }

  function nav(activePage, opts) {
    const links = navLinks(opts);
    const desktopItems = links.map(l => {
      const isActive = l.href === activePage;
      const cls = isActive
        ? "px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs"
        : "px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/80 text-xs transition";
      return `<a href="${esc(l.href)}" class="${cls}">${esc(l.label)}</a>`;
    }).join("");

    const drawerItems = links.map(l =>
      `<a href="${esc(l.href)}" class="block px-3 py-2.5 rounded-xl text-sm text-slate-200 hover:bg-slate-800">${esc(l.label)}</a>`
    ).join("");

    return `
      <header class="sticky top-0 z-40 bg-[#07090F]/90 backdrop-blur border-b border-slate-800/80">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="${esc(routes.home)}" class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 font-black flex items-center justify-center text-sm">SS</span>
            <div>
              <div class="text-sm font-bold text-white leading-tight">${esc(brand.name || "S.S. Shikshalaya")}</div>
              <div class="text-[11px] text-slate-400 leading-tight">${esc(brand.tagline || "Multi-Teacher Learning Portal")}</div>
            </div>
          </a>
          <nav class="hidden md:flex items-center gap-1">${desktopItems}</nav>
          <button type="button" aria-label="Open menu" onclick="SS_UI.toggleDrawer(true)" class="md:hidden px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm">&#9776;</button>
        </div>
      </header>
      <div id="ss-drawer" class="fixed inset-0 z-50 hidden">
        <div class="fixed inset-0 bg-black/70" onclick="SS_UI.toggleDrawer(false)"></div>
        <aside class="relative ml-auto w-72 max-w-[85vw] h-full bg-[#0F1420] border-l border-slate-800 p-4 flex flex-col justify-between">
          <div class="space-y-2">
            <div class="flex items-center justify-between pb-3 border-b border-slate-800">
              <span class="font-bold text-white text-sm">${esc(brand.name || "S.S. Shikshalaya")}</span>
              <button type="button" onclick="SS_UI.toggleDrawer(false)" class="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs">Close</button>
            </div>
            ${drawerItems}
          </div>
          <div class="text-[11px] text-slate-400 pt-3 border-t border-slate-800">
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
      <footer class="border-t border-slate-800/80 bg-[#07090F] mt-16">
        <div class="max-w-7xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <div class="font-semibold text-slate-200">${esc(brand.name || "S.S. Shikshalaya")}</div>
            <div>${esc(brand.founder || "Saurav Jain")} (${esc(brand.founderRole || "Founder")}) &middot; Email: ${esc(brand.email || "s.s.shikshalaya@gmail.com")}</div>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="${esc(routes.teachers)}" class="hover:text-white">Teachers</a>
            <a href="#inquiry-form" class="hover:text-white">Free Demo</a>
            <a href="#register-form" class="hover:text-white">Register</a>
            <a href="#teach-with-us" class="hover:text-white">Teach With Us</a>
            <a href="${esc(waHref)}" target="_blank" rel="noopener" class="hover:text-white">WhatsApp</a>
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
    classLabel,
    isSafeExternalUrl,
    safeDriveFileLink,
    nav,
    toggleDrawer,
    footer,
    api
  };
})();
