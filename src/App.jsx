import { useState, useEffect, useRef } from "react";

const BRAND = {
  navy: "#1a2744",
  teal: "#3BBFA0",
  tealLight: "#4ECDC4",
  gold: "#E8A838",
  goldLight: "#F4C45A",
  dark: "#0d1117",
  darkCard: "#161b22",
  grey: "#8b949e",
  greyLight: "#c9d1d9",
  white: "#ffffff",
  offWhite: "#f0f6fc",
};

const NAV_ITEMS = [
  { id: "features", label: "Features" },
  { id: "industries", label: "Industries" },
  { id: "pricing", label: "Pricing" },
  { id: "case-studies", label: "Case Studies" },
  { id: "contact", label: "Get Started" },
];

const FEATURES = [
  {
    icon: "🤖",
    title: "Aria — Your AI Assistant",
    desc: "Chat or speak with Aria to manage emails, check financials, draft replies, and get actionable business insights. She knows your business inside out.",
  },
  {
    icon: "📞",
    title: "24/7 AI Receptionist",
    desc: "Never miss a call again. Your AI receptionist answers, takes messages, books appointments, and transfers urgent calls — even at 3am.",
  },
  {
    icon: "📊",
    title: "Live Financial Dashboard",
    desc: "Bank balance, P&L, cash flow, and expenses by category — synced directly from Xero, FreeAgent, or QuickBooks. Updated automatically.",
  },
  {
    icon: "📧",
    title: "Smart Email Management",
    desc: "AI categorises every email as Action Required, Informational, or Follow Up. Aria summarises your inbox in seconds and drafts replies for you.",
  },
  {
    icon: "📝",
    title: "AI Quoting & Invoicing",
    desc: "Generate professional quotes in minutes with AI-powered quantity surveying. Convert accepted quotes to invoices with one click.",
  },
  {
    icon: "📱",
    title: "Daily WhatsApp Briefing",
    desc: "Every morning at 7:30, get your business pulse — revenue, calls, emails, tasks — delivered straight to WhatsApp. Start your day informed.",
  },
];

const INDUSTRIES = [
  {
    icon: "🔧",
    title: "Trades & Construction",
    subtitle: "Plumbers, electricians, builders, contractors",
    points: [
      "AI quoting with photo upload — snap a site photo, get a professional quote",
      "Never miss a client call while you're on a job",
      "Track revenue and expenses without touching a spreadsheet",
      "Chase overdue invoices automatically",
    ],
    color: BRAND.teal,
  },
  {
    icon: "💪",
    title: "Fitness & Gyms",
    subtitle: "Gym owners, personal trainers, fitness studios",
    points: [
      "AI receptionist handles membership enquiries 24/7",
      "Financial insights — know your revenue per member",
      "Automated email responses to prospects",
      "Daily pulse shows yesterday's sign-ups, cancellations, and revenue",
    ],
    color: BRAND.gold,
  },
  {
    icon: "💼",
    title: "Professional Services",
    subtitle: "Accountants, solicitors, consultants, agencies",
    points: [
      "Smart email triage — Aria flags what needs attention",
      "Calendar booking built into your AI receptionist",
      "Client-ready financial reporting from your accounting software",
      "Voice-powered assistant for hands-free task management",
    ],
    color: BRAND.tealLight,
  },
];

const PRICING = [
  {
    tier: "Starter",
    price: "49",
    setup: "149",
    desc: "For solo traders and micro businesses",
    features: [
      "Aria AI assistant (text & voice)",
      "Smart email management",
      "Accounting sync (1 provider)",
      "Daily WhatsApp pulse",
      "Financial dashboard & insights",
      "1 business",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
  {
    tier: "Pro",
    price: "99",
    setup: "249",
    desc: "For growing businesses with 2-10 staff",
    features: [
      "Everything in Starter, plus:",
      "24/7 AI receptionist",
      "AI quoting & invoicing",
      "Calendar booking integration",
      "WhatsApp weekly briefings",
      "Voice mode for Aria",
      "Up to 3 businesses",
    ],
    cta: "Start Free Trial",
    highlight: true,
    badge: "Most Popular",
  },
  {
    tier: "Business",
    price: "199",
    setup: "499",
    desc: "For established SMEs",
    features: [
      "Everything in Pro, plus:",
      "Multi-user access",
      "Advanced AI financial analytics",
      "Priority support",
      "Dedicated onboarding session",
      "Custom Aria training",
      "Unlimited businesses",
    ],
    cta: "Start Free Trial",
    highlight: false,
  },
];

const CASE_STUDIES = [
  {
    business: "New Body Health & Fitness",
    type: "Gym & Fitness Studio",
    quote: "Business Hero completely changed how we operate. The AI receptionist handles membership enquiries while I'm training clients, and Aria gives me a financial snapshot every morning before I've finished my coffee. We've saved 15 hours a week on admin alone.",
    person: "Michael R.",
    role: "Owner",
    stats: [
      { label: "Admin hours saved/week", value: "15+" },
      { label: "Missed calls", value: "Zero" },
      { label: "Financial visibility", value: "Real-time" },
    ],
  },
  {
    business: "MSC — Multi Skilled Contractors",
    type: "Construction & Building",
    quote: "The AI quoting system is a game-changer. I used to spend entire evenings writing up quotes after being on site all day. Now I upload site photos and Business Hero generates professional quotes in minutes. My quote turnaround went from 3 days to 30 minutes.",
    person: "Michael R.",
    role: "Director",
    stats: [
      { label: "Quote turnaround", value: "30 min" },
      { label: "Quote accuracy", value: "95%+" },
      { label: "Revenue tracked", value: "£100k+" },
    ],
  },
];

function smoothScroll(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function BusinessHeroWebsite() {
  const [activeNav, setActiveNav] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = NAV_ITEMS.map((n) => document.getElementById(n.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= 120) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg = scrollY > 50;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", background: BRAND.dark, color: BRAND.white, minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />

      {/* Navigation */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: "0 2rem", transition: "all 0.3s", background: navBg ? "rgba(13,17,23,0.95)" : "transparent", backdropFilter: navBg ? "blur(20px)" : "none", borderBottom: navBg ? "1px solid rgba(59,191,160,0.1)" : "none" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", height: 72 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <img src="/logo.jpg" alt="Business Hero" style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }} />
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: "-0.02em" }}>Business <span style={{ color: BRAND.gold }}>Hero</span></span>
          </div>
          <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} onClick={() => smoothScroll(item.id)} style={{ color: activeNav === item.id ? BRAND.teal : BRAND.greyLight, fontSize: 14, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: "color 0.2s", letterSpacing: "0.01em" }}>
                {item.label}
              </a>
            ))}
            <a onClick={() => smoothScroll("contact")} style={{ background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, color: BRAND.dark, padding: "10px 24px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", textDecoration: "none", transition: "transform 0.2s" }}>
              Book a Demo
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", padding: "120px 2rem 80px" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 20%, rgba(59,191,160,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(232,168,56,0.05) 0%, transparent 60%)` }} />
        <div style={{ position: "absolute", top: "15%", right: "10%", width: 400, height: 400, borderRadius: "50%", border: `1px solid rgba(59,191,160,0.06)`, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "20%", left: "5%", width: 250, height: 250, borderRadius: "50%", border: `1px solid rgba(232,168,56,0.05)`, pointerEvents: "none" }} />

        <div style={{ maxWidth: 900, textAlign: "center", position: "relative", zIndex: 1 }}>
          <div style={{ display: "inline-block", background: "rgba(59,191,160,0.1)", border: "1px solid rgba(59,191,160,0.2)", borderRadius: 100, padding: "6px 20px", marginBottom: 32, fontSize: 13, fontWeight: 500, color: BRAND.teal, letterSpacing: "0.03em" }}>
            🚀 Now available for UK small businesses
          </div>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: 24, letterSpacing: "-0.03em" }}>
            Run your business.<br />
            <span style={{ background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>We'll handle the rest.</span>
          </h1>
          <p style={{ fontSize: "clamp(1.1rem, 2vw, 1.35rem)", color: BRAND.grey, maxWidth: 640, margin: "0 auto 40px", lineHeight: 1.7 }}>
            AI-powered emails, calls, accounting, quoting, and daily briefings — all in one app. Built for trades, fitness, and professional service businesses.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a onClick={() => smoothScroll("pricing")} style={{ background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, color: BRAND.dark, padding: "16px 36px", borderRadius: 10, fontSize: 16, fontWeight: 600, cursor: "pointer", textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: `0 4px 24px rgba(59,191,160,0.3)` }}>
              Start Free Trial
            </a>
            <a onClick={() => smoothScroll("features")} style={{ border: `1px solid rgba(139,148,158,0.3)`, color: BRAND.white, padding: "16px 36px", borderRadius: 10, fontSize: 16, fontWeight: 500, cursor: "pointer", textDecoration: "none", transition: "border-color 0.2s" }}>
              See Features ↓
            </a>
          </div>
          <p style={{ marginTop: 20, fontSize: 13, color: BRAND.grey }}>
            <span style={{ color: BRAND.gold }}>⭐ Launch offer:</span> First 5 businesses get their first month free
          </p>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section style={{ borderTop: `1px solid rgba(59,191,160,0.08)`, borderBottom: `1px solid rgba(59,191,160,0.08)`, padding: "24px 2rem" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "center", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
          {["Syncs with Xero, FreeAgent & QuickBooks", "AI-powered by GPT", "UK-built & GDPR compliant", "24/7 availability"].map((item, i) => (
            <span key={i} style={{ fontSize: 13, color: BRAND.grey, display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap" }}>
              <span style={{ color: BRAND.teal }}>✓</span> {item}
            </span>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{ padding: "100px 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Everything you need.<br /><span style={{ color: BRAND.teal }}>Nothing you don't.</span>
          </h2>
          <p style={{ color: BRAND.grey, fontSize: 17, maxWidth: 550, margin: "0 auto" }}>
            Replace five separate tools with one AI-powered platform. For less than the cost of a team lunch.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340, 1fr))", gap: 20 }}>
          {FEATURES.map((f, i) => (
            <div key={i} style={{ background: BRAND.darkCard, border: "1px solid rgba(59,191,160,0.08)", borderRadius: 16, padding: 32, transition: "border-color 0.3s, transform 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(59,191,160,0.25)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(59,191,160,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 19, fontWeight: 600, marginBottom: 10, letterSpacing: "-0.01em" }}>{f.title}</h3>
              <p style={{ color: BRAND.grey, fontSize: 14.5, lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Industries Section */}
      <section id="industries" style={{ padding: "100px 2rem", background: "rgba(22,27,34,0.5)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
              Built for businesses <span style={{ color: BRAND.gold }}>like yours</span>
            </h2>
            <p style={{ color: BRAND.grey, fontSize: 17, maxWidth: 550, margin: "0 auto" }}>
              Whether you're on site, in the gym, or with clients — Business Hero keeps everything running.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
            {INDUSTRIES.map((ind, i) => (
              <div key={i} style={{ background: BRAND.darkCard, border: "1px solid rgba(139,148,158,0.1)", borderRadius: 16, padding: 36, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${ind.color}, transparent)` }} />
                <div style={{ fontSize: 36, marginBottom: 16 }}>{ind.icon}</div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 600, marginBottom: 6 }}>{ind.title}</h3>
                <p style={{ color: BRAND.grey, fontSize: 14, marginBottom: 24 }}>{ind.subtitle}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {ind.points.map((p, j) => (
                    <li key={j} style={{ display: "flex", gap: 10, marginBottom: 14, fontSize: 14.5, color: BRAND.greyLight, lineHeight: 1.6 }}>
                      <span style={{ color: ind.color, flexShrink: 0, marginTop: 2 }}>✓</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: "100px 2rem", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Simple, transparent <span style={{ color: BRAND.teal }}>pricing</span>
          </h2>
          <p style={{ color: BRAND.grey, fontSize: 17, maxWidth: 550, margin: "0 auto" }}>
            No hidden fees. No long contracts. Cancel anytime. Start with a 14-day free trial.
          </p>
          <div style={{ display: "inline-block", background: "rgba(232,168,56,0.1)", border: "1px solid rgba(232,168,56,0.2)", borderRadius: 100, padding: "8px 24px", marginTop: 20, fontSize: 14, fontWeight: 500, color: BRAND.gold }}>
            🎉 Launch offer: First 5 businesses get their first month FREE
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24, alignItems: "start" }}>
          {PRICING.map((p, i) => (
            <div key={i} style={{ background: BRAND.darkCard, border: p.highlight ? `2px solid ${BRAND.teal}` : "1px solid rgba(139,148,158,0.1)", borderRadius: 20, padding: 36, position: "relative", transform: p.highlight ? "scale(1.02)" : "none" }}>
              {p.badge && (
                <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, color: BRAND.dark, padding: "6px 20px", borderRadius: 100, fontSize: 12, fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  {p.badge}
                </div>
              )}
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 600, marginBottom: 4 }}>{p.tier}</h3>
              <p style={{ color: BRAND.grey, fontSize: 14, marginBottom: 24 }}>{p.desc}</p>
              <div style={{ marginBottom: 8 }}>
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 48, fontWeight: 700 }}>£{p.price}</span>
                <span style={{ color: BRAND.grey, fontSize: 16 }}>/month</span>
              </div>
              <p style={{ color: BRAND.grey, fontSize: 13, marginBottom: 28 }}>
                + £{p.setup} one-time setup & onboarding
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px 0" }}>
                {p.features.map((f, j) => (
                  <li key={j} style={{ display: "flex", gap: 10, marginBottom: 12, fontSize: 14, color: j === 0 && i > 0 ? BRAND.teal : BRAND.greyLight, fontWeight: j === 0 && i > 0 ? 500 : 400 }}>
                    {j === 0 && i > 0 ? "" : <span style={{ color: BRAND.teal }}>✓</span>}
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a onClick={() => smoothScroll("contact")} style={{ display: "block", textAlign: "center", background: p.highlight ? `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})` : "transparent", color: p.highlight ? BRAND.dark : BRAND.teal, border: p.highlight ? "none" : `1px solid ${BRAND.teal}`, padding: "14px 0", borderRadius: 10, fontSize: 15, fontWeight: 600, cursor: "pointer", textDecoration: "none", transition: "transform 0.2s" }}>
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies */}
      <section id="case-studies" style={{ padding: "100px 2rem", background: "rgba(22,27,34,0.5)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
              Real businesses. <span style={{ color: BRAND.teal }}>Real results.</span>
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))", gap: 24 }}>
            {CASE_STUDIES.map((cs, i) => (
              <div key={i} style={{ background: BRAND.darkCard, border: "1px solid rgba(139,148,158,0.1)", borderRadius: 20, padding: 40 }}>
                <div style={{ fontSize: 13, color: BRAND.teal, fontWeight: 500, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.08em" }}>{cs.type}</div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 22, fontWeight: 600, marginBottom: 20 }}>{cs.business}</h3>
                <blockquote style={{ fontSize: 15, color: BRAND.greyLight, lineHeight: 1.8, borderLeft: `3px solid ${BRAND.teal}`, paddingLeft: 20, margin: "0 0 24px 0", fontStyle: "italic" }}>
                  "{cs.quote}"
                </blockquote>
                <p style={{ color: BRAND.grey, fontSize: 14, marginBottom: 28 }}>— {cs.person}, {cs.role}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(80px, 1fr))", gap: 16 }}>
                  {cs.stats.map((s, j) => (
                    <div key={j} style={{ textAlign: "center", padding: 16, background: "rgba(59,191,160,0.05)", borderRadius: 12, border: "1px solid rgba(59,191,160,0.08)" }}>
                      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 18, fontWeight: 700, color: BRAND.teal, marginBottom: 4 }}>{s.value}</div>
                      <div style={{ fontSize: 11, color: BRAND.grey, textTransform: "uppercase", letterSpacing: "0.05em" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={{ padding: "100px 2rem", maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Up and running in <span style={{ color: BRAND.gold }}>48 hours</span>
          </h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {[
            { step: "1", title: "Book your onboarding call", desc: "We'll learn about your business, connect your tools, and configure everything." },
            { step: "2", title: "We set up your AI team", desc: "AI receptionist trained on your services, accounting synced, email connected, WhatsApp configured." },
            { step: "3", title: "You start saving time", desc: "Aria handles your admin. You focus on what you do best — running your business." },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start", paddingBottom: 40, position: "relative" }}>
              {i < 2 && <div style={{ position: "absolute", left: 19, top: 48, bottom: 0, width: 2, background: `linear-gradient(to bottom, ${BRAND.teal}, transparent)` }} />}
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, color: BRAND.dark, flexShrink: 0 }}>
                {s.step}
              </div>
              <div>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 20, fontWeight: 600, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ color: BRAND.grey, fontSize: 15, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" style={{ padding: "100px 2rem", background: `linear-gradient(135deg, rgba(59,191,160,0.08), rgba(232,168,56,0.05))` }}>
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, marginBottom: 16, letterSpacing: "-0.02em" }}>
            Ready to unlock your time?
          </h2>
          <p style={{ color: BRAND.grey, fontSize: 17, marginBottom: 40, lineHeight: 1.7 }}>
            Book a free demo call and see how Business Hero can transform how you run your business. No commitment, no pressure — just a conversation about what's possible.
          </p>
          <form action="https://formspree.io/f/mreoddlo" method="POST" style={{ background: BRAND.darkCard, border: "1px solid rgba(59,191,160,0.15)", borderRadius: 20, padding: 40 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
              <input name="name" placeholder="Your name" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,148,158,0.2)", borderRadius: 10, padding: "14px 18px", color: BRAND.white, fontSize: 15, outline: "none" }} />
              <input name="business" placeholder="Business name" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,148,158,0.2)", borderRadius: 10, padding: "14px 18px", color: BRAND.white, fontSize: 15, outline: "none" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
              <input name="email" placeholder="Email address" type="email" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,148,158,0.2)", borderRadius: 10, padding: "14px 18px", color: BRAND.white, fontSize: 15, outline: "none" }} />
              <input name="phone" placeholder="Phone number" type="tel" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,148,158,0.2)", borderRadius: 10, padding: "14px 18px", color: BRAND.white, fontSize: 15, outline: "none" }} />
            </div>
            <select name="industry" style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(139,148,158,0.2)", borderRadius: 10, padding: "14px 18px", color: BRAND.grey, fontSize: 15, outline: "none", marginBottom: 16, appearance: "none" }}>
              <option value="">What type of business do you run?</option>
              <option>Trades & Construction</option>
              <option>Fitness & Gyms</option>
              <option>Professional Services</option>
              <option>Other</option>
            </select>
            <button type="submit" style={{ width: "100%", background: `linear-gradient(135deg, ${BRAND.teal}, ${BRAND.tealLight})`, color: BRAND.dark, padding: "16px 0", borderRadius: 10, fontSize: 16, fontWeight: 600, border: "none", cursor: "pointer", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: `0 4px 24px rgba(59,191,160,0.3)` }}>
              Book My Free Demo
            </button>
            <p style={{ marginTop: 16, fontSize: 12, color: BRAND.grey }}>
              Free 14-day trial. No credit card required. Cancel anytime.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "60px 2rem 40px", borderTop: `1px solid rgba(139,148,158,0.1)` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: 40 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <img src="/logo.jpg" alt="Business Hero" style={{ width: 36, height: 36, borderRadius: 8, objectFit: "cover" }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 18 }}>Business <span style={{ color: BRAND.gold }}>Hero</span></span>
            </div>
            <p style={{ color: BRAND.grey, fontSize: 13, maxWidth: 280, lineHeight: 1.7 }}>
              AI-powered business management for UK small businesses. Your time, unlocked.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", color: BRAND.greyLight }}>Product</h4>
            {["Features", "Pricing", "Case Studies", "Book a Demo"].map((item, i) => (
              <p key={i} style={{ fontSize: 14, color: BRAND.grey, marginBottom: 10, cursor: "pointer" }}>{item}</p>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", color: BRAND.greyLight }}>Company</h4>
            {["About Us", "Privacy Policy", "Terms of Service", "Contact"].map((item, i) => (
              <p key={i} style={{ fontSize: 14, color: BRAND.grey, marginBottom: 10, cursor: "pointer" }}>{item}</p>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 16, textTransform: "uppercase", letterSpacing: "0.08em", color: BRAND.greyLight }}>Contact</h4>
            <p style={{ fontSize: 14, color: BRAND.grey, marginBottom: 10 }}>mike@business-hero.co.uk</p>
            <p style={{ fontSize: 14, color: BRAND.grey, marginBottom: 10 }}>business-hero.co.uk</p>
          </div>
        </div>
        <div style={{ maxWidth: 1200, margin: "40px auto 0", paddingTop: 24, borderTop: `1px solid rgba(139,148,158,0.08)`, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 13, color: BRAND.grey }}>© 2026 Business Hero. All rights reserved.</p>
          <p style={{ fontSize: 13, color: BRAND.grey }}>Built with ❤️ in Essex, UK</p>
        </div>
      </footer>

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        a { text-decoration: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          section { padding-left: 1.25rem !important; padding-right: 1.25rem !important; }
        }
      `}</style>
    </div>
  );
}
