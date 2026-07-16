import { useCallback, useEffect, useRef, useState } from "react";
import {
  worksByYear,
  allWorks,
  portraitWorkIds,
  asset,
  homeSlides,
  aboutImage,
  aboutCloser,
  cvSections,
  educationEntries,
} from "./data";

type View = "home" | "work" | "exhibitions" | "about";

/* ── Custom red cursor ───────────────────────────────── */

function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: PointerEvent | MouseEvent) => {
      const el = ref.current;
      if (el)
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };
    // pointermove keeps firing while dragging; mousemove can pause during pointer capture
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("mousemove", move);
    };
  }, []);
  return <div ref={ref} className="custom-cursor" aria-hidden="true" />;
}

/* ── Floating work drifting across the page ──────────── */

function FloatingHead() {
  const ref = useRef<HTMLDivElement>(null);
  const st = useRef({
    x: 160,
    y: 180,
    vx: 46,
    vy: 34,
    dragging: false,
    offX: 0,
    offY: 0,
    px: 0,
    py: 0,
    pt: 0,
    tvx: 0,
    tvy: 0,
  });

  useEffect(() => {
    const baseline = 60; // calm drift speed (px/s)
    const maxSpeed = 1900; // cap on a hard throw
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const el = ref.current;
      const s = st.current;
      const w = el?.offsetWidth || 110;
      const h = el?.offsetHeight || 110;
      const maxX = Math.max(0, window.innerWidth - w);
      const maxY = Math.max(0, window.innerHeight - h);

      if (!s.dragging) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x <= 0) {
          s.x = 0;
          s.vx = Math.abs(s.vx);
        } else if (s.x >= maxX) {
          s.x = maxX;
          s.vx = -Math.abs(s.vx);
        }
        if (s.y <= 0) {
          s.y = 0;
          s.vy = Math.abs(s.vy);
        } else if (s.y >= maxY) {
          s.y = maxY;
          s.vy = -Math.abs(s.vy);
        }
        // ease speed back toward a calm baseline so a throw settles down
        const sp = Math.hypot(s.vx, s.vy);
        if (sp > baseline) {
          const ns = baseline + (sp - baseline) * Math.pow(0.5, dt);
          s.vx = (s.vx / sp) * ns;
          s.vy = (s.vy / sp) * ns;
        } else if (sp > 0.001) {
          s.vx = (s.vx / sp) * baseline;
          s.vy = (s.vy / sp) * baseline;
        } else {
          s.vx = baseline * 0.7;
          s.vy = baseline * 0.5;
        }
      } else {
        s.x = Math.max(0, Math.min(maxX, s.x));
        s.y = Math.max(0, Math.min(maxY, s.y));
      }

      if (el) el.style.transform = `translate(${s.x}px, ${s.y}px)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    const onMove = (e: PointerEvent) => {
      const s = st.current;
      if (!s.dragging) return;
      const now = performance.now();
      const dtp = (now - s.pt) / 1000;
      if (dtp > 0) {
        s.tvx = (e.clientX - s.px) / dtp;
        s.tvy = (e.clientY - s.py) / dtp;
      }
      s.x = e.clientX - s.offX;
      s.y = e.clientY - s.offY;
      s.px = e.clientX;
      s.py = e.clientY;
      s.pt = now;
    };

    const onUp = (e: PointerEvent) => {
      const s = st.current;
      if (!s.dragging) return;
      s.dragging = false;
      ref.current?.classList.remove("is-grabbing");
      try {
        ref.current?.releasePointerCapture(e.pointerId);
      } catch {
        /* pointer may already be released */
      }
      let vx = s.tvx;
      let vy = s.tvy;
      const sp = Math.hypot(vx, vy);
      if (sp < baseline) {
        vx = baseline;
        vy = baseline * 0.6;
      } else if (sp > maxSpeed) {
        vx = (vx / sp) * maxSpeed;
        vy = (vy / sp) * maxSpeed;
      }
      s.vx = vx;
      s.vy = vy;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = st.current;
    s.dragging = true;
    s.offX = e.clientX - s.x;
    s.offY = e.clientY - s.y;
    s.px = e.clientX;
    s.py = e.clientY;
    s.pt = performance.now();
    s.tvx = 0;
    s.tvy = 0;
    ref.current?.classList.add("is-grabbing");
  };

  return (
    <div
      ref={ref}
      className="floating-head"
      aria-hidden="true"
      onPointerDown={onDown}
    >
      <img src={asset("works/huvud-cutout.png")} alt="" draggable={false} />
    </div>
  );
}

/* ── Top bar / menu (corner, joshuanazario-style) ────── */

function TopBar({
  view,
  onNav,
  overHero,
}: {
  view: View;
  onNav: (v: View) => void;
  overHero: boolean;
}) {
  return (
    <header className={`topbar ${overHero ? "topbar-over" : ""}`}>
      <button type="button" className="brand" onClick={() => onNav("home")}>
        Tin Åling
      </button>
      <nav className="topnav">
        <button
          type="button"
          className={`topnav-link ${view === "work" ? "is-active" : ""}`}
          onClick={() => onNav("work")}
        >
          Work
        </button>
        <button
          type="button"
          className={`topnav-link ${view === "exhibitions" ? "is-active" : ""}`}
          onClick={() => onNav("exhibitions")}
        >
          Exhibitions
        </button>
        <button
          type="button"
          className={`topnav-link ${view === "about" ? "is-active" : ""}`}
          onClick={() => onNav("about")}
        >
          About
        </button>
      </nav>
    </header>
  );
}

/* ── Fullscreen still hero with left/right arrows ────── */

function Hero() {
  const [i, setI] = useState(0);
  const n = homeSlides.length;

  const step = useCallback(
    (dir: number) => setI((prev) => (prev + dir + n) % n),
    [n]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // Auto-advance every 5s; restarts after each change (manual or auto).
  useEffect(() => {
    const t = setTimeout(() => step(1), 5000);
    return () => clearTimeout(t);
  }, [i, step]);

  return (
    <div className="hero">
      {homeSlides.map((src, idx) => (
        <div
          key={src}
          className={`hero-slide ${idx === i ? "is-active" : ""}`}
          style={{ backgroundImage: `url("${src}")` }}
        />
      ))}
      <div className="hero-scrim" />

      <button
        className="hero-nav hero-prev"
        onClick={() => step(-1)}
        aria-label="Föregående bild"
      >
        ‹
      </button>
      <button
        className="hero-nav hero-next"
        onClick={() => step(1)}
        aria-label="Nästa bild"
      >
        ›
      </button>
    </div>
  );
}

/* ── Work gallery (grid grouped by category) ─────────── */

function WorkGallery({ onOpen }: { onOpen: (id: string) => void }) {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(Number((e.target as HTMLElement).dataset.idx));
          }
        });
      },
      { rootMargin: "-120px 0px -68% 0px", threshold: 0 }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (idx: number) =>
    sectionRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

  return (
    <div className="page work-page panel-fade">
      <nav className="year-nav">
        {worksByYear.map((group, idx) => (
          <button
            key={group.year}
            type="button"
            className={`year-nav-link ${active === idx ? "is-active" : ""}`}
            onClick={() => scrollTo(idx)}
          >
            {group.year}
          </button>
        ))}
      </nav>

      {worksByYear.map((group, idx) => (
        <section
          key={group.year}
          className="work-cat"
          data-idx={idx}
          ref={(el) => {
            sectionRefs.current[idx] = el;
          }}
        >
          <h2 className="display-heading work-cat-title">{group.year}</h2>
          <div className="work-grid">
            {group.works.map((w) => (
              <button
                key={w.id}
                className={`work-cell${portraitWorkIds.has(w.id) ? " work-cell-portrait" : ""}`}
                onClick={() => onOpen(w.id)}
              >
                <div className="work-cell-img">
                  <img src={w.image} alt={w.title} />
                </div>
                <div className="work-cell-meta">
                  <span className="work-cell-title">{w.title}</span>
                  <span className="work-cell-sub">
                    {w.size} · {w.year}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/* ── Lightbox ────────────────────────────────────────── */

function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number;
  onClose: () => void;
  onStep: (dir: number) => void;
}) {
  const work = allWorks[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lightbox-close" onClick={onClose} aria-label="Stäng">
        ×
      </button>
      <button
        className="lightbox-nav lightbox-prev"
        onClick={(e) => {
          e.stopPropagation();
          onStep(-1);
        }}
        aria-label="Föregående"
      >
        ‹
      </button>
      <button
        className="lightbox-nav lightbox-next"
        onClick={(e) => {
          e.stopPropagation();
          onStep(1);
        }}
        aria-label="Nästa"
      >
        ›
      </button>
      <figure className="lightbox-figure" onClick={(e) => e.stopPropagation()}>
        <img src={work.image} alt={work.title} />
        <figcaption className="lightbox-caption">
          <span className="lightbox-title">{work.title}</span>
          <span className="lightbox-sub">
            {work.technique} · {work.size} · {work.year}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/* ── Exhibitions / CV ────────────────────────────────── */

function Exhibitions() {
  return (
    <div className="page cv-page panel-fade">
      <h1 className="display-heading cv-name">Exhibitions</h1>

      {cvSections.map((section) => (
        <section key={section.title} className="cv-section">
          <h2 className="display-heading cv-section-title">{section.title}</h2>
          <ul className="cv-list">
            {section.entries.map((entry, idx) => (
              <li
                key={idx}
                className={`cv-row${entry.year ? "" : " cv-row-full"}`}
              >
                {entry.year && <span className="cv-year">{entry.year}</span>}
                <span className="cv-text">{entry.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/* ── About ───────────────────────────────────────────── */

const aboutBioRest =
  "(f. 1999, Stockholm) är en konstnär baserad i Umeå som genom teckning, animation och tuftning utforskar människor och deras beteende i mötet med varandra och sig själva. I stilistiskt enkla, färgglada textila verk skildrar hon vardagliga situationer: missförstånd, irritation och banala händelser som är både livets vedermödor och dess komik. Hennes bilder utgår från egen erfarenhet men speglar en verklighet vi delar som människor. Genom handarbetets långsamma repetition och textilens värme växer motiven till rumsliga verk av garn och färg, där snabbhet möter tålamod och det sköra möter det råa. Tin Åling visar en värld av frustration, empati och dråplig humor.";

function About() {
  return (
    <div className="page about-page panel-fade">
      <h1 className="display-heading about-page-title">About</h1>
      <div className="about-grid">
        <div className="about-photo">
          <img src={aboutImage} alt="Tin Åling med sina verk" />
        </div>
        <div className="about-text">
          <p className="body-text">
            <strong>Tin Åling</strong> {aboutBioRest}
          </p>

          <h2 className="display-heading about-subhead">Education</h2>
          <ul className="cv-list about-cv-list">
            {educationEntries.map((entry, idx) => (
              <li key={idx} className="cv-row">
                <span className="cv-year">{entry.year}</span>
                <span className="cv-text">{entry.text}</span>
              </li>
            ))}
          </ul>

          <h2 className="display-heading about-subhead">Kontakta mig</h2>
          <div className="about-contact">
            <div className="contact-row">
              <span>Adress</span>
              <span></span>
            </div>
            <div className="contact-row">
              <span>E-post</span>
              <span></span>
            </div>
            <div className="contact-row">
              <span>Telefon</span>
              <span></span>
            </div>
          </div>
        </div>
      </div>

      <div className="about-closer">
        <img src={aboutCloser} alt="Handhundar av Tin Åling" />
      </div>
    </div>
  );
}

/* ── Main app ────────────────────────────────────────── */

export default function App() {
  const [view, setView] = useState<View>("home");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openWork = (id: string) => {
    const idx = allWorks.findIndex((w) => w.id === id);
    if (idx >= 0) setLightbox(idx);
  };

  const stepLightbox = useCallback(
    (dir: number) =>
      setLightbox((prev) =>
        prev === null ? prev : (prev + dir + allWorks.length) % allWorks.length
      ),
    []
  );

  const nav = (v: View) => {
    setLightbox(null);
    setView(v);
  };

  return (
    <div className={`app ${view === "home" ? "app-home" : "app-page"}`}>
      <CustomCursor />
      {view !== "home" && <FloatingHead />}
      <TopBar view={view} onNav={nav} overHero={view === "home"} />

      {view === "home" && <Hero />}
      {view === "work" && <WorkGallery onOpen={openWork} />}
      {view === "exhibitions" && <Exhibitions />}
      {view === "about" && <About />}

      {lightbox !== null && (
        <Lightbox
          index={lightbox}
          onClose={() => setLightbox(null)}
          onStep={stepLightbox}
        />
      )}
    </div>
  );
}
