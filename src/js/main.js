/* =====================================================================
   main.js
   ===================================================================== */
import { SITE, HERO_VIDEO, CATEGORIES, PROJECTS, TESTIMONIALS, SOFTWARE, PLANS, TERMS } from "./projects.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = t => String(t).replace(/[&<>"']/g, c => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}[c]));

const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4l14 8-14 8z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
const ICON_FULLSCREEN = `
<svg viewBox="0 0 24 24">
  <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3M21 16v3a2 2 0 0 1-2 2h-3"/>
</svg>`;
const ICON_VOLUME = `
<svg viewBox="0 0 24 24">
  <path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>
</svg>`;
const ICON_MUTE = `
<svg viewBox="0 0 24 24">
  <path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/>
</svg>`;

let currentProjectIndex = 0;
let activeModalType = "project";
let activeCat = "All";
let lastFocus;

/* ---------- Site-wide text, packages & terms ---------- */
function renderSite() {
  $$("[data-brand]").forEach(e => { e.textContent = SITE.name; });
  $$("[data-titleline]").forEach(e => { e.textContent = SITE.titleLine; });
  $$("[data-tagline]").forEach(e => { e.textContent = SITE.tagline; });

  const links = Object.entries(SITE.socials || {})
    .filter(([, u]) => u)
    .map(([n, u]) => `<a class="social" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`)
    .join("");
  $$("[data-socials]").forEach(e => { e.innerHTML = links; });

  const portrait = $("#portrait");
  if (portrait && SITE.photo) portrait.src = SITE.photo;

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const items = [
    [`mailto:${SITE.email}`, SITE.email],
    [`https://wa.me/${SITE.whatsapp}`, `WhatsApp ${SITE.phone}`],
    ...Object.entries(SITE.socials || {}).filter(([, u]) => u).map(([n, u]) => [u, n])
  ];
  const contactList = $("#contact-list");
  if (contactList) {
    contactList.innerHTML = items.map(([h, t]) =>
      `<li><a href="${esc(h)}" ${h.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${esc(t)}</a></li>`
    ).join("");
  }

  const softwareEl = $("#software");
  if (softwareEl) {
    softwareEl.innerHTML = (SOFTWARE || []).map(s => `<span>${esc(s)}</span>`).join("");
  }

  renderPackagesAndTerms();
}

function renderPackagesAndTerms() {
  const pkgWrap = $("#packages-wrap");
  const planSel = $("#planSel");

  if (pkgWrap && Array.isArray(PLANS)) {
    pkgWrap.innerHTML = PLANS.map(group => `
      <div class="pkg-group">
        <div class="pkg-head">
          <h3>${esc(group.g)}</h3>
          <p class="pkg-sub">${esc(group.s)}</p>
        </div>
        <div class="pkg-grid">
          ${(group.items || []).map(item => `
            <article class="pkg-card">
              <h4>${esc(item.n)}</h4>
              <p class="meta">${esc(item.m)}</p>
              <p class="pkg-desc">${esc(item.d)}</p>
              <div class="pkg-price">&#8377;${esc(item.p)}${item.pm ? " <small>/ month</small>" : ""}</div>
              <button class="btn pkg-btn" type="button" data-quote data-plan="${esc(item.n)}">
                Get a custom quote
              </button>
            </article>
          `).join("")}
        </div>
      </div>
    `).join("");
  }

  if (planSel && Array.isArray(PLANS)) {
    const existing = new Set([...planSel.options].map(o => o.value));
    PLANS.forEach(group => {
      (group.items || []).forEach(item => {
        if (!existing.has(item.n)) {
          const opt = document.createElement("option");
          opt.value = item.n;
          opt.textContent = item.n;
          planSel.appendChild(opt);
          existing.add(item.n);
        }
      });
    });
    if (!existing.has("Custom / something else")) {
      const customOpt = document.createElement("option");
      customOpt.value = "Custom / something else";
      customOpt.textContent = "Custom / something else";
      planSel.appendChild(customOpt);
    }
  }

  const termsGrid = $("#terms-grid");
  if (termsGrid && Array.isArray(TERMS)) {
    termsGrid.innerHTML = TERMS.map(([title, body]) => `
      <div class="term-item">
        <h4>${esc(title)}</h4>
        <p>${esc(body)}</p>
      </div>
    `).join("");
  }
}

/* ---------- Media: URL parsing ---------- */
const FALLBACK_THUMB = "assets/images/placeholder.svg";
const bad = reason => ({ kind: "invalid", reason });

function parseVideoUrl(raw) {
  const url = String(raw || "").trim();
  if (!url) return bad("No video URL has been added for this project yet.");
  let u;
  try { u = new URL(url, location.href); } catch { return bad("This video link is not a valid URL."); }
  const host = u.hostname.replace(/^www\./, "");
  const yt = id => /^[\w-]{11}$/.test(id || "")
    ? { kind: "youtube", embed: `https://www.youtube.com/embed/${id}?rel=0&autoplay=1`, thumb: `https://img.youtube.com/vi/${id}/hqdefault.jpg` }
    : bad("No valid YouTube video ID was found in this link.");
  if (host === "youtu.be") return yt(u.pathname.split("/")[1]);
  if (/(^|\.)youtube(-nocookie)?\.com$/.test(host)) {
    const m = u.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?]+)/);
    return yt(m ? m[1] : u.searchParams.get("v"));
  }
  if (host === "drive.google.com") {
    const m = u.pathname.match(/\/file\/d\/([\w-]+)/);
    const id = m ? m[1] : u.searchParams.get("id");
    return id ? { kind: "drive", embed: `https://drive.google.com/file/d/${id}/preview` } : bad("No file ID was found in this Google Drive link.");
  }
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = u.pathname.match(/(\d{6,})/);
    return m ? { kind: "vimeo", embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1` } : bad("No video ID was found in this Vimeo link.");
  }
  if (/\.(mp4|webm|ogv|mov|m4v)$/i.test(u.pathname)) return { kind: "file", src: url };
  return bad("This link type is not supported. Use YouTube, Google Drive, Vimeo or an .mp4 file.");
}

function parseRatio(s) {
  const m = String(s || "").match(/^(\d+(?:\.\d+)?)\s*[:/x]\s*(\d+(?:\.\d+)?)$/);
  return m && +m[2] ? m[1] / m[2] : 16 / 9;
}

const mediaImg = (src, alt, cls = "") =>
  `<img data-media class="${cls}" src="${esc(src || FALLBACK_THUMB)}" alt="${esc(alt)}" loading="lazy">`;

document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.hasAttribute("data-media") || img.dataset.failed) return;
  img.dataset.failed = "1";
  img.src = FALLBACK_THUMB;
}, true);

const thumbOf = p => p.thumbnail || (p.mediaType !== "image" && parseVideoUrl(p.videoUrl).thumb) || "";

function setRatio(box, ratio) {
  box.style.setProperty("--ar", ratio);
  const host = box.closest("[data-layout]");
  if (host) host.dataset.layout = ratio < 1 ? "portrait" : "landscape";
}

function buildMedia(box, item) {
  box.classList.add("paused");
  box.innerHTML = "";
  setRatio(box, parseRatio(item.aspectRatio));
  const poster = thumbOf(item);

  const fullscreenButton = `
    <button class="media-fullscreen" type="button" aria-label="Enter fullscreen" title="Fullscreen (F)">
      ${ICON_FULLSCREEN}
    </button>
  `;

  if (item.mediaType === "image") {
    box.innerHTML = `
      ${mediaImg(item.thumbnail, item.title, "still")}
      <div class="image-controls">
        <span class="media-label">IMAGE</span>
        ${fullscreenButton}
      </div>
    `;
    const img = $("img", box);
    img.loading = "eager";
    img.onload = () => {
      if (img.naturalWidth) setRatio(box, img.naturalWidth / img.naturalHeight);
    };
    $(".media-fullscreen", box).onclick = () => toggleFullscreen(box);
    img.ondblclick = () => toggleFullscreen(box);
    return;
  }

  const info = parseVideoUrl(item.videoUrl);
  if (info.kind === "invalid") {
    box.innerHTML = mediaImg(poster, item.title, "poster") + `<p class="nofile" role="alert">${esc(info.reason)}</p>`;
    return;
  }

  if (info.kind === "file") {
    const vid = document.createElement("video");
    vid.src = info.src;
    vid.preload = "metadata";
    vid.playsInline = true;
    if (poster) vid.poster = poster;
    box.append(vid);

    box.insertAdjacentHTML("beforeend", `
      <button class="big-play" type="button" aria-label="Play video">
        <span class="pp">${ICON_PLAY}</span>
      </button>
      <div class="video-controls">
        <div class="video-progress">
          <input type="range" class="seek-bar" min="0" max="100" value="0" step="0.1" aria-label="Video progress">
        </div>
        <div class="control-row">
          <button class="play-toggle" type="button" aria-label="Play">${ICON_PLAY}</button>
          <span class="video-time">00:00 / 00:00</span>
          <button class="mute-toggle" type="button" aria-label="Mute">${ICON_VOLUME}</button>
          <input type="range" class="volume-bar" min="0" max="1" step="0.05" value="1" aria-label="Volume">
          <select class="speed-select" aria-label="Playback speed">
            <option value="0.5">0.5x</option>
            <option value="0.75">0.75x</option>
            <option value="1" selected>1x</option>
            <option value="1.25">1.25x</option>
            <option value="1.5">1.5x</option>
            <option value="1.75">1.75x</option>
            <option value="2">2x</option>
          </select>
          ${fullscreenButton}
        </div>
      </div>
    `);

    const playBtn = $(".play-toggle", box);
    const bigPlay = $(".big-play", box);
    const seek = $(".seek-bar", box);
    const volume = $(".volume-bar", box);
    const mute = $(".mute-toggle", box);
    const speed = $(".speed-select", box);
    const time = $(".video-time", box);

    const formatTime = seconds => {
      if (!Number.isFinite(seconds)) return "00:00";
      const m = Math.floor(seconds / 60);
      const s = Math.floor(seconds % 60);
      return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    };

    const togglePlay = () => {
      if (vid.paused) vid.play().catch(err => console.warn("Playback failed:", err));
      else vid.pause();
    };

    playBtn.onclick = togglePlay;
    bigPlay.onclick = togglePlay;
    vid.onclick = togglePlay;

    vid.onloadedmetadata = () => {
      if (vid.videoWidth) setRatio(box, vid.videoWidth / vid.videoHeight);
    };
    vid.onplay = () => {
      box.classList.remove("paused");
      playBtn.innerHTML = ICON_PAUSE;
      playBtn.setAttribute("aria-label", "Pause");
    };
    vid.onpause = () => {
      box.classList.add("paused");
      playBtn.innerHTML = ICON_PLAY;
      playBtn.setAttribute("aria-label", "Play");
    };
    vid.ontimeupdate = () => {
      if (!vid.duration) return;
      seek.value = (vid.currentTime / vid.duration) * 100;
      time.textContent = `${formatTime(vid.currentTime)} / ${formatTime(vid.duration)}`;
    };
    seek.oninput = () => {
      if (vid.duration) vid.currentTime = (seek.value / 100) * vid.duration;
    };
    volume.oninput = () => {
      vid.volume = Number(volume.value);
      vid.muted = vid.volume === 0;
      mute.innerHTML = vid.muted ? ICON_MUTE : ICON_VOLUME;
    };
    mute.onclick = () => {
      vid.muted = !vid.muted;
      mute.innerHTML = vid.muted ? ICON_MUTE : ICON_VOLUME;
    };
    speed.onchange = () => {
      vid.playbackRate = Number(speed.value);
    };
    $(".media-fullscreen", box).onclick = () => toggleFullscreen(box);
    vid.ondblclick = () => toggleFullscreen(box);
    vid.onended = () => {
      box.classList.add("paused");
      playBtn.innerHTML = ICON_PLAY;
    };
    vid.onerror = () => {
      box.insertAdjacentHTML("beforeend", `<p class="nofile" role="alert">Unable to load video. Check the video URL or file.</p>`);
    };
    return;
  }

  box.innerHTML = `
    ${mediaImg(poster, item.title, "poster")}
    <button class="big-play" type="button" aria-label="Play video">
      <span class="pp">${ICON_PLAY}</span>
    </button>
    <div class="embed-controls">
      <span class="media-label">VIDEO</span>
      ${fullscreenButton}
    </div>
  `;

  $(".big-play", box).onclick = () => {
    box.classList.remove("paused");
    box.innerHTML = `
      <iframe
        src="${esc(info.embed)}"
        title="${esc(item.title)}"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin">
      </iframe>
      <div class="embed-controls">
        ${fullscreenButton}
      </div>
    `;
    $(".media-fullscreen", box).onclick = () => toggleFullscreen(box);
  };
}

async function toggleFullscreen(element) {
  try {
    if (!document.fullscreenElement) await element.requestFullscreen();
    else await document.exitFullscreen();
  } catch (error) {
    console.warn("Fullscreen unavailable:", error);
  }
}

/* ---------- Projects: cards, filters, modal ---------- */
function cardHTML(p, i) {
  return `
    <button class="card" type="button" data-i="${i}" data-media-type="${esc(p.mediaType || "video")}" style="animation-delay:${(i % 6) * 60}ms">
      <div class="thumb">${mediaImg(thumbOf(p), p.title + " thumbnail")}</div>
      <h3>${esc(p.title)}</h3>
      <p class="meta">${esc(p.category)}${p.year ? ", " + esc(p.year) : ""}</p>
      <p>${esc(p.description)}</p>
    </button>
  `;
}

function renderGrid() {
  const list = PROJECTS.map((p, i) => [p, i]).filter(([p]) => activeCat === "All" || p.category === activeCat);
  $("#grid").innerHTML = list.map(([p, i]) => cardHTML(p, i)).join("");
  $("#empty").hidden = list.length > 0;
}

function renderTestimonials() {
  const track = $("#testimonialTrack");
  if (!track) return;
  track.innerHTML = (TESTIMONIALS || []).map((item, i) => `
    <button class="testimonial-card" type="button" data-testimonial-i="${i}" aria-label="Play ${esc(item.title)}">
      <span class="testimonial-poster">${mediaImg(item.thumbnail, item.title + " thumbnail")}</span>
      <span class="testimonial-card-info">
        <span class="meta">VIDEO TESTIMONIAL</span>
        <span class="testimonial-card-title">${esc(item.title)}</span>
        <span class="testimonial-card-cta">Watch testimonial <span aria-hidden="true">↗</span></span>
      </span>
    </button>
  `).join("");

  const viewport = $("#testimonialViewport");
  const previous = $("#testimonialPrev");
  const next = $("#testimonialNext");
  if (viewport && previous && next) {
    const scrollAmount = () => {
      const card = $(".testimonial-card", track);
      return card ? card.getBoundingClientRect().width + 24 : viewport.clientWidth * .8;
    };
    previous.onclick = () => viewport.scrollBy({ left: -scrollAmount(), behavior: "smooth" });
    next.onclick = () => viewport.scrollBy({ left: scrollAmount(), behavior: "smooth" });
    const updateArrows = () => {
      const max = viewport.scrollWidth - viewport.clientWidth;
      previous.disabled = viewport.scrollLeft <= 2;
      next.disabled = viewport.scrollLeft >= max - 2;
    };
    viewport.addEventListener("scroll", updateArrows, { passive: true });
    requestAnimationFrame(updateArrows);
  }
}

function renderFilters() {
  const f = $("#filters");
  f.innerHTML = ["All", ...CATEGORIES].map(c => `<button type="button" aria-pressed="${c === activeCat}">${esc(c)}</button>`).join("");
  f.onclick = e => {
    const b = e.target.closest("button");
    if (!b) return;
    activeCat = b.textContent;
    $$("button", f).forEach(x => x.setAttribute("aria-pressed", x === b));
    renderGrid();
  };
}

function openModal(i) {
  const p = PROJECTS[i];
  if (!p) return;
  currentProjectIndex = i;
  activeModalType = "project";
  lastFocus = document.activeElement;

  buildMedia($("#mPlayer"), p);
  $("#mMeta").textContent = p.category + (p.year ? ", " + p.year : "");
  $("#mTitle").textContent = p.title;
  $("#mDetails").textContent = p.details || p.description;
  $("#mRole").textContent = p.role ? "Role: " + p.role : "";
  $("#mTools").innerHTML = (p.software || []).map(t => `<li>${esc(t)}</li>`).join("");

  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#mClose").focus();
}

function openTestimonial(i) {
  const item = TESTIMONIALS && TESTIMONIALS[i];
  if (!item) return;
  activeModalType = "testimonial";
  lastFocus = document.activeElement;
  buildMedia($("#mPlayer"), item);
  $("#mMeta").textContent = item.category + (item.year ? ", " + item.year : "");
  $("#mTitle").textContent = item.title;
  $("#mDetails").textContent = item.details || item.description || "";
  $("#mRole").textContent = item.role ? "Role: " + item.role : "";
  $("#mTools").innerHTML = (item.software || []).map(t => `<li>${esc(t)}</li>`).join("");
  $("#modal").hidden = false;
  document.body.style.overflow = "hidden";
  $("#mClose").focus();
}

function navigateProject(direction) {
  const total = PROJECTS.length;
  if (!total) return;
  currentProjectIndex = (currentProjectIndex + direction + total) % total;
  openModal(currentProjectIndex);
}

function closeModal() {
  $("#mPlayer").innerHTML = "";
  $("#modal").hidden = true;
  document.body.style.overflow = "";
  lastFocus && lastFocus.focus();
}

/* ---------- Hero ---------- */
function initHero() {
  const v = $("#heroVideo");
  if (v && HERO_VIDEO) {
    v.src = HERO_VIDEO;
    v.onerror = () => v.remove();
    v.play().catch(() => {});
  }
  const tc = $("#tc");
  if (tc) {
    const t0 = performance.now();
    const pad = n => String(n).padStart(2, "0");
    setInterval(() => {
      const s = (performance.now() - t0) / 1000;
      tc.textContent = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(Math.floor(s) % 60)}:${pad(Math.floor((s % 1) * 24))}`;
    }, 1000 / 24);
  }
}

/* ---------- Quote Popup (<dialog>) ---------- */
function initQuotePopup() {
  const dlg = $("#quote");
  const qform = $("#qform");
  const planSel = $("#planSel");
  const qmsg = $("#qmsg");
  const qsubmit = $("#qsubmit");
  const qclose = $("#quoteClose");
  const qt = $("#qt");
  const qLead = $("#qLead");
  const qEyebrow = $("#qEyebrow");
  const qInquiryType = $("#qInquiryType");

  if (!dlg || !qform) return;

  const openQuote = ({ planName = "", mode = "quote" } = {}) => {
    const isContact = mode === "contact";

    if (qEyebrow) {
      qEyebrow.textContent = isContact ? "Get in Contact" : "Booking & Enquiries";
    }
    if (qt) {
      qt.textContent = isContact ? "Get in touch" : "Want a custom quote?";
    }
    if (qLead) {
      qLead.textContent = isContact
        ? "Have a question or project idea? Send a note and I'll reply within two working days."
        : "Tell me about your project. I'll reply with a quote and open dates.";
    }
    if (qsubmit) {
      qsubmit.textContent = isContact ? "Send message" : "Get a custom quote";
    }
    if (qInquiryType) {
      qInquiryType.value = isContact ? "General Contact" : "Custom Quote";
    }

    if (planSel) {
      const target = planName || "Not sure yet";
      const hasOption = [...planSel.options].some(o => o.value === target);
      planSel.value = hasOption ? target : "Not sure yet";
    }

    if (qmsg) qmsg.textContent = "";

    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
  };

  const closeQuote = () => {
    if (typeof dlg.close === "function" && dlg.open) {
      dlg.close();
    } else {
      dlg.removeAttribute("open");
    }
  };

  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-quote]");
    if (!trigger) return;
    e.preventDefault();
    openQuote({
      planName: trigger.dataset.plan || "",
      mode: trigger.dataset.mode || "quote"
    });
  });

  if (qclose) qclose.onclick = closeQuote;

  dlg.addEventListener("click", e => {
    if (e.target === dlg) closeQuote();
  });

  qform.addEventListener("submit", async e => {
    e.preventDefault();
    if (!qform.checkValidity()) {
      if (qmsg) qmsg.textContent = "Please fill in the required fields with a valid email.";
      qform.reportValidity();
      return;
    }

    const d = Object.fromEntries(new FormData(qform));
    if (d.botcheck) return;

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";
    const whatsappDigits = String(SITE.whatsapp || "").replace(/\D/g, "");
    const summaryText = [
      d.inquiry_type || "Inquiry",
      `Name: ${d.name}`,
      `Phone: ${d.phone}`,
      `Email: ${d.email}`,
      `Project: ${d.project_type}`,
      `Plan: ${d.plan || "Not sure yet"}`,
      `Location: ${d.location || "-"}`,
      `Date: ${d.date || "-"}`,
      `Brand: ${d.brand || "-"}`,
      `Details: ${d.details || "-"}`
    ].join("\n");

    const prevBtnText = qsubmit ? qsubmit.textContent : "Submit";
    if (qsubmit) {
      qsubmit.disabled = true;
      qsubmit.textContent = "Sending...";
    }

    if (!accessKey) {
      if (whatsappDigits) {
        window.open(`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summaryText)}`, "_blank", "noopener");
        if (qmsg) qmsg.textContent = "Opening WhatsApp with your details. Tap send to finish.";
      } else if (qmsg) {
        qmsg.textContent = "Form key is not configured yet.";
      }
      if (qsubmit) {
        qsubmit.disabled = false;
        qsubmit.textContent = prevBtnText;
      }
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...d,
          access_key: accessKey,
          subject: `${d.inquiry_type || "Inquiry"}: ${d.name} (${d.project_type})`,
          from_name: SITE.name || "Portfolio Site"
        })
      });
      const json = await res.json();
      if (res.ok && json.success) {
        if (qmsg) qmsg.textContent = "Thank you! Your message has been sent.";
        qform.reset();
      } else {
        throw new Error(json.message || "Submission failed");
      }
    } catch (err) {
      console.warn("[portfolio] Form submit failed:", err);
      const contactFallback = [SITE.phone, SITE.email].filter(Boolean).join(" or ");
      if (qmsg) {
        qmsg.textContent = contactFallback
          ? `Could not send directly. Please reach out via ${contactFallback}.`
          : "Could not send directly. Please try again.";
      }
    } finally {
      if (qsubmit) {
        qsubmit.disabled = false;
        qsubmit.textContent = prevBtnText;
      }
    }
  });
}

/* ---------- Navigation, reveal, scroll helpers ---------- */
function initUI() {
  const nav = $("#nav"), menu = $("#navMenu"), tog = $("#navToggle");
  const setMenu = o => {
    menu.classList.toggle("open", o);
    tog.setAttribute("aria-expanded", o);
  };
  tog.onclick = () => setMenu(!menu.classList.contains("open"));
  menu.onclick = e => e.target.closest("a") && setMenu(false);
  addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 60), { passive: true });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }), { threshold: .15 });
  $$(".reveal").forEach(el => io.observe(el));

  const links = $$("#navMenu a[href^='#']");
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id));
  }), { rootMargin: "-50% 0px -50% 0px" });
  $$("main section").forEach(s => so.observe(s));

  $("#toTop").onclick = () => scrollTo({ top: 0 });
  $("#grid").onclick = e => {
    const c = e.target.closest(".card");
    if (c) openModal(+c.dataset.i);
  };
  const testimonialTrack = $("#testimonialTrack");
  if (testimonialTrack) {
    testimonialTrack.onclick = e => {
      const card = e.target.closest("[data-testimonial-i]");
      if (card) openTestimonial(+card.dataset.testimonialI);
    };
  }
  $("#mClose").onclick = closeModal;
  $("#modal").onclick = e => { if (e.target.id === "modal") closeModal(); };

  addEventListener("keydown", e => {
    if ($("#modal").hidden) return;
    if (e.key === "Escape") {
      if (document.fullscreenElement) return;
      closeModal();
    }
    if (activeModalType === "project" && e.key === "ArrowLeft") navigateProject(-1);
    if (activeModalType === "project" && e.key === "ArrowRight") navigateProject(1);
    if (e.key.toLowerCase() === "f") {
      const player = $("#mPlayer");
      if (player) toggleFullscreen(player);
    }
    if (e.key === " " && e.target.tagName !== "INPUT") {
      const video = $("video", $("#mPlayer"));
      if (video) {
        e.preventDefault();
        video.paused ? video.play() : video.pause();
      }
    }
  });
}

/* ---------- Main Contact form ---------- */
function initForm() {
  const form = $("#form");
  if (!form) return;

  const submitBtn = $('button[type="submit"]', form);
  const formNote = $("#formNote");
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "";

  form.addEventListener("submit", async e => {
    e.preventDefault();

    const honeypot = $('input[name="botcheck"]', form);
    if (honeypot && honeypot.value) return;

    if (!form.checkValidity()) {
      if (formNote) formNote.textContent = "Please fill in every required field with a valid email address.";
      form.reportValidity();
      return;
    }

    if (!accessKey) {
      console.error("[portfolio] Missing VITE_WEB3FORMS_ACCESS_KEY in .env");
      if (formNote) formNote.textContent = "Form configuration is incomplete. Please try again later.";
      return;
    }

    const formData = new FormData(form);
    formData.append("access_key", accessKey);

    const originalText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;
    }
    if (formNote) formNote.textContent = "Sending your message...";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();
      if (response.ok && data.success) {
        form.reset();
        if (formNote) formNote.textContent = "Thank you! Your message has been sent successfully.";
      } else {
        if (formNote) formNote.textContent = data.message || "Message could not be sent. Please try again.";
      }
    } catch (error) {
      console.error("[portfolio] Web3Forms error:", error);
      if (formNote) formNote.textContent = "Something went wrong. Please try again.";
    } finally {
      if (submitBtn) {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }
  });
}

/* ---------- Boot ---------- */
renderSite();
renderFilters();
renderGrid();
renderTestimonials();
initHero();
initQuotePopup();
initUI();
initForm();
addEventListener("load", () => setTimeout(() => {
  const loader = $("#loader");
  if (loader) loader.classList.add("done");
}, 500));
