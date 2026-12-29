// Field-book clock: Manila time against the visitor's own, plus the one-time check-mark draw.
(() => {
  const el = document.querySelector("[data-clock]");
  if (el) {
    const fmt = (tz) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const manila = fmt("Asia/Manila");
    const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const local = fmt(localZone);
    const city = (localZone.split("/").pop() || "").replace(/_/g, " ");
    const offsetMinutes = (tz, d) => {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" }).formatToParts(d);
      const m = /GMT([+-])(\d{2}):?(\d{2})?/.exec(parts.find((p) => p.type === "timeZoneName")?.value || "");
      return m ? (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3] || 0)) : 0;
    };
    const render = () => {
      const now = new Date();
      const head = document.createElement("b");
      head.textContent = `${manila.format(now)} in Manila`;
      const diff = (offsetMinutes(localZone, now) - offsetMinutes("Asia/Manila", now)) / 60;
      let line;
      if (diff === 0) line = "Same time zone as you. Open to remote roles.";
      else {
        const hours = Math.abs(diff);
        const rel = `${hours} ${hours === 1 ? "hour" : "hours"} ${diff > 0 ? "ahead of" : "behind"} Manila`;
        line = `${local.format(now)} for you in ${city}, ${rel}. Open to remote roles.`;
      }
      el.replaceChildren(head, document.createTextNode(line));
    };
    render();
    setInterval(render, 30000);
  }

  const log = document.querySelector(".log");
  if (log && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { log.classList.add("drawn"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(log);
  } else if (log) {
    log.classList.add("drawn");
  }
})();
