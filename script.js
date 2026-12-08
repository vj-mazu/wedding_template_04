(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const W = CONFIG.wedding;
  let lang = "en";

  /* ---------- hand-drawn timeline icons -------------------------------- */
  const leaf = (x, y, a, s = 1, c = "#5f7355") =>
    `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0Q7-6 15 0Q7 6 0 0Z" fill="${c}"/>`;
  const bloom = (x, y, r, c = "#d98d96", h = "#9c3f57") =>
    [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - r * .62}" rx="${r * .52}" ry="${r * .66}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join("") +
    `<circle cx="${x}" cy="${y}" r="${r * .34}" fill="${h}"/>`;
  const bow = (x, y, s = 1) =>
    `<g transform="translate(${x} ${y}) scale(${s})" fill="#d4838f"><path d="M0 0Q-13-10-15-1Q-13 8 0 0ZM0 0Q13-10 15-1Q13 8 0 0ZM-1 1l-9 15 5-2 2 4 5-16ZM1 1l9 15-5-2-2 4-5-16Z"/><circle r="3" fill="#b75d70"/></g>`;
  const art = {
    toast:
      `<g stroke="#8d7a55" stroke-width="1.2" fill="#f1dfa6"><path transform="rotate(-16 24 30)" d="M16 12h16q0 17-8 17t-8-17ZM24 29v17m-7 1h14"/><path transform="rotate(16 48 30)" d="M40 12h16q0 17-8 17t-8-17ZM48 29v17m-7 1h14"/></g>` +
      leaf(36, 44, 200, 1.1) + leaf(36, 44, -20, 1.1) + bow(36, 46) + bloom(14, 48, 6) + bloom(58, 49, 5),
    arch:
      `<path d="M16 58V28a20 20 0 0 1 40 0v30" fill="none" stroke="#8d7a55" stroke-width="2"/>` +
      [[16, 50, 250], [15, 38, 200], [18, 24, 230], [26, 13, 300], [38, 9, 20], [50, 14, 30], [55, 26, 100], [57, 40, 80], [56, 51, 130]].map(([x, y, a]) => leaf(x, y, a) + leaf(x, y, a + 130, .8, "#7d8c6a")).join("") +
      bloom(20, 20, 6, "#f3e7de", "#c98c8c") + bloom(35, 9, 7) + bloom(52, 19, 6, "#f3e7de", "#c98c8c") + bloom(16, 44, 5),
    cocktail:
      `<path d="M20 22h32L38 40v14m-9 2h18M34 40V22" fill="none" stroke="#8d7a55" stroke-width="1.3"/><path d="M24 27h24L36 40Z" fill="#d9694f"/><circle cx="50" cy="20" r="10" fill="#e8963c" stroke="#fbe0a8" stroke-width="2.5"/><path d="M50 12v16M42 20h16" stroke="#fbe0a8"/>` +
      leaf(22, 22, 200, 1.2) + leaf(24, 20, 260) + bloom(24, 24, 8, "#c9556a", "#7c2440") + leaf(40, 56, 200) + leaf(40, 56, -30),
    dinner:
      `<circle cx="36" cy="33" r="19" fill="#fbf8f2" stroke="#8d7a55" stroke-width="1.4"/><circle cx="36" cy="33" r="12" fill="none" stroke="#c9b98f"/><path d="M9 12v12q0 4 4 4v26M13 12v14M17 12v12q0 4-4 4M62 12q-8 8-4 24h4v18" fill="none" stroke="#8d7a55" stroke-width="1.6" stroke-linecap="round"/>` +
      leaf(36, 33, 205, 1.1) + leaf(36, 33, -25, 1.1) + bloom(36, 32, 6),
    cake:
      `<g fill="#f6ead8" stroke="#a98f68" stroke-width="1.1"><path d="M27 12h18v13H27ZM21 25h30v14H21ZM15 39h42v13H15Z"/><path d="M28 52l-5 8h26l-5-8" /></g><path d="M27 16q4 5 9 0t9 0M21 30q5 5 10 0t10 0 10 0" fill="none" stroke="#c98c8c"/>` +
      leaf(20, 40, 200) + leaf(46, 24, -40) + bloom(23, 38, 7) + bloom(46, 25, 5, "#c9556a", "#7c2440") + bloom(36, 10, 5),
    dance:
      `<circle cx="27" cy="12" r="5" fill="#5a4034"/><path d="M26 18q-7 8-3 14l-14 24q16 6 30 0l-9-24q4-8-1-14Z" fill="#fbf7f1" stroke="#b9a99a"/><circle cx="49" cy="10" r="5" fill="#3d322d"/><path d="M42 17h13l3 20-5 1v18h-4l-1-16-3 16h-4l2-20Z" fill="#3b4150"/><path d="M29 22q12 4 20 3M28 19l13-7" stroke="#d9a98c" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      bloom(14, 52, 4) + bloom(31, 55, 3),
    disco:
      `<path d="M36 3v11" stroke="#8d7a55"/><circle cx="36" cy="32" r="18" fill="#b9bfce"/><path d="M36 14v36M18 32h36M20 23h32M20 41h32M36 14q-20 18 0 36M36 14q20 18 0 36" fill="none" stroke="#f4f5fa" stroke-width="1"/><path d="M27 20h6v6h-6ZM42 34h6v6h-6Z" fill="#fff"/>` +
      bow(36, 52, 1.25) + `<path d="M10 20l2-5 2 5 5 2-5 2-2 5-2-5-5-2ZM60 40l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5Z" fill="#d7b45e"/>`,
    moon:
      `<path d="M42 9a20 20 0 1 0 14 31A17 17 0 0 1 42 9Z" fill="#e3bd6a" stroke="#b8923f"/><g fill="#b9c3d9"><circle cx="18" cy="46" r="9"/><circle cx="29" cy="43" r="11"/><circle cx="41" cy="49" r="8"/><path d="M12 48h36v8H14Z"/></g><path d="M14 14l2-5 2 5 5 2-5 2-2 5-2-5-5-2ZM58 18l1.5-4 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5Z" fill="#d7b45e"/>`,
  };

  const HEART = "M12 21C5 15.500 1 11.800 1 7.200 1 4 3.600 2 6.400 2c2.400 0 4.400 1.300 5.600 3.600C13.200 3.300 15.200 2 17.600 2 20.400 2 23 4 23 7.200c0 4.600-4 8.300-11 13.800Z";

  /* ---------- filigree frame + painted tile ---------------------------- */
  const sprigAt = (x, y, a, s) =>
    `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0Q5-8 14-5Q9 3 0 0Z" fill="#d9d5c8" fill-opacity=".25"/>`;
  (() => {
    let out = "";
    // rectangle with notched corners, doubled
    for (const [i, n] of [[20, 20], [27, 17]]) {
      const x1 = i, y1 = i + 6, x2 = 320 - i, y2 = 434 - i;
      out += `<path d="M${x1 + n} ${y1}H${x2 - n}Q${x2 - n} ${y1 + n} ${x2} ${y1 + n}V${y2 - n}Q${x2 - n} ${y2 - n} ${x2 - n} ${y2}H${x1 + n}Q${x1 + n} ${y2 - n} ${x1} ${y2 - n}V${y1 + n}Q${x1 + n} ${y1 + n} ${x1 + n} ${y1}Z"/>`;
    }
    // leafy vines on the sides
    for (const [x, dir] of [[13, -1], [307, 1]]) {
      for (const [from, to] of [[200, 52], [240, 388]]) {
        out += `<path d="M${x} ${from}Q${x + dir * 9} ${(from + to) / 2} ${x} ${to}q${-dir * 2} ${to > from ? 12 : -12} ${-dir * 12} ${to > from ? 8 : -8}"/>`;
        for (let k = 1; k < 8; k++) {
          const t = k / 8, y = from + (to - from) * t, px = x + dir * 18 * t * (1 - t);
          const up = to > from ? 60 : -60;
          out += sprigAt(px, y, dir > 0 ? up * .7 : 180 - up * .7, 1) + sprigAt(px, y + 7, dir > 0 ? 180 - up : up, .8);
        }
      }
    }
    // bows with trailing leaves, top and bottom
    for (const [y, f] of [[26, 1], [414, -1]]) {
      out += `<g transform="translate(160 ${y}) scale(1 ${f})"><path d="M0 0C-14-15-30-12-26-1S-8 6 0 0C14-15 30-12 26-1S8 6 0 0M-2 2Q-8 12-20 16M2 2Q8 12 20 16"/><circle r="2.600"/><path d="M-30 1Q-55-10-82 0M30 1Q55-10 82 0"/>`;
      for (let k = 0; k < 5; k++) {
        const x = 38 + k * 10, yy = -4 + Math.abs(k - 2) * 1.2;
        out += sprigAt(x, yy, -35, .75) + sprigAt(x, yy, 30, .65) + sprigAt(-x, yy, 215, .75) + sprigAt(-x, yy, 150, .65);
      }
      out += `</g>`;
    }
    $("#filigree").innerHTML = out;

    let tile = `<rect x="2" y="2" width="296" height="88" fill="#f4ecdc" stroke="#b58a47" stroke-width="3"/><rect x="8" y="8" width="284" height="76" fill="none" stroke="#b58a47"/>` +
      `<path d="M16 52C46 14 76 20 104 46S164 78 196 46 254 18 284 40" fill="none" stroke="#3f6e8c" stroke-width="2.200"/>`;
    [[36, 40, -130], [60, 27, -50], [88, 34, 80], [122, 58, -110], [150, 64, 60], [180, 58, -70], [214, 32, -120], [244, 27, 70], [270, 33, -40]].forEach(([x, y, a], i) => {
      tile += leaf(x, y, a, 1.1, i % 2 ? "#4d7a54" : "#3f6e8c");
    });
    [[34, 62, 13], [74, 54, 10], [106, 28, 12], [140, 45, 9], [168, 34, 13], [196, 66, 11], [228, 53, 10], [258, 50, 14], [128, 22, 6], [62, 70, 6], [232, 72, 6]].forEach(([x, y, r]) => {
      tile += bloom(x, y, r, r > 8 ? "#b84a38" : "#cf7a52", "#e8b24a");
    });
    $("#tile").innerHTML = tile;
  })();

  /* ---------- content -------------------------------------------------- */
  const start = new Date(W.start);
  const [yy, mm, dd] = W.start.slice(0, 10).split("-").map(Number);

  $("#bride").textContent = CONFIG.bride;
  $("#groom").textContent = CONFIG.groom;
  $("#day-num").textContent = dd;
  $("#year").textContent = yy;
  $("#location").textContent = W.location;
  $("#venue").textContent = W.venue;
  $("#locality").textContent = W.locality;
  $("#cer-time").textContent = W.ceremonyTime;
  $("#footer-names").textContent = `${CONFIG.bride} & ${CONFIG.groom}`;
  document.title = `${CONFIG.bride} & ${CONFIG.groom} — Wedding Invitation`;
  $("#map").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(W.map)}`;

  $("#strip").innerHTML = [-2, -1, 0, 1, 2].map((o) => {
    const d = new Date(Date.UTC(yy, mm - 1, dd + o)).getUTCDate();
    return o ? `<span>${d}</span>` : `<span class="heart"><svg viewBox="0 0 24 23"><path d="${HEART}"/></svg><b>${d}</b></span>`;
  }).join("");

  $("#couple-photo").src = CONFIG.photos.couple;
  $("#gallery").innerHTML = CONFIG.photos.gallery
    .map((src) => `<figure class="reveal"><img src="${src}" alt="" loading="lazy"></figure>`)
    .join("");

  const stamp = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding//EN", "BEGIN:VEVENT",
    `UID:${stamp(start)}@wedding`, `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(new Date(+start + W.hours * 36e5))}`,
    `SUMMARY:${CONFIG.bride} & ${CONFIG.groom} - Wedding`, `LOCATION:${W.venue}\\, ${W.location.replace(/,/g, "\\,")}`,
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  $("#ics").href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      io.unobserve(e.target);
    });
  }, { threshold: .12 });

  const setLang = (next) => {
    lang = next;
    const t = CONFIG.copy[lang];
    document.documentElement.lang = lang;
    $$("[data-t]").forEach((el) => (el.textContent = t[el.dataset.t]));
    $$("[data-ph]").forEach((el) => {
      el.placeholder = t[el.dataset.ph];
      el.setAttribute("aria-label", t[el.dataset.ph]);
    });
    const seen = $$("#story p.in").length > 0;
    $("#story").innerHTML = t.story.map((p) => `<p${seen ? ' class="in"' : ""}>${p}</p>`).join("");
    $("#signature").textContent = `${CONFIG.bride} ${t.and} ${CONFIG.groom}`;
    const shown = $$(".timeline li.in").length > 0;
    $("#timeline").innerHTML = CONFIG.timeline.map((e) => `
      <li${shown ? ' class="in"' : ""}>
        <svg class="mark" viewBox="0 0 24 23" aria-hidden="true"><path d="${HEART}"/></svg>
        <div class="t-text"><time>${e.time.replace(":", " · ")}</time><p>${e[lang] || e.en}</p></div>
        <div class="t-icon" aria-hidden="true"><svg viewBox="0 0 72 64">${art[e.icon] || art.toast}</svg></div>
      </li>`).join("");
    $$(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
    $$("#story p:not(.in), .timeline li:not(.in)").forEach((el) => io.observe(el));
  };
  setLang(lang);
  $$(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $$(".reveal").forEach((el) => io.observe(el));

  /* ---------- countdown ------------------------------------------------ */
  const tick = () => {
    const s = Math.max(0, Math.floor((start - Date.now()) / 1000));
    $("#cd-d").textContent = Math.floor(s / 86400);
    $("#cd-h").textContent = Math.floor(s / 3600) % 24;
    $("#cd-m").textContent = Math.floor(s / 60) % 60;
    $("#cd-s").textContent = s % 60;
  };
  tick();
  setInterval(tick, 1000);

  /* ---------- envelope + music ----------------------------------------- */
  const gate = $("#gate");
  const music = $("#music");
  const sound = $("#sound");
  const playing = (on) => {
    sound.classList.toggle("playing", on);
    sound.setAttribute("aria-pressed", String(on));
  };
  const play = () => {
    music.volume = .5;
    music.play().then(() => playing(true)).catch(() => playing(false));
  };
  sound.addEventListener("click", () => {
    if (music.paused) return play();
    music.pause();
    playing(false);
  });

  let timers = [];
  const openGate = () => {
    if (gate.classList.contains("open")) return;
    gate.classList.add("open");
    play();
    timers = [
      setTimeout(() => document.body.classList.remove("locked"), 1900),
      setTimeout(() => gate.classList.add("gone"), 3100),
    ];
  };
  gate.addEventListener("click", openGate); // the bow button's click bubbles here

  $("#replay").addEventListener("click", () => {
    timers.forEach(clearTimeout);
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.classList.add("locked");
    // close the envelope at once; the transitions are only meant for opening
    gate.classList.add("instant");
    gate.classList.remove("gone", "open");
    gate.offsetWidth; // apply before transitions come back
    gate.classList.remove("instant");
  });

  if (new URLSearchParams(location.search).has("open")) {
    gate.classList.add("open", "gone");
    document.body.classList.remove("locked");
  }

  /* ---------- rsvp ------------------------------------------------------ */
  const form = $("#form");
  const done = $("#done");
  const KEY = "template7_rsvp";
  const showDone = (name) => {
    $("#done-name").textContent = name;
    form.hidden = true;
    done.hidden = false;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#f-name").value.trim();
    if (!name) return $("#f-name").focus();
    const yes = form.elements.attend.value === "yes";
    const guests = $("#f-guests").value;
    const note = $("#f-note").value.trim();
    try { localStorage.setItem(KEY, JSON.stringify({ name, yes, guests, note })); } catch (_) {}
    showDone(name);
    if (CONFIG.rsvpWhatsApp) {
      const msg = `RSVP: ${name} - ${yes ? `attending (${guests})` : "not attending"}${note ? `. ${note}` : ""}`;
      window.open(`https://wa.me/${CONFIG.rsvpWhatsApp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    }
  });
  $("#change").addEventListener("click", () => {
    done.hidden = true;
    form.hidden = false;
  });
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved) showDone(saved.name);
  } catch (_) {}
})();
