"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChevronDown,
  Clock,
  Download,
  Droplets,
  Factory,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Snowflake,
  Sun,
  Thermometer,
  Truck,
  X,
  Zap,
} from "lucide-react";
import {
  applications,
  clients,
  faqs,
  products,
  segments,
  type ProductCategory,
} from "./data";

const PHONE1 = "+91-8448583060";
const PHONE2 = "+91-9899895603";
const WHATSAPP_NUMBER = "918448583060";
const BROCHURE = "https://www.alutix.com/images/ALUTIX_BROCHURE.pdf";
/** One roll covers 48 m² (1.2 m × 40 m, Victor format). */
const ROLL_COVERAGE_M2 = 48;

function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".alx-reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1300);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

type FilterId = "all" | ProductCategory;

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "insulation", label: "Air Bubble Insulation" },
  { id: "packaging", label: "Packaging" },
  { id: "tape", label: "Foil Tape" },
  { id: "accessories", label: "Accessories" },
];

function HowDiagram({ winter }: { winter: boolean }) {
  const rayColor = winter ? "#7fb3cc" : "#f59e0b";
  return (
    <svg viewBox="0 0 560 350" role="img" aria-label="How reflective insulation works">
      <defs>
        <linearGradient id="alx-foil" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9db6c0" />
          <stop offset="35%" stopColor="#e8f1f4" />
          <stop offset="55%" stopColor="#b8ccd4" />
          <stop offset="80%" stopColor="#f2f7f9" />
          <stop offset="100%" stopColor="#8fa9b5" />
        </linearGradient>
        <marker id="alx-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={rayColor} />
        </marker>
      </defs>

      {/* sun */}
      <g opacity={winter ? 0.35 : 1}>
        <circle cx="88" cy="62" r="27" fill="#ffc42e" />
        <circle cx="88" cy="62" r="39" fill="none" stroke="#ffc42e" strokeWidth="3" strokeDasharray="4 9" opacity="0.7">
          <animateTransform attributeName="transform" type="rotate" from="0 88 62" to="360 88 62" dur="28s" repeatCount="indefinite" />
        </circle>
        <text x="88" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#5b7280">SUN</text>
      </g>

      {/* incoming rays */}
      {!winter ? (
        <g stroke={rayColor} strokeWidth="4" strokeLinecap="round" fill="none">
          <line className="alx-ray" x1="140" y1="92" x2="238" y2="158" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="168" y1="80" x2="292" y2="158" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="205" y1="76" x2="340" y2="156" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="300" y1="150" x2="430" y2="158" markerEnd="url(#alx-arrow)" opacity="0.55" />
        </g>
      ) : (
        <g stroke={rayColor} strokeWidth="4" strokeLinecap="round" fill="none">
          <line className="alx-ray" x1="150" y1="292" x2="238" y2="202" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="210" y1="298" x2="300" y2="204" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="275" y1="300" x2="352" y2="206" markerEnd="url(#alx-arrow)" />
        </g>
      )}

      {/* reflected rays */}
      {!winter ? (
        <g stroke="#2b7ea6" strokeWidth="4" strokeLinecap="round" fill="none">
          <line className="alx-ray" x1="262" y1="158" x2="352" y2="88" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="322" y1="158" x2="428" y2="92" markerEnd="url(#alx-arrow)" />
        </g>
      ) : (
        <g stroke="#2b7ea6" strokeWidth="4" strokeLinecap="round" fill="none">
          <line className="alx-ray" x1="300" y1="196" x2="392" y2="268" markerEnd="url(#alx-arrow)" />
          <line className="alx-ray" x1="368" y1="196" x2="452" y2="260" markerEnd="url(#alx-arrow)" />
        </g>
      )}

      {/* roof sheet */}
      <rect x="36" y="140" width="488" height="9" rx="4" fill="#5b7280" opacity="0.85" />
      <text x="36" y="132" fontSize="13" fontWeight="700" fill="#5b7280">METAL ROOF / SHEET</text>

      {/* foil + bubbles */}
      <rect x="36" y="162" width="488" height="11" rx="5.5" fill="url(#alx-foil)" stroke="#7d9aa7" strokeWidth="1" />
      <g fill="#eef5f7" stroke="#2b7ea6" strokeWidth="2">
        {Array.from({ length: 12 }).map((_, i) => (
          <circle key={i} cx={66 + i * 40} cy="196" r="12" />
        ))}
      </g>
      <text x="280" y="228" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1a5567">
        {winter ? "STILL AIR BUBBLES HOLD WARMTH IN" : "AIR BUBBLES SLOW CONDUCTED HEAT"}
      </text>

      <rect x="36" y="242" width="488" height="2" fill="#d7e4e9" />
      <text x="280" y="272" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0c2e3e">
        {winter ? "Your space stays warm" : "Your space stays cool"}
      </text>
      <text x="280" y="296" textAnchor="middle" fontSize="13" fill="#5b7280">
        {winter ? "Interior heat reflects back inside" : "Up to 97% of radiant heat reflected away"}
      </text>
    </svg>
  );
}

/** Bubble-film rows in the card schematic, from the product's own layer count. */
function layerRows(layers?: string) {
  if (layers?.startsWith("Double")) return 2;
  if (layers?.startsWith("Triple")) return 3;
  if (layers?.startsWith("Four")) return 4;
  return 1;
}

export function AlutixSite() {
  useReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState<FilterId>("all");
  const [activeApp, setActiveApp] = useState(0);
  const [winter, setWinter] = useState(false);
  const [faqOpen, setFaqOpen] = useState(0);
  const [quoteProduct, setQuoteProduct] = useState("");
  const [segment, setSegment] = useState<string>("Warehouse / Logistics");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [details, setDetails] = useState("");
  const [roofArea, setRoofArea] = useState("");
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [layerCount, setLayerCount] = useState(1);

  /** Rolls needed for a roof area, from the factual 48 m² per roll. */
  const areaNum = Number(roofArea);
  const estimatedRolls =
    roofArea.trim() !== "" && Number.isFinite(areaNum) && areaNum > 0
      ? Math.ceil(areaNum / ROLL_COVERAGE_M2)
      : null;

  const whatsappMessage = [
    "Hello Alutix Insulations, I would like a quote.",
    `Name: ${name.trim() || "—"}`,
    `Phone: ${phone.trim() || "—"}`,
    `Project: ${segment}`,
    `Product: ${quoteProduct || "Not sure — advise me"}`,
    `City / Site: ${city.trim() || "—"}`,
    estimatedRolls !== null
      ? `Roof area: ${areaNum} m² — about ${estimatedRolls} roll(s) at 48 m² per roll`
      : null,
    details.trim() ? `Details: ${details.trim()}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

  const copyWhatsAppMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.getElementById("alx-menu-close")?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const visibleProducts =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  const chooseProduct = useCallback((id: string) => {
    setQuoteProduct(id);
    document
      .getElementById("quote")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setFormError("Please tell us your name.");
      return;
    }
    if (digits.length < 10) {
      setFormError("Please enter a valid phone number (at least 10 digits).");
      return;
    }
    setFormError("");
    setSubmitted(true);
  };

  const app = applications[activeApp];

  const pickAudience = (appIndex: number, seg: string) => {
    setActiveApp(appIndex);
    setSegment(seg);
    document
      .getElementById("applications")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const layerConfigs = [
    {
      count: 1,
      label: "Single layer",
      title: "One bubble film, foil both sides",
      desc: "A single fire-retardant bubble cushion laminated between pure aluminium foil faces. The lightest way to reflect radiant heat — ideal for sheds, poultry houses, ducts and packaging.",
      items: ["Alutix Victor", "Alutix Classic", "Alutix Noble"],
    },
    {
      count: 2,
      label: "Double layer",
      title: "Two cushions, deeper resistance",
      desc: "Two bubble films between reflective skins roughly double the trapped-air depth. Built for hotter roofs, larger spans and transport bodies where the differential is bigger.",
      items: ["Alutix Star", "Alutix Master", "Alutix Prime"],
    },
    {
      count: 3,
      label: "Triple layer",
      title: "Three films, compact section",
      desc: "Three bubble films laminated between foil faces — maximum layering in a 12 mm section for banquet halls, showrooms and retrofit roofs with limited depth.",
      items: ["Alutix Trio"],
    },
    {
      count: 4,
      label: "Four layer",
      title: "The flagship stack",
      desc: "Four bubble films with foil skins at both extremes. Our highest-performing build for cold stores, extreme climates and demanding industrial roofs.",
      items: ["Alutix Pro"],
    },
  ];
  const layerCfg = layerConfigs[layerCount - 1];

  return (
    <div className="alx-root">
      <a className="alx-skip" href="#main-content">
        Skip to content
      </a>
      <div className="alx-progress" style={{ width: `${progress}%` }} aria-hidden="true" />
      {/* utility bar */}
      <div className="alx-topbar">
        <div className="alx-wrap alx-topbar-in">
          <a href={`tel:${PHONE1}`} aria-label={`Call ${PHONE1}`}>
            <Phone size={14} style={{ verticalAlign: "-2px", marginRight: 6 }} />
            {PHONE1} · {PHONE2}
          </a>
          <span className="addr">
            <MapPin size={14} style={{ color: "#ffc42e", flex: "none" }} />
            <span>New Delhi · Plants at Raipur (CG) &amp; Bhiwadi (RJ)</span>
          </span>
          <span className="alx-badge-iso">
            <Award size={14} /> ISO 9001 Certified
          </span>
        </div>
      </div>

      {/* header */}
      <header className={scrolled ? "alx-header scrolled" : "alx-header"}>
        <div className="alx-wrap alx-header-in">
          <a href="#top" className="alx-logo" aria-label="Alutix Insulations — home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/alutix/brand/logo.png" alt="Alutix Insulations" />
          </a>
          <nav className="alx-nav" aria-label="Primary">
            <a href="#how">How it works</a>
            <a href="#anatomy">Anatomy</a>
            <a href="#products">Products</a>
            <a href="#applications">Applications</a>
            <a href="#why">Why Alutix</a>
            <a href="#faq">FAQ</a>
          </nav>
          <div className="alx-header-cta">
            <a className="alx-btn alx-btn-yellow" href="#quote">
              Request Quote <ArrowRight size={17} />
            </a>
            <button
              type="button"
              className="alx-burger"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="alx-mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="alx-mobile-menu" id="alx-mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="alx-mobile-menu-head">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/alutix/brand/logo.png" alt="Alutix Insulations" />
            <button
              type="button"
              id="alx-menu-close"
              className="alx-burger"
              style={{ background: "rgba(255,255,255,0.1)", borderColor: "rgba(255,255,255,0.25)", color: "#fff" }}
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} />
            </button>
          </div>
          <nav className="alx-mobile-links">
            <a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
            <a href="#anatomy" onClick={() => setMenuOpen(false)}>Anatomy</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
            <a href="#applications" onClick={() => setMenuOpen(false)}>Applications</a>
            <a href="#why" onClick={() => setMenuOpen(false)}>Why Alutix</a>
            <a href="#quote" onClick={() => setMenuOpen(false)}>Request Quote</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <div className="alx-mobile-menu-foot">
            <a className="alx-btn alx-btn-yellow" href={`tel:${PHONE1}`}>
              <Phone size={17} /> {PHONE1}
            </a>
            <a className="alx-btn alx-btn-teal" href={BROCHURE} target="_blank" rel="noreferrer">
              <Download size={17} /> Brochure
            </a>
          </div>
        </div>
      ) : null}

      <main id="top" tabIndex={-1}>
        <span id="main-content" tabIndex={-1} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden" }} aria-hidden="true" />
        {/* hero */}
        <section className="alx-hero">
          <div className="alx-wrap alx-hero-grid">
            <div>
              <span className="alx-kicker">Aluminium Air-Bubble Insulation · India</span>
              <h1>
                Reflect the heat.
                <br />
                <span className="shine">
                  Keep the <span className="alx-serifit">cool.</span>
                </span>
                <br />
                Cut the bill.
              </h1>
              <p className="alx-hero-sub">
                Alutix thermal reflective insulation bounces up to 97% of radiant
                heat away from metal roofs and buildings, blocks moisture, and
                installs in hours — with noticeable savings on
                air-conditioning bills.
              </p>
              <div className="alx-hero-ctas">
                <a className="alx-btn alx-btn-yellow" href="#quote">
                  Request a Quote <ArrowRight size={18} />
                </a>
                <a className="alx-btn alx-btn-ghost" href="#products">
                  Explore Products
                </a>
              </div>
              <div className="alx-audience">
                <p>I&apos;m insulating a…</p>
                <div className="alx-audience-row">
                  {[
                    { label: "Warehouse", app: 0, seg: "Warehouse / Logistics" },
                    { label: "Poultry shed", app: 1, seg: "Poultry / Livestock" },
                    { label: "Banquet hall", app: 3, seg: "Banquet / Showroom" },
                    { label: "Home", app: 5, seg: "Residential" },
                    { label: "Truck body", app: 4, seg: "Transport" },
                  ].map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      className="alx-audience-chip"
                      onClick={() => pickAudience(chip.app, chip.seg)}
                    >
                      {chip.label} <ArrowRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="alx-hero-trust">
                <span><ShieldCheck size={17} /> ISO 9001 certified company</span>
                <span><Factory size={17} /> Plants at Raipur &amp; Bhiwadi</span>
                <span><Truck size={17} /> Pan-India supply</span>
              </div>
            </div>
            <div className="alx-hero-visual">
              <div className="alx-float-stat alx-float-card">
                <b>97%</b>
                <small>Radiant reflectivity</small>
              </div>
              <div className="alx-hero-img-main">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/alutix/applications/shed.jpg" alt="Insulated metal building shed interior with reflective foil roofing" fetchPriority="high" />
              </div>
              <div className="alx-float-product alx-float-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/alutix/products/victor-front.jpg" alt="" />
                <span>
                  <b>Alutix Victor 4 mm</b>
                  <small>Fire-retardant bubble film, foil both sides · −50 °C to +110 °C</small>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* marquee */}
        <div className="alx-marquee" aria-hidden="true">
          <div className="alx-marquee-track">
            {[0, 1].map((dup) => (
              <span key={dup}>
                Warehouses <i /> Poultry Sheds <i /> Sports Complexes <i /> Banquet Halls{" "}
                <i /> Homes <i /> Transport <i /> HVAC Ducts <i /> Packaging <i />
              </span>
            ))}
          </div>
        </div>

        {/* how it works */}
        <section className="alx-section alx-how" id="how">
          <div className="alx-wrap">
            <div className="alx-how-grid">
              <div>
                <span className="alx-kicker">01 — The science</span>
                <h2 className="alx-section-title">
                  Why reflective beats <span className="alx-serifit hl">ordinary</span> insulation under a metal roof
                </h2>
                <p className="alx-lead" style={{ marginTop: 18 }}>
                  Traditional insulation slows conducted heat — but radiant energy
                  from the sun streams straight through. Alutix answers both:
                  foil faces reflect the radiation, trapped air bubbles slow the rest.
                </p>
                <div className="alx-steps">
                  <div className="alx-step alx-reveal">
                    <span className="alx-step-num">1</span>
                    <div>
                      <h3>Reflect — up to 97%</h3>
                      <p>Pure aluminium foil faces bounce radiant heat back out before it can soak through your roof structure.</p>
                    </div>
                  </div>
                  <div className="alx-step alx-reveal">
                    <span className="alx-step-num">2</span>
                    <div>
                      <h3>Cushion — trapped still air</h3>
                      <p>Fire-retardant air bubbles between the foil layers add insulating value (R-value) against conduction and convection.</p>
                    </div>
                  </div>
                  <div className="alx-step alx-reveal">
                    <span className="alx-step-num">3</span>
                    <div>
                      <h3>Protect — moisture barrier</h3>
                      <p>The foil skin acts as a water barrier, preventing moisture entry and condensation — and never absorbs water itself.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="alx-how-sticky">
                <div className="alx-toggle" role="tablist" aria-label="Season">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!winter}
                    className={winter ? "" : "active"}
                    onClick={() => setWinter(false)}
                  >
                    <Sun size={16} style={{ verticalAlign: "-3px", marginRight: 6 }} />
                    Summer
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={winter}
                    className={winter ? "active" : ""}
                    onClick={() => setWinter(true)}
                  >
                    <Snowflake size={16} style={{ verticalAlign: "-3px", marginRight: 6 }} />
                    Winter
                  </button>
                </div>
                <div className="alx-diagram" style={{ marginTop: 16 }}>
                  <HowDiagram winter={winter} />
                </div>
              </div>
            </div>

            <div className="alx-stats" style={{ marginTop: 44 }}>
              <div className="alx-stat alx-reveal">
                <b><Counter to={97} suffix="%" /></b>
                <span>Radiant reflectivity of the foil face (Victor spec.)</span>
              </div>
              <div className="alx-stat alx-reveal">
                <b><Counter to={40} suffix="+" /></b>
                <span>Applications — sheds, farms, ducts, transport &amp; more</span>
              </div>
              <div className="alx-stat alx-reveal">
                <b>−50°<Counter to={110} suffix="°C" /></b>
                <span>Operating temperature range, −50 °C to +110 °C</span>
              </div>
              <div className="alx-stat alx-reveal">
                <b><Counter to={2} /></b>
                <span>Manufacturing plants — Raipur (CG) &amp; Bhiwadi (RJ)</span>
              </div>
            </div>
          </div>
        </section>

        {/* anatomy */}
        <section className="alx-section" id="anatomy" style={{ paddingTop: 0 }}>
          <div className="alx-wrap">
            <div className="alx-section-head alx-reveal">
              <span className="alx-kicker">02 — Anatomy</span>
              <h2 className="alx-section-title">
                Stack the layers. <span className="alx-serifit hl">Feel</span> the difference.
              </h2>
              <p className="alx-lead">
                Every Alutix roll is foil, bubbles, foil — the question is how many
                bubble films you stack between the skins. Pick a build:
              </p>
            </div>

            <div className="alx-toggle" role="tablist" aria-label="Layer count" style={{ marginBottom: 20 }}>
              {layerConfigs.map((cfg) => (
                <button
                  key={cfg.count}
                  type="button"
                  role="tab"
                  aria-selected={layerCount === cfg.count}
                  className={layerCount === cfg.count ? "active" : ""}
                  onClick={() => setLayerCount(cfg.count)}
                >
                  {cfg.label}
                </button>
              ))}
            </div>

            <div className="alx-anatomy-grid">
              <div className="alx-layer-stage" key={layerCount} aria-label={`${layerCfg.label} cross-section`}>
                <div className="alx-layer-band alx-band-foil">
                  <span className="alx-layer-label">ALUMINIUM FOIL</span>
                </div>
                {Array.from({ length: layerCfg.count }).map((_, i) => (
                  <div
                    key={i}
                    className="alx-layer-band alx-band-bubble"
                    style={{ animationDelay: `${i * 90}ms` }}
                  >
                    <span className="alx-layer-label">FIRE-RETARDANT BUBBLE FILM</span>
                  </div>
                ))}
                <div className="alx-layer-band alx-band-foil" style={{ animationDelay: `${layerCfg.count * 90}ms` }}>
                  <span className="alx-layer-label">ALUMINIUM FOIL</span>
                </div>
              </div>
              <div className="alx-anatomy-copy" key={`copy-${layerCount}`}>
                <span className="alx-kicker">{layerCfg.label}</span>
                <h3>{layerCfg.title}</h3>
                <p>{layerCfg.desc}</p>
                <div className="alx-anatomy-products">
                  {layerCfg.items.map((name) => (
                    <button key={name} type="button" onClick={() => chooseProduct(name)}>
                      {name} <ArrowUpRight size={15} style={{ verticalAlign: "-2px" }} />
                    </button>
                  ))}
                </div>
                <p style={{ marginTop: "auto", paddingTop: 18, fontSize: 13.5 }}>
                  Tap a product to pre-fill your quote request below.
                </p>
              </div>
            </div>

            <div className="alx-bento alx-reveal" aria-label="Reference specifications, Alutix Victor 4 mm">
              <div className="alx-bento-tile wide">
                <span className="num">97%</span>
                <span className="lbl">Radiant reflectivity — Victor 4 mm specification. The foil face sends the sun’s heat back where it came from.</span>
              </div>
              <div className="alx-bento-tile">
                <span className="num">0.033</span>
                <span className="lbl">Emissivity of the foil surface (Victor spec.)</span>
              </div>
              <div className="alx-bento-tile">
                <span className="ic"><Thermometer size={22} /></span>
                <span className="num">−50° to +110°C</span>
                <span className="lbl">Operating temperature range</span>
              </div>
              <div className="alx-bento-tile">
                <span className="ic"><Layers size={22} /></span>
                <span className="num">1.2 × 40 m</span>
                <span className="lbl">Roll size (W × L) — covers 48 m² per roll</span>
              </div>
              <div className="alx-bento-tile">
                <span className="ic"><Droplets size={22} /></span>
                <span className="num">4×10 → 10×30</span>
                <span className="lbl">Bubble sizes across the range, small to big</span>
              </div>
              <div className="alx-bento-tile wide">
                <span className="ic"><ShieldCheck size={22} /></span>
                <span className="num" style={{ fontSize: "clamp(20px,2.4vw,28px)" }}>Fire-retardant film, foil both sides</span>
                <span className="lbl">Every insulation roll uses fire-retardant bubble film laminated with pure aluminium foil — optionally single/both-side metalised foil or white polyethylene film to order.</span>
              </div>
            </div>
          </div>
        </section>

        {/* products */}
        <section className="alx-section" id="products">
          <div className="alx-wrap">
            <div className="alx-section-head alx-reveal">
              <span className="alx-kicker">03 — Product range</span>
              <h2 className="alx-section-title">
                One foil system, <span className="alx-serifit hl">every thickness</span> you need
              </h2>
              <p className="alx-lead">
                From a 4 mm single layer to a 20 mm double-layer roll — fire-retardant
                bubble film laminated with pure aluminium foil on both sides,
                supplied in 1.2 m × 40 m rolls (Victor format).
              </p>
            </div>

            <div className="alx-filters" role="tablist" aria-label="Product categories">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  className={filter === f.id ? "alx-filter-btn active" : "alx-filter-btn"}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="alx-product-grid" key={filter}>
              {visibleProducts.map((product, i) => (
                <article
                  className="alx-product-card"
                  key={product.id}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  <div className="alx-product-media" style={{ background: product.tint }}>
                    {product.thickness ? (
                      <span className={i % 3 === 0 ? "alx-product-badge yellow" : "alx-product-badge"}>
                        {product.thickness}
                      </span>
                    ) : null}
                    {product.specSheet ? (
                      <div className="alx-product-schematic" role="img" aria-label={`${product.name} layer stack — ${product.layers ?? ""}, ${product.thickness ?? ""}`}>
                        <span className="alx-schem-foil" />
                        {Array.from({ length: layerRows(product.layers) }).map((_, r) => (
                          <span key={r} className="alx-schem-bubbles" />
                        ))}
                        <span className="alx-schem-foil" />
                        <span className="alx-schem-thick">
                          {product.thickness}
                          <small>{product.layers}</small>
                        </span>
                      </div>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={product.image} alt={product.name} loading="lazy" />
                    )}
                  </div>
                  <div className="alx-product-body">
                    <span className="alx-product-cat">{product.categoryLabel}</span>
                    <h3>{product.name}</h3>
                    <div className="alx-product-specs">
                      {product.layers ? <span>{product.layers}</span> : null}
                      {product.bubble ? <span>{product.bubble}</span> : null}
                      {product.thickness ? <span>{product.thickness}</span> : null}
                    </div>
                    <p>{product.description}</p>
                    {product.specSheet ? (
                      <a
                        href={BROCHURE}
                        target="_blank"
                        rel="noreferrer"
                        style={{ fontSize: 13, fontWeight: 700, color: "var(--teal)" }}
                      >
                        Full specifications in the brochure (PDF) ↗
                      </a>
                    ) : null}
                    <button
                      type="button"
                      className="alx-product-link"
                      onClick={() => chooseProduct(product.name)}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 0, font: "inherit" }}
                    >
                      Get a quote for this <ArrowUpRight size={17} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <p style={{ marginTop: 26, color: "var(--grey)", fontSize: 14.5 }}>
              Need single-side metalised foil or white polyethylene lamination?{" "}
              <a href="#quote" style={{ color: "var(--teal)", fontWeight: 700 }}>
                Ask in your quote request
              </a>{" "}
              — rolls can be laminated to requirement.
            </p>
          </div>
        </section>

        {/* applications */}
        <section className="alx-section alx-apps" id="applications">
          <div className="alx-wrap">
            <div className="alx-section-head alx-reveal">
              <span className="alx-kicker" style={{ color: "#ffc42e" }}>04 — In use, across India</span>
              <h2 className="alx-section-title">
                See it working <span className="alx-serifit" style={{ color: "#ffc42e" }}>where it matters</span>
              </h2>
              <p className="alx-lead">
                Warehouses, poultry farms, sports halls, banquet roofs, truck
                bodies, homes and ducts — pick a setting to see the job Alutix does there.
              </p>
            </div>

            <div className="alx-app-tabs" role="tablist" aria-label="Applications">
              {applications.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeApp === i}
                  className={activeApp === i ? "alx-app-tab active" : "alx-app-tab"}
                  onClick={() => setActiveApp(i)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <div className="alx-app-panel" key={app.id}>
              <div className="alx-app-img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={app.image} alt={app.title} loading="lazy" decoding="async" />
              </div>
              <div className="alx-app-copy">
                <span className="alx-kicker" style={{ color: "#ffc42e" }}>{app.short}</span>
                <h3 style={{ marginTop: 12 }}>{app.title}</h3>
                <p>{app.description}</p>
                <div className="alx-app-rec">
                  <small>Typically specified</small>
                  <b>{app.recommended}</b>
                </div>
                <a className="alx-btn alx-btn-yellow" href="#quote">
                  Insulate my {app.short.split("&")[0].trim().toLowerCase()} <ArrowRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* why / compare */}
        <section className="alx-section" id="why">
          <div className="alx-wrap">
            <div className="alx-section-head alx-reveal">
              <span className="alx-kicker">05 — Why Alutix</span>
              <h2 className="alx-section-title">
                Built for radiant heat. <span className="hl">Honest about the rest.</span>
              </h2>
              <p className="alx-lead">
                Fibreglass and metal sheets slow conducted heat but let radiant
                energy — the greenhouse effect inside your shed — pass through.
                Here is how the two approaches compare:
              </p>
            </div>
            <div className="alx-compare-wrap alx-reveal">
              <table className="alx-compare">
                <thead>
                  <tr>
                    <th>What matters</th>
                    <th>Alutix reflective insulation</th>
                    <th>Traditional insulation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th>Radiant heat</th>
                    <td className="win">Reflects up to 97% at the foil face — heat never enters</td>
                    <td>Mostly passes through; building heats up inside</td>
                  </tr>
                  <tr>
                    <th>Conduction &amp; convection</th>
                    <td className="win">Trapped still-air bubbles add R-value</td>
                    <td>Good — this is what fibreglass is designed for</td>
                  </tr>
                  <tr>
                    <th>Moisture</th>
                    <td className="win">Foil skin is a water barrier; stops condensation drip</td>
                    <td>Can absorb moisture and lose performance</td>
                  </tr>
                  <tr>
                    <th>Handling &amp; installation</th>
                    <td className="win">Lightweight rolls — unroll, staple/screw, tape seams</td>
                    <td>Heavier panels; more labour and PPE</td>
                  </tr>
                  <tr>
                    <th>Maintenance</th>
                    <td className="win">Maintenance-free once installed</td>
                    <td>May need periodic replacement if wet or compressed</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div
              className="alx-product-specs alx-reveal"
              style={{ marginTop: 26, gap: 10 }}
            >
              {[
                { icon: <Layers size={15} />, text: "Fire-retardant bubble film" },
                { icon: <Droplets size={15} />, text: "Water barrier — no condensation drip" },
                { icon: <Thermometer size={15} />, text: "−50 °C to +110 °C" },
                { icon: <Zap size={15} />, text: "Noticeable AC bill savings" },
                { icon: <ShieldCheck size={15} />, text: "ISO 9001 certified manufacture" },
              ].map((chip) => (
                <span
                  key={chip.text}
                  style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "10px 16px", fontSize: 13.5 }}
                >
                  {chip.icon} {chip.text}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* quote */}
        <section className="alx-section alx-quote" id="quote">
          <div className="alx-wrap alx-quote-grid">
            <div className="alx-quote-side">
              <div className="alx-reveal">
                <span className="alx-kicker">06 — Request for quote</span>
                <h2 className="alx-section-title">
                  Tell us about <span className="hl">your building</span>
                </h2>
                <p className="alx-lead" style={{ marginTop: 16 }}>
                  Share your segment and the product you have in mind — our team
                  will respond with pricing and a recommendation for your roof,
                  shed or vehicle.
                </p>
              </div>
              <a className="alx-contact-card alx-reveal" href={`tel:${PHONE1}`}>
                <span className="alx-contact-icon"><Phone size={22} /></span>
                <span>
                  <b>Call us</b>
                  <span>{PHONE1} · {PHONE2}</span>
                </span>
              </a>
              <div className="alx-contact-card alx-reveal">
                <span className="alx-contact-icon"><MapPin size={22} /></span>
                <span>
                  <b>Corporate office — New Delhi</b>
                  <span>No.2, II Floor, Shahzada Bagh, Opp. Metro Pillar 187–188, New Delhi 110035</span>
                </span>
              </div>
              <div className="alx-contact-card alx-reveal">
                <span className="alx-contact-icon"><Factory size={22} /></span>
                <span>
                  <b>Manufacturing</b>
                  <span>Raipur (CG) · Bhiwadi (RJ) — serving customers pan-India</span>
                </span>
              </div>
              <div className="alx-contact-card alx-reveal">
                <span className="alx-contact-icon"><Clock size={22} /></span>
                <span>
                  <b>Working hours</b>
                  <span>Mon – Sat, 9 am to 6 pm</span>
                </span>
              </div>
              <a
                className="alx-contact-card alx-reveal"
                href={BROCHURE}
                target="_blank"
                rel="noreferrer"
              >
                <span className="alx-contact-icon"><Download size={22} /></span>
                <span>
                  <b>Download brochure (PDF)</b>
                  <span>Full product range and specifications from alutix.com</span>
                </span>
              </a>
            </div>

            <div className="alx-form alx-reveal">
              {submitted ? (
                <div className="alx-form-success">
                  <span className="tick"><Check size={36} strokeWidth={3} /></span>
                  <h3>Thank you, {name.split(" ")[0]}!</h3>
                  <p>
                    Your enquiry is noted
                    {segment ? ` for ${segment.toLowerCase()}` : ""}
                    {quoteProduct ? ` — ${quoteProduct}` : ""}
                    {estimatedRolls !== null ? `, about ${estimatedRolls} roll(s) for ${areaNum} m²` : ""}.
                    This form does not send email or save to a CRM — send your
                    request to Alutix on WhatsApp below, or call us.
                  </p>
                  <label
                    htmlFor="alx-wa-message"
                    style={{ display: "block", fontWeight: 700, fontSize: 13.5, margin: "18px 0 6px", textAlign: "left" }}
                  >
                    Your message, ready to send
                  </label>
                  <textarea
                    id="alx-wa-message"
                    readOnly
                    value={whatsappMessage}
                    rows={7}
                    style={{ width: "100%", padding: 12, borderRadius: 12, border: "1px solid var(--line)", font: "inherit", fontSize: 13.5, background: "#fff" }}
                  />
                  <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 14 }}>
                    <a className="alx-btn alx-btn-yellow" href={whatsappUrl} target="_blank" rel="noreferrer">
                      Send via WhatsApp ↗
                    </a>
                    <button
                      type="button"
                      className="alx-btn alx-btn-teal"
                      onClick={copyWhatsAppMessage}
                    >
                      {copied ? "Copied ✓" : "Copy message"}
                    </button>
                    <a className="alx-btn alx-btn-ghost" href={`tel:${PHONE1}`}>
                      <Phone size={16} /> Call now instead
                    </a>
                    <button
                      type="button"
                      className="alx-btn alx-btn-ghost"
                      onClick={() => setSubmitted(false)}
                    >
                      Send another enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <h3>Request for Quote</h3>
                  <p className="sub">Fields marked are quick — this takes under a minute.</p>

                  <div className="alx-field-row">
                    <div className="alx-field">
                      <label htmlFor="alx-name">Your name *</label>
                      <input
                        id="alx-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rakesh Sharma"
                        autoComplete="name"
                      />
                    </div>
                    <div className="alx-field">
                      <label htmlFor="alx-phone">Phone *</label>
                      <input
                        id="alx-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 98XXXXXXXX"
                        inputMode="tel"
                        autoComplete="tel"
                      />
                    </div>
                  </div>

                  <div className="alx-field">
                    <label htmlFor="alx-email">Email (optional)</label>
                    <input
                      id="alx-email"
                      type="email"
                      placeholder="you@company.com"
                      autoComplete="email"
                    />
                  </div>

                  <div className="alx-field">
                    <label>What best describes your project?</label>
                    <div className="alx-segments">
                      {segments.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={segment === s ? "alx-segment active" : "alx-segment"}
                          onClick={() => setSegment(s)}
                          aria-pressed={segment === s}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="alx-field-row">
                    <div className="alx-field">
                      <label htmlFor="alx-product">Product of interest</label>
                      <select
                        id="alx-product"
                        value={quoteProduct}
                        onChange={(e) => setQuoteProduct(e.target.value)}
                      >
                        <option value="">Not sure — advise me</option>
                        {products.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name}
                            {p.thickness ? ` ${p.thickness}` : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="alx-field">
                      <label htmlFor="alx-city">City / Site location</label>
                      <input
                        id="alx-city"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Jaipur, Rajasthan"
                        autoComplete="address-level2"
                      />
                    </div>
                  </div>

                  <div className="alx-field">
                    <label htmlFor="alx-area">Roof area (m²) — roll estimator</label>
                    <input
                      id="alx-area"
                      value={roofArea}
                      onChange={(e) => setRoofArea(e.target.value.replace(/[^0-9.]/g, ""))}
                      placeholder="e.g. 500"
                      inputMode="decimal"
                    />
                    <p style={{ color: "var(--grey)", fontSize: 13, margin: "8px 0 0" }}>
                      {estimatedRolls !== null
                        ? `About ${estimatedRolls} roll(s) — one roll covers 48 m² (1.2 m × 40 m, Victor format). Estimate only; Alutix confirms the final quantity.`
                        : "One roll covers 48 m² (1.2 m × 40 m, Victor format). Enter your roof area for an estimate — no prices, quantity only."}
                    </p>
                  </div>

                  <div className="alx-field">
                    <label htmlFor="alx-msg">Requirement details</label>
                    <textarea
                      id="alx-msg"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Approx. roof size, quantity, timeline…"
                    />
                  </div>

                  {formError ? (
                    <p className="err" role="alert" style={{ margin: "0 0 14px", color: "#b42318", fontWeight: 600 }}>
                      {formError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="alx-btn alx-btn-yellow"
                    style={{ width: "100%", minHeight: 56 }}
                  >
                    Get a Quote <ArrowRight size={18} />
                  </button>
                  <p style={{ color: "var(--grey)", fontSize: 13, margin: "12px 0 0", textAlign: "center" }}>
                    Submitting composes a WhatsApp message to Alutix — this form does not send email.
                    Prefer to talk? <a href={`tel:${PHONE1}`} style={{ color: "var(--teal)", fontWeight: 700 }}>{PHONE1}</a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* clients marquee */}
        <div
          className="alx-marquee"
          style={{ background: "#fff", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", color: "var(--teal)" }}
          aria-label="Clients and exhibitions"
        >
          <div className="alx-marquee-track">
            {[...clients, ...clients].map((c, i) => (
              <span key={i}>
                {c} <i />
              </span>
            ))}
          </div>
        </div>

        {/* faq */}
        <section className="alx-section" id="faq" style={{ paddingTop: 72 }}>
          <div className="alx-wrap" style={{ maxWidth: 860 }}>
            <div className="alx-section-head center alx-reveal">
              <span className="alx-kicker">07 — Questions</span>
              <h2 className="alx-section-title">
                Before you <span className="hl">roll it out</span>
              </h2>
            </div>
            {faqs.map((faq, i) => {
              const open = faqOpen === i;
              return (
                <div key={faq.q} className={open ? "alx-faq-item open alx-reveal" : "alx-faq-item alx-reveal"}>
                  <button
                    type="button"
                    className="alx-faq-q"
                    aria-expanded={open}
                    onClick={() => setFaqOpen(open ? -1 : i)}
                  >
                    {faq.q}
                    <span className="chev">
                      <ChevronDown size={19} style={{ transform: open ? "rotate(180deg)" : undefined, transition: "transform .35s ease" }} />
                    </span>
                  </button>
                  <div className="alx-faq-a">
                    <div>
                      <p>{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* final CTA */}
        <section style={{ padding: "0 0 90px" }}>
          <div className="alx-wrap">
            <div
              className="alx-reveal"
              style={{
                background: "linear-gradient(120deg, var(--deep), var(--teal) 55%, var(--teal-2))",
                borderRadius: 28,
                padding: "clamp(30px, 5vw, 56px)",
                color: "#fff",
                display: "flex",
                flexWrap: "wrap",
                gap: 24,
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ maxWidth: 560 }}>
                <h2
                  className="alx-h"
                  style={{ fontSize: "clamp(26px, 3.6vw, 40px)", fontWeight: 800, margin: "0 0 10px", lineHeight: 1.1 }}
                >
                  Cooler buildings. Lower bills. Zero maintenance.
                </h2>
                <p style={{ margin: 0, color: "#c2dae3", lineHeight: 1.65 }}>
                  Tell us about your shed, farm, hall or vehicle — we will
                  recommend the right Alutix roll and quote it pan-India.
                </p>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="alx-btn alx-btn-yellow" href="#quote">
                  Request Quote <ArrowRight size={17} />
                </a>
                <a className="alx-btn" href={`tel:${PHONE1}`} style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.3)" }}>
                  <Phone size={16} /> {PHONE1}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* footer */}
      <footer className="alx-footer" id="contact">
        <div className="alx-wrap">
          <div className="alx-footer-grid">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="logo" src="/alutix/brand/logo.png" alt="Alutix Insulations" />
              <p>
                India’s aluminium air-bubble (thermal reflective) insulation —
                reflecting up to 97% of radiant heat for metal buildings,
                poultry farms, homes, transport and packaging since our first
                plant at Raipur.
              </p>
              <p style={{ marginTop: 14 }}>
                <a href={BROCHURE} target="_blank" rel="noreferrer" style={{ display: "inline-flex", gap: 8, alignItems: "center", color: "#ffc42e", fontWeight: 700 }}>
                  <Download size={16} /> Download brochure (PDF)
                </a>
              </p>
            </div>
            <div>
              <h4>Products</h4>
              <a href="#products">Air Bubble Insulation</a>
              <a href="#products">Victor · Classic · Noble</a>
              <a href="#products">Star · Master · Prime</a>
              <a href="#products">Trio · Pro</a>
              <a href="#products">Packaging Material</a>
              <a href="#products">Aluminium Foil Tape</a>
              <a href="#products">Accessories</a>
            </div>
            <div>
              <h4>Applications</h4>
              {applications.slice(0, 6).map((a) => (
                <a key={a.id} href="#applications">{a.title}</a>
              ))}
            </div>
            <div>
              <h4>Contact</h4>
              <p style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <MapPin size={17} style={{ flex: "none", marginTop: 3, color: "#ffc42e" }} />
                <span>
                  <b style={{ color: "#fff" }}>Corporate office</b>
                  <br />
                  No.2, II Floor, Shahzada Bagh, Opp. Metro Pillar 187–188, New Delhi 110035
                </span>
              </p>
              <p style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <Factory size={17} style={{ flex: "none", marginTop: 3, color: "#ffc42e" }} />
                <span>
                  <b style={{ color: "#fff" }}>Plants</b>
                  <br />
                  Raipur, Chhattisgarh · Bhiwadi, Rajasthan
                </span>
              </p>
              <p style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                <Phone size={17} style={{ flex: "none", marginTop: 3, color: "#ffc42e" }} />
                <span>
                  <a href={`tel:${PHONE1}`} style={{ display: "inline", padding: 0 }}>{PHONE1}</a>
                  <br />
                  <a href={`tel:${PHONE2}`} style={{ display: "inline", padding: 0 }}>{PHONE2}</a>
                </span>
              </p>
              <p style={{ display: "flex", gap: 10 }}>
                <Clock size={17} style={{ flex: "none", marginTop: 3, color: "#ffc42e" }} />
                <span>Mon – Sat: 9 am to 6 pm</span>
              </p>
              <p style={{ display: "flex", gap: 10, marginTop: 12 }}>
                <Mail size={17} style={{ flex: "none", marginTop: 3, color: "#ffc42e" }} />
                <span>ISO 9001 certified company</span>
              </p>
            </div>
          </div>
          <div className="alx-footer-word" aria-hidden="true">ALUTIX</div>
          <div className="alx-footer-bottom">
            <span>© {new Date().getFullYear()} Alutix Insulations — redesign concept built on alutix.com content.</span>
            <span>Original site: <a href="https://www.alutix.com/" target="_blank" rel="noreferrer" style={{ display: "inline", padding: 0, color: "#ffc42e" }}>alutix.com</a></span>
          </div>
        </div>
      </footer>

      {/* mobile sticky bar */}
      <nav className="alx-mobile-bar" aria-label="Quick actions">
        <a className="call" href={`tel:${PHONE1}`}>
          <Phone size={18} /> Call Now
        </a>
        <a className="quote" href="#quote">
          Get Quote <ArrowRight size={17} />
        </a>
      </nav>
    </div>
  );
}
