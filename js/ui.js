window.SS_UI = {
  _deferredInstall: null,

  esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[m]));
  },

  badge(access) {
    const paid = String(access || "").toUpperCase() === "PAID";
    return paid
      ? '<span class="px-2 py-0.5 text-[11px] font-bold rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">PAID</span>'
      : '<span class="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">FREE</span>';
  },

  classBadge(cls) {
    const c = String(cls || "ALL").toUpperCase();
    if (c === "CLASS_9") return '<span class="px-2 py-0.5 text-[11px] font-mono font-bold rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">Class 9</span>';
    if (c === "CLASS_10") return '<span class="px-2 py-0.5 text-[11px] font-mono font-bold rounded bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">Class 10</span>';
    return '<span class="px-2 py-0.5 text-[11px] font-mono font-bold rounded bg-slate-800 text-slate-300 border border-slate-700">All</span>';
  },

  getStudentSession() {
    const key = (window.SS_CONFIG && window.SS_CONFIG.sessionKeys && window.SS_CONFIG.sessionKeys.student) || "ss_student_session_v2";
    try {
      return JSON.parse(localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  },

  setStudentSession(session) {
    const key = (window.SS_CONFIG && window.SS_CONFIG.sessionKeys && window.SS_CONFIG.sessionKeys.student) || "ss_student_session_v2";
    localStorage.setItem(key, JSON.stringify(session));
  },

  clearStudentSession() {
    const key = (window.SS_CONFIG && window.SS_CONFIG.sessionKeys && window.SS_CONFIG.sessionKeys.student) || "ss_student_session_v2";
    localStorage.removeItem(key);
  },

  nav(active, opts = {}) {
    const isAdminPage = Boolean(opts.adminOnly);
    const session = this.getStudentSession();
    const items = isAdminPage
      ? [
          ["admin.html", "Admin Console"],
          ["index.html", "Public Preview"]
        ]
      : [
          ["index.html", "Home"],
          ["courses.html", "Courses & Batches"],
          ["lectures.html", "Lectures"],
          ["notes.html", "Notes"],
          ["tests.html", "Tests & DPP"],
          ["updates.html", "Posts & Reels"],
          ["notifications.html", "Notices"],
          ["student.html", session ? "Batch Hub" : "Student Login"],
          ["parent.html", "Parent Portal"]
        ];

    const cfg = window.SS_CONFIG || {};
    return `
      <header class="sticky top-0 z-50 bg-[#07090F]/95 backdrop-blur border-b border-slate-800">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <button type="button" onclick="SS_UI.toggleDrawer(true)" aria-label="Open menu"
              class="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-white text-lg font-bold hover:border-amber-500/60">
              ☰
            </button>
            <a href="${isAdminPage ? "admin.html" : "index.html"}" class="flex items-center gap-2.5 shrink-0">
              <span class="w-9 h-9 rounded-lg bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center">SS</span>
              <span class="font-bold text-white">${this.esc(cfg.brand || "S.S. Shikshalaya")}</span>
            </a>
          </div>
          <nav class="hidden xl:flex items-center gap-4 text-xs font-medium text-slate-300">
            ${items.map(([href, label]) =>
              `<a href="${href}" class="${active === href ? "text-amber-400 font-bold" : "hover:text-white"}">${label}</a>`
            ).join("")}
          </nav>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" id="ss-install-btn" onclick="SS_UI.installApp()"
              class="hidden px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
              Install App
            </button>
            <a href="mailto:${this.esc(cfg.recommendedEmail || "s.s.shikshalaya@gmail.com")}"
              class="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold">
              Email (Recommended)
            </a>
          </div>
        </div>
      </header>

      <div id="ss-drawer-backdrop" onclick="SS_UI.toggleDrawer(false)" class="fixed inset-0 z-50 bg-black/75 hidden"></div>
      <aside id="ss-drawer" class="fixed top-0 left-0 bottom-0 z-50 w-80 max-w-[85vw] bg-[#0F1420] border-r border-slate-800 p-5 -translate-x-full transition-transform duration-200 flex flex-col justify-between overflow-y-auto">
        <div>
          <div class="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <div class="font-bold text-white">${this.esc(cfg.brand || "S.S. Shikshalaya")}</div>
              <div class="text-[11px] text-slate-400">${isAdminPage ? "Private Admin Drawer" : (session ? `${this.esc(session.name || session.student_id)} • ${this.esc(session.batch_id || session.primary_class || "")}` : "Student & Parent Menu")}</div>
            </div>
            <button type="button" onclick="SS_UI.toggleDrawer(false)" aria-label="Close menu" class="w-8 h-8 rounded-lg bg-slate-900 text-slate-300 hover:text-white">✕</button>
          </div>
          <div class="mt-4 space-y-1.5">
            ${items.map(([href, label]) =>
              `<a href="${href}" class="block px-3.5 py-2.5 rounded-xl text-sm font-medium ${active === href ? "bg-amber-500/15 text-amber-300 border border-amber-500/30" : "text-slate-200 hover:bg-slate-900"}">${label}</a>`
            ).join("")}
          </div>
        </div>
        <div class="pt-4 mt-6 border-t border-slate-800 text-xs text-slate-400 space-y-2.5">
          <button type="button" onclick="SS_UI.installApp()" class="w-full py-2.5 rounded-xl bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 font-bold">
            Download / Install App
          </button>
          <a href="mailto:${this.esc(cfg.recommendedEmail || "")}" class="block text-amber-400 font-semibold">Email (Recommended): ${this.esc(cfg.recommendedEmail || "")}</a>
          <a href="https://wa.me/${this.esc(cfg.whatsapp || "")}" target="_blank" class="block hover:text-white">WhatsApp Help</a>
        </div>
      </aside>`;
  },

  toggleDrawer(open) {
    const d = document.getElementById("ss-drawer");
    const b = document.getElementById("ss-drawer-backdrop");
    if (!d || !b) return;
    if (open) {
      b.classList.remove("hidden");
      requestAnimationFrame(() => d.classList.remove("-translate-x-full"));
    } else {
      d.classList.add("-translate-x-full");
      setTimeout(() => b.classList.add("hidden"), 180);
    }
  },

  footer(opts = {}) {
    const cfg = window.SS_CONFIG || {};
    const s = cfg.socials || {};
    const fb = s.facebook === "COMING_SOON"
      ? '<span class="text-slate-600">Facebook (Coming Soon)</span>'
      : `<a href="${this.esc(s.facebook)}" target="_blank" class="hover:text-white">Facebook</a>`;
    const tg = s.telegram === "COMING_SOON"
      ? '<span class="text-slate-600">Telegram (Coming Soon)</span>'
      : `<a href="${this.esc(s.telegram)}" target="_blank" class="hover:text-white">Telegram</a>`;
    return `
      <footer class="border-t border-slate-800 bg-[#07090F] mt-16 py-8 text-xs text-slate-400">
        <div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="text-white font-semibold">${this.esc(cfg.brand || "S.S. Shikshalaya")}</div>
            <div>${this.esc(cfg.founder || "")}</div>
            <div class="text-[11px] text-slate-500 mt-0.5">${this.esc(cfg.offlineHub || "")}</div>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="mailto:${this.esc(cfg.recommendedEmail || "")}" class="text-amber-400 font-semibold">Mail (Recommended)</a>
            <a href="https://wa.me/${this.esc(cfg.whatsapp || "")}" target="_blank" class="hover:text-white">WhatsApp</a>
            <a href="${this.esc(s.instagram || "#")}" target="_blank" class="hover:text-white">Instagram</a>
            <a href="${this.esc(s.youtube || "#")}" target="_blank" class="hover:text-white">YouTube</a>
            ${fb}
            ${tg}
            ${opts.showAdminLink ? '<a href="admin.html" class="text-slate-500 hover:text-slate-300">Admin</a>' : ""}
          </div>
        </div>
      </footer>`;
  },

  async installApp() {
    if (this._deferredInstall) {
      this._deferredInstall.prompt();
      await this._deferredInstall.userChoice.catch(() => {});
      this._deferredInstall = null;
      return;
    }
    alert("To install: open this site in Chrome/Edge and choose 'Install app' or 'Add to Home screen' from the browser menu.");
  },

  async api(payload) {
    const url = (window.SS_CONFIG && window.SS_CONFIG.apiUrl) || "";
    if (!url) throw new Error("API URL not configured.");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    return res.json();
  }
};

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  window.SS_UI._deferredInstall = e;
  const btn = document.getElementById("ss-install-btn");
  if (btn) btn.classList.remove("hidden");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
