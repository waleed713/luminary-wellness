"use strict";
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initCursor();
  initScrollProgress();
  initAnnouncement();
  initNavbar();
  initHamburger();
  initParticles();
  initReveal();
  initCounters();
  initTestimonials();
  initSmoothScroll();
  initActiveNav();
  initBookForm();
  initParallax();
});

function initLoader() {
  const l = document.getElementById("loader");
  if (!l) return;
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    l.classList.add("hidden");
    document.body.style.overflow = "";
    document
      .querySelectorAll(".hero .reveal-up")
      .forEach((el, i) =>
        setTimeout(() => el.classList.add("visible"), i * 150 + 200),
      );
  }, 2200);
}

function initCursor() {
  const c = document.getElementById("cursor"),
    d = document.getElementById("cursorDot");
  if (!c || !d) return;
  let mx = 0,
    my = 0,
    cx = 0,
    cy = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    d.style.left = mx + "px";
    d.style.top = my + "px";
  });
  (function tick() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    c.style.left = cx + "px";
    c.style.top = cy + "px";
    requestAnimationFrame(tick);
  })();
  document
    .querySelectorAll(
      "a,button,.service-card,.bento-card,.stat-card,.testi-card,.insight-card",
    )
    .forEach((el) => {
      el.addEventListener("mouseenter", () => c.classList.add("hovered"));
      el.addEventListener("mouseleave", () => c.classList.remove("hovered"));
    });
}

function initScrollProgress() {
  const b = document.getElementById("scrollProgress");
  if (!b) return;
  window.addEventListener(
    "scroll",
    () => {
      b.style.width =
        (window.scrollY /
          (document.documentElement.scrollHeight - window.innerHeight)) *
          100 +
        "%";
    },
    { passive: true },
  );
}

function initAnnouncement() {
  const bar = document.getElementById("announcementBar"),
    btn = document.getElementById("closeAnnouncement"),
    nav = document.getElementById("navbar");
  if (!bar || !btn) return;
  btn.addEventListener("click", () => {
    bar.style.overflow = "hidden";
    bar.style.transition =
      "max-height 0.4s ease,padding 0.4s ease,opacity 0.4s ease";
    bar.style.maxHeight = bar.offsetHeight + "px";
    requestAnimationFrame(() => {
      bar.style.maxHeight = "0";
      bar.style.padding = "0";
      bar.style.opacity = "0";
    });
    setTimeout(() => {
      bar.remove();
      if (nav) nav.classList.add("no-bar");
    }, 450);
  });
}

function initNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;
  window.addEventListener(
    "scroll",
    () => nav.classList.toggle("scrolled", window.scrollY > 60),
    { passive: true },
  );
}

function initHamburger() {
  const btn = document.getElementById("hamburger"),
    menu = document.getElementById("navMenu");
  if (!btn || !menu) return;
  btn.addEventListener("click", () => {
    const o = menu.classList.toggle("open");
    btn.classList.toggle("active");
    btn.setAttribute("aria-expanded", o);
    document.body.style.overflow = o ? "hidden" : "";
  });
  menu.querySelectorAll(".nav-link").forEach((l) =>
    l.addEventListener("click", () => {
      menu.classList.remove("open");
      btn.classList.remove("active");
      btn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }),
  );
}

function initParticles() {
  const c = document.getElementById("heroParticles");
  if (!c) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${Math.random() * 3 + 1}px;height:${Math.random() * 3 + 1}px;animation-duration:${Math.random() * 15 + 8}s;animation-delay:${Math.random() * 10}s;opacity:${Math.random() * 0.5 + 0.1}`;
    c.appendChild(p);
  }
}

function initReveal() {
  const els = Array.from(document.querySelectorAll(".reveal-up")).filter(
    (el) => !el.closest(".hero"),
  );
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          setTimeout(
            () => e.target.classList.add("visible"),
            parseInt(e.target.dataset.delay) || 0,
          );
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
  );
  els.forEach((el) => obs.observe(el));
}

function initCounters() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  document
    .querySelectorAll(".stat-number[data-target]")
    .forEach((c) => obs.observe(c));
}
function animateCounter(el) {
  const target = parseInt(el.dataset.target),
    start = performance.now();
  (function u(now) {
    const p = Math.min((now - start) / 2000, 1),
      v = Math.floor((1 - Math.pow(1 - p, 3)) * target);
    el.textContent = v.toLocaleString();
    if (p < 1) requestAnimationFrame(u);
    else el.textContent = target.toLocaleString();
  })(performance.now());
}

function initTestimonials() {
  const track = document.getElementById("testimonialsTrack"),
    dotsEl = document.getElementById("testiDots");
  const prev = document.getElementById("testiPrev"),
    next = document.getElementById("testiNext");
  if (!track) return;
  const cards = track.querySelectorAll(".testi-card");
  let cur = 0,
    auto,
    perView = getPV();
  function getPV() {
    return window.innerWidth < 768 ? 1 : window.innerWidth < 992 ? 2 : 3;
  }
  function total() {
    return Math.ceil(cards.length / perView);
  }
  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = "";
    for (let i = 0; i < total(); i++) {
      const d = document.createElement("button");
      d.className = "testi-dot" + (i === 0 ? " active" : "");
      d.addEventListener("click", () => {
        goTo(i);
        reset();
      });
      dotsEl.appendChild(d);
    }
  }
  function goTo(i) {
    cur = ((i % total()) + total()) % total();
    track.style.transform = `translateX(-${cur * perView * (cards[0].offsetWidth + 24)}px)`;
    dotsEl
      ?.querySelectorAll(".testi-dot")
      .forEach((d, j) => d.classList.toggle("active", j === cur));
  }
  function reset() {
    clearInterval(auto);
    auto = setInterval(() => goTo(cur + 1), 5000);
  }
  buildDots();
  prev?.addEventListener("click", () => {
    goTo(cur - 1);
    reset();
  });
  next?.addEventListener("click", () => {
    goTo(cur + 1);
    reset();
  });
  reset();
  let sx = 0;
  track.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), {
    passive: true,
  });
  track.addEventListener("touchend", (e) => {
    if (Math.abs(sx - e.changedTouches[0].clientX) > 50) {
      goTo(sx > e.changedTouches[0].clientX ? cur + 1 : cur - 1);
      reset();
    }
  });
  window.addEventListener(
    "resize",
    () => {
      perView = getPV();
      buildDots();
      goTo(0);
    },
    { passive: true },
  );
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", function (e) {
      const t = document.querySelector(this.getAttribute("href"));
      if (!t) return;
      e.preventDefault();
      const nav = document.getElementById("navbar");
      window.scrollTo({
        top:
          t.getBoundingClientRect().top +
          window.scrollY -
          (nav ? nav.offsetHeight + 20 : 80),
        behavior: "smooth",
      });
    });
  });
}

function initActiveNav() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting)
          document
            .querySelectorAll(".nav-link")
            .forEach((l) =>
              l.classList.toggle(
                "active",
                l.getAttribute("href") === "#" + e.target.id,
              ),
            );
      });
    },
    { rootMargin: "-40% 0px -40% 0px" },
  );
  document.querySelectorAll("section[id]").forEach((s) => obs.observe(s));
}

function initBookForm() {
  const btn = document.getElementById("bookBtn");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const name = document.getElementById("bookName")?.value.trim();
    const email = document.getElementById("bookEmail")?.value.trim();
    const goal = document.getElementById("bookGoal")?.value;
    if (!name || !email || !goal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      btn.style.background = "linear-gradient(135deg,#e53e3e,#c53030)";
      setTimeout(() => (btn.style.background = ""), 800);
      return;
    }
    btn.innerHTML =
      '<span>Session Booked! ✦</span><i class="bi bi-check-circle-fill"></i>';
    btn.style.background = "linear-gradient(135deg,#4CAF50,#2E7D32)";
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML =
        '<span>Claim My Free Session</span><i class="bi bi-arrow-right-circle-fill"></i>';
      btn.style.background = "";
      btn.disabled = false;
    }, 4000);
  });
}

function initParallax() {
  const orbs = document.querySelectorAll(".hero-orb"),
    dash = document.querySelector(".hero-dashboard");
  document.addEventListener(
    "mousemove",
    (e) => {
      const xr = (e.clientX / window.innerWidth - 0.5) * 2,
        yr = (e.clientY / window.innerHeight - 0.5) * 2;
      orbs.forEach(
        (o, i) =>
          (o.style.transform = `translate(${xr * (i + 1) * 8}px,${yr * (i + 1) * 8}px)`),
      );
      if (dash)
        dash.style.transform = `perspective(1000px) rotateY(${xr * -3}deg) rotateX(${yr * 2}deg)`;
    },
    { passive: true },
  );
}
