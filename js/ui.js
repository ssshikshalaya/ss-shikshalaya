window.SS_UI = {
  esc(v) {
    return String(v ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  },
  badge(access) {
    const paid = String(access || "").toUpperCase() === "PAID";
    return paid
      ? '<span class="px-2 py-0.5 text-[11px] font-bold rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">PAID</span>'
      : '<span class="px-2 py-0.5 text-[11px] font-bold rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">FREE</span>';
  },
  nav(active) {
    const items = [
      ["index.html", "Home"],
      ["courses.html", "Courses"],
      ["notifications.html", "Notices"],
      ["updates.html", "Posts & Reels"],
      ["lectures.html", "Lectures"],
      ["notes.html", "Notes"],
      ["tests.html", "Tests"],
      ["student.html", "Student"],
      ["parent.html", "Parent"],
      ["admin.html", "Admin"]
    ];
    const cfg = window.SS_CONFIG || {};
    return `
      <header class="sticky top-0 z-50 bg-[#07090F]/90 backdrop-blur border-b border-slate-800">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="index.html" class="flex items-center gap-2.5 shrink-0">
            <span class="w-9 h-9 rounded-lg bg-amber-500 text-slate-950 font-extrabold flex items-center justify-center">SS</span>
            <span class="font-bold text-white">${this.esc(cfg.brand || "S.S. Shikshalaya")}</span>
          </a>
          <nav class="hidden lg:flex items-center gap-4 text-xs font-medium text-slate-300 overflow-x-auto">
            ${items.map(([href, label]) => `<a href="${href}" class="${active === href ? "text-amber-400 font-bold" : "hover:text-white"}">${label}</a>`).join("")}
          </nav>
          <a href="mailto:${this.esc(cfg.recommendedEmail || "s.s.shikshalaya@gmail.com")}" class="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold shrink-0">Email (Recommended)</a>
        </div>
      </header>`;
  },
  footer() {
    const cfg = window.SS_CONFIG || {};
    const s = cfg.socials || {};
    const fb = s.facebook === "COMING_SOON" ? '<span class="text-slate-600">Facebook (Coming Soon)</span>' : `<a href="${this.esc(s.facebook)}" target="_blank" class="hover:text-white">Facebook</a>`;
    const tg = s.telegram === "COMING_SOON" ? '<span class="text-slate-600">Telegram (Coming Soon)</span>' : `<a href="${this.esc(s.telegram)}" target="_blank" class="hover:text-white">Telegram</a>`;
    return `
      <footer class="border-t border-slate-800 bg-[#07090F] mt-16 py-8 text-xs text-slate-400">
        <div class="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="text-white font-semibold">${this.esc(cfg.brand || "S.S. Shikshalaya")}</div>
            <div>${this.esc(cfg.founder || "")}</div>
          </div>
          <div class="flex flex-wrap items-center gap-4">
            <a href="mailto:${this.esc(cfg.recommendedEmail || "")}" class="text-amber-400 font-semibold">Mail (Recommended)</a>
            <a href="https://wa.me/${this.esc(cfg.whatsapp || "")}" target="_blank" class="hover:text-white">WhatsApp</a>
            <a href="${this.esc(s.instagram || "#")}" target="_blank" class="hover:text-white">Instagram</a>
            <a href="${this.esc(s.youtube || "#")}" target="_blank" class="hover:text-white">YouTube</a>
            ${fb}
            ${tg}
          </div>
        </div>
      </footer>`;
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
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}
