import { useState, useRef } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,700;0,9..144,900;1,9..144,300;1,9..144,700&family=Manrope:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --orange: #E8500A;
    --orange-soft: #FDF0EA;
    --black: #111111;
    --gray: #6B6B6B;
    --border: #E5E5E5;
    --bg: #FFFFFF;
    --bg-warm: #F9F7F4;
  }

  body {
    background: var(--bg);
    color: var(--black);
    font-family: 'Manrope', sans-serif;
    font-weight: 400;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 56px;
    border-bottom: 1px solid var(--border);
    position: sticky;
    top: 0;
    background: rgba(255,255,255,.97);
    backdrop-filter: blur(8px);
    z-index: 100;
  }
  .nav-logo { display: flex; align-items: center; gap: 10px; }
  .nav-logo-text {
    font-family: 'Fraunces', serif;
    font-size: 20px; font-weight: 700;
    color: var(--black); letter-spacing: -.3px;
  }
  .nav-right { display: flex; align-items: center; gap: 28px; }
  .nav-link {
    font-size: 14px; color: var(--gray);
    text-decoration: none; font-weight: 500;
    transition: color .15s; white-space: nowrap;
  }
  .nav-link:hover { color: var(--black); }
  .nav-cta {
    background: var(--orange); color: #fff;
    border: none; border-radius: 8px;
    padding: 10px 20px; font-size: 14px; font-weight: 600;
    font-family: 'Manrope', sans-serif;
    cursor: pointer; white-space: nowrap;
    transition: opacity .15s;
  }
  .nav-cta:hover { opacity: .85; }

  /* HERO */
  .hero {
    display: grid;
    grid-template-columns: 1fr 420px;
    min-height: 600px;
    border-bottom: 1px solid var(--border);
  }
  .hero-left {
    padding: 64px 56px;
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 40px;
  }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 12px; font-weight: 600; letter-spacing: .08em;
    color: var(--orange); text-transform: uppercase;
  }
  .eyebrow-dot {
    width: 6px; height: 6px; border-radius: 50%;
    background: var(--orange); flex-shrink: 0;
    animation: blink 2s infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:.25} }

  .hero-h1 {
    font-family: 'Fraunces', serif;
    font-size: clamp(52px, 5.5vw, 80px);
    font-weight: 900; line-height: .95;
    letter-spacing: -2.5px; color: var(--black);
  }
  .hero-h1 em { font-style: italic; color: var(--orange); font-weight: 300; }

  .hero-sub {
    font-size: 16px; color: var(--gray);
    line-height: 1.65; font-weight: 400;
    max-width: 460px;
  }

  .form-row { display: flex; gap: 8px; max-width: 460px; }
  .fi {
    flex: 1; border: 1.5px solid var(--border);
    border-radius: 8px; padding: 13px 16px;
    font-size: 15px; color: var(--black);
    font-family: 'Manrope', sans-serif;
    outline: none; transition: border-color .15s;
    min-width: 0;
  }
  .fi:focus { border-color: var(--orange); }
  .fi::placeholder { color: #BBBBBB; }
  .fb {
    background: var(--black); color: #fff;
    border: none; border-radius: 8px;
    padding: 13px 22px; font-size: 14px; font-weight: 600;
    font-family: 'Manrope', sans-serif;
    cursor: pointer; white-space: nowrap;
    transition: background .15s; flex-shrink: 0;
  }
  .fb:hover { background: var(--orange); }
  .fb:disabled { opacity: .5; cursor: not-allowed; background: var(--black); }

  .proof {
    display: flex; align-items: center; gap: 10px;
    font-size: 13px; color: var(--gray);
  }
  .avatars { display: flex; }
  .av {
    width: 28px; height: 28px; border-radius: 50%;
    border: 2px solid #fff; margin-left: -9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 10px; font-weight: 700; color: #fff;
    flex-shrink: 0;
  }
  .av:first-child { margin-left: 0; }

  .success {
    font-size: 14px; color: #1E6B40; font-weight: 500;
    display: flex; align-items: center; gap: 8px;
  }

  /* HERO RIGHT */
  .hero-right {
    padding: 40px 32px;
    background: var(--bg-warm);
    display: flex; flex-direction: column;
    gap: 14px; justify-content: center;
  }
  .panel-lbl {
    font-size: 11px; font-weight: 600; letter-spacing: .07em;
    color: var(--gray); text-transform: uppercase; margin-bottom: 2px;
  }
  .scard {
    background: #fff; border: 1px solid var(--border);
    border-radius: 14px; padding: 20px;
  }
  .scard-top {
    display: flex; align-items: flex-start;
    justify-content: space-between; gap: 8px; margin-bottom: 14px;
  }
  .pi h4 { font-size: 14px; font-weight: 600; color: var(--black); margin-bottom: 2px; }
  .pi span { font-size: 12px; color: var(--gray); }
  .pill { font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 20px; white-space: nowrap; flex-shrink: 0; }
  .pill-o { background: var(--orange-soft); color: var(--orange); }
  .pill-g { background: #EAFAF1; color: #1A7A4A; }
  .soffer {
    background: var(--bg-warm); border-radius: 8px;
    padding: 11px 13px; font-size: 13px; color: var(--black);
    line-height: 1.5; border-left: 3px solid var(--orange);
  }
  .soffer-gray { border-left-color: #CCCCCC; }
  .soffer span {
    font-size: 11px; color: var(--gray); display: block;
    margin-bottom: 3px; font-weight: 600;
    text-transform: uppercase; letter-spacing: .04em;
  }
  .sdiv { display: flex; align-items: center; gap: 8px; margin: 8px 0; }
  .sdiv-line { flex: 1; height: 1px; background: var(--border); }

  /* NUMBERS */
  .nums {
    display: grid; grid-template-columns: repeat(3,1fr);
    border-bottom: 1px solid var(--border);
  }
  .num-block { padding: 52px 56px; border-right: 1px solid var(--border); }
  .num-block:last-child { border-right: none; }
  .num-big {
    font-family: 'Fraunces', serif;
    font-size: 60px; font-weight: 900;
    line-height: 1; color: var(--black);
    letter-spacing: -2px; margin-bottom: 8px;
  }
  .num-big span { color: var(--orange); }
  .num-lbl { font-size: 14px; color: var(--gray); line-height: 1.5; }

  /* HOW */
  .how { padding: 96px 56px; border-bottom: 1px solid var(--border); }
  .sec-hdr {
    display: flex; align-items: flex-end;
    justify-content: space-between; margin-bottom: 56px; gap: 32px;
  }
  .sec-title {
    font-family: 'Fraunces', serif;
    font-size: clamp(36px, 4vw, 52px);
    font-weight: 900; line-height: 1.05;
    letter-spacing: -1.5px; color: var(--black);
  }
  .sec-title em { font-style: italic; font-weight: 300; color: var(--orange); }
  .sec-desc {
    font-size: 15px; color: var(--gray);
    max-width: 240px; line-height: 1.65; text-align: right; flex-shrink: 0;
  }
  .steps {
    display: grid; grid-template-columns: repeat(3,1fr);
    border: 1px solid var(--border); border-radius: 16px; overflow: hidden;
  }
  .step {
    padding: 36px 32px; border-right: 1px solid var(--border);
    transition: background .2s;
  }
  .step:last-child { border-right: none; }
  .step:hover { background: var(--bg-warm); }
  .step-n {
    font-size: 11px; font-weight: 600; color: var(--orange);
    margin-bottom: 20px; letter-spacing: .08em; text-transform: uppercase;
  }
  .step-ico {
    width: 40px; height: 40px; border-radius: 10px;
    background: var(--orange-soft);
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 18px;
  }
  .step-h {
    font-family: 'Fraunces', serif;
    font-size: 21px; font-weight: 700; color: var(--black);
    margin-bottom: 10px; letter-spacing: -.3px; line-height: 1.15;
  }
  .step-p { font-size: 14px; color: var(--gray); line-height: 1.7; }

  /* EXAMPLES */
  .exs {
    padding: 96px 56px;
    background: var(--bg-warm);
    border-bottom: 1px solid var(--border);
  }
  .ex-grid {
    display: grid; grid-template-columns: repeat(3,1fr);
    gap: 16px; margin-top: 56px;
  }
  .ex-card {
    background: #fff; border: 1px solid var(--border);
    border-radius: 16px; padding: 26px;
    transition: transform .2s, box-shadow .2s;
  }
  .ex-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,.06); }
  .ex-tag {
    font-size: 11px; font-weight: 600; letter-spacing: .06em;
    color: var(--gray); text-transform: uppercase; margin-bottom: 16px;
  }
  .ex-people { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 16px; }
  .ex-p { flex: 1; min-width: 0; }
  .ex-p-name { font-size: 14px; font-weight: 600; color: var(--black); margin-bottom: 2px; }
  .ex-p-role { font-size: 12px; color: var(--gray); line-height: 1.4; }
  .ex-deal {
    border-top: 1px solid var(--border); padding-top: 14px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .ex-item {
    display: flex; align-items: flex-start; gap: 8px;
    font-size: 13px; color: var(--black); line-height: 1.4;
  }
  .ex-dot { width: 6px; height: 6px; border-radius: 50%; margin-top: 4px; flex-shrink: 0; }

  /* MANIFESTO */
  .mani {
    padding: 112px 56px;
    border-bottom: 1px solid var(--border);
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center;
  }
  .mani-q {
    font-family: 'Fraunces', serif;
    font-size: clamp(34px, 3.5vw, 50px);
    font-weight: 900; line-height: 1.08;
    letter-spacing: -1.5px; color: var(--black);
  }
  .mani-q em { font-style: italic; font-weight: 300; color: var(--orange); }
  .mani-body {
    font-size: 16px; color: var(--gray);
    line-height: 1.75; font-weight: 400; margin-bottom: 20px;
  }
  .mani-body strong { color: var(--black); font-weight: 600; }
  .mani-chip {
    display: inline-flex; align-items: center; gap: 6px;
    font-size: 13px; color: var(--orange); font-weight: 600;
  }

  /* FINAL CTA */
  .cta-sec {
    padding: 96px 56px;
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 80px; align-items: center;
    border-bottom: 1px solid var(--border);
  }
  .cta-h {
    font-family: 'Fraunces', serif;
    font-size: clamp(36px, 4vw, 56px);
    font-weight: 900; letter-spacing: -1.5px;
    line-height: 1.05; color: var(--black); margin-bottom: 14px;
  }
  .cta-h em { font-style: italic; font-weight: 300; color: var(--orange); }
  .cta-p { font-size: 15px; color: var(--gray); line-height: 1.65; }
  .cta-note { font-size: 12px; color: var(--gray); margin-top: 10px; }

  /* FOOTER */
  footer {
    padding: 28px 56px;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 13px; color: var(--gray);
  }
  .fl { display: flex; align-items: center; gap: 8px; }
  .fl-txt { font-family: 'Fraunces', serif; font-size: 16px; font-weight: 700; color: var(--black); }

  /* RESPONSIVE */
  @media (max-width: 1024px) {
    .hero { grid-template-columns: 1fr 360px; }
    .num-block { padding: 40px 32px; }
    .how, .exs, .mani, .cta-sec { padding: 72px 40px; }
  }

  @media (max-width: 900px) {
    .nav { padding: 16px 24px; }
    .nav-right { gap: 12px; }
    .nav-link { display: none; }
    .nav-cta { padding: 9px 16px; font-size: 13px; }

    .hero { grid-template-columns: 1fr; min-height: auto; }
    .hero-left { padding: 48px 24px; border-right: none; gap: 28px; }
    .hero-right { display: none; }

    .nums { grid-template-columns: 1fr 1fr; }
    .num-block { padding: 32px 24px; }
    .num-block:nth-child(2) { border-right: none; }
    .num-block:nth-child(3) { grid-column: span 2; border-right: none; border-top: 1px solid var(--border); }
    .num-big { font-size: 44px; }

    .how, .exs, .mani, .cta-sec { padding: 56px 24px; }

    .sec-hdr { flex-direction: column; align-items: flex-start; gap: 12px; }
    .sec-desc { text-align: left; max-width: 100%; }

    .steps { grid-template-columns: 1fr; }
    .step { border-right: none; border-bottom: 1px solid var(--border); }
    .step:last-child { border-bottom: none; }

    .ex-grid { grid-template-columns: 1fr; }

    .mani { grid-template-columns: 1fr; gap: 36px; }
    .cta-sec { grid-template-columns: 1fr; gap: 36px; }

    .form-row { flex-direction: column; max-width: 100%; }
    .fi { width: 100%; }
    .fb { width: 100%; text-align: center; padding: 14px; }

    footer { flex-direction: column; gap: 10px; text-align: center; padding: 24px; }
  }
`;

const Logo = ({ size = 28 }) => (
  <svg width={size} height={Math.round(size * 0.78)} viewBox="0 0 46 36" fill="none">
    <path d="M5 10 Q23 2 41 10" stroke="#E8500A" strokeWidth="4" strokeLinecap="round"/>
    <polygon points="41,5 47,10 41,15" fill="#E8500A"/>
    <path d="M41 26 Q23 34 5 26" stroke="#E8500A" strokeWidth="4" strokeLinecap="round"/>
    <polygon points="5,31 -1,26 5,21" fill="#E8500A"/>
  </svg>
);

const Arrows = () => (
  <div style={{ display:"flex", flexDirection:"column", gap:3, flexShrink:0, paddingTop:2 }}>
    <svg width="22" height="13" viewBox="0 0 22 13" fill="none">
      <line x1="0" y1="4" x2="16" y2="4" stroke="#E8500A" strokeWidth="1.5"/>
      <polygon points="14,1 22,4 14,7" fill="#E8500A"/>
    </svg>
    <svg width="22" height="13" viewBox="0 0 22 13" fill="none">
      <line x1="22" y1="9" x2="6" y2="9" stroke="#BBBBBB" strokeWidth="1.5"/>
      <polygon points="8,6 0,9 8,12" fill="#BBBBBB"/>
    </svg>
  </div>
);

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink:0 }}>
    <circle cx="9" cy="9" r="8.5" stroke="#1E6B40"/>
    <path d="M5 9L8 12L13 6.5" stroke="#1E6B40" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const steps = [
  {
    n: "Step 01",
    h: "List your skill",
    p: "Tell us what you do — design, code, plumbing, photography, legal, accounting. Whatever you're good at, someone in Accra needs it right now.",
    ico: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <rect x="3" y="2" width="14" height="16" rx="2" stroke="#E8500A" strokeWidth="1.5"/>
        <line x1="7" y1="7" x2="13" y2="7" stroke="#E8500A" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="7" y1="10.5" x2="11" y2="10.5" stroke="#E8500A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "Step 02",
    h: "Find your match",
    p: "Browse people who have what you need. Send a swap offer. Negotiate terms — what you'll each deliver and by when — right inside the app.",
    ico: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="8.5" cy="8.5" r="5" stroke="#E8500A" strokeWidth="1.5"/>
        <line x1="12.5" y1="12.5" x2="17" y2="17" stroke="#E8500A" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: "Step 03",
    h: "Sign and deliver",
    p: "Lock it with an in-app contract. Deliver your side, receive theirs. Rate each other when done. Your Swaply reputation is your credit score.",
    ico: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M5 10L8.5 13.5L15 7" stroke="#E8500A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="10" cy="10" r="8" stroke="#E8500A" strokeWidth="1.5"/>
      </svg>
    ),
  },
];

const examples = [
  {
    tag: "Design × Trades",
    a: { name: "Kofi A.", role: "Graphic Designer, Accra" },
    b: { name: "Ama S.", role: "Plumber, Kumasi" },
    ao: "Full brand identity — logo, colours, cards",
    bo: "Complete bathroom refit, 2 days",
  },
  {
    tag: "Tech × Creative",
    a: { name: "Yaw M.", role: "Web Developer, Accra" },
    b: { name: "Abena K.", role: "Photographer, Tema" },
    ao: "Portfolio website + 6 months hosting",
    bo: "Half-day shoot, 30 edited photos",
  },
  {
    tag: "Finance × Trades",
    a: { name: "Efua T.", role: "Accountant, Accra" },
    b: { name: "Kweku B.", role: "Electrician, East Legon" },
    ao: "Full tax filing + bookkeeping setup",
    bo: "Full office rewiring",
  },
];

export default function Swaply() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const ctaRef = useRef(null);

  const submit = (e) => {
    e?.preventDefault();
    if (!email.includes("@") || done) return;
    setLoading(true);
    setTimeout(() => { setDone(true); setLoading(false); }, 800);
  };

  const scrollCta = () => {
    ctaRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => ctaRef.current?.querySelector("input")?.focus(), 500);
  };

  const Form = () => (
    <>
      {!done ? (
        <>
          <form className="form-row" onSubmit={submit}>
            <input
              className="fi"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <button className="fb" type="submit" disabled={loading}>
              {loading ? "..." : "Get early access"}
            </button>
          </form>
          <div className="proof" style={{ marginTop: 14 }}>
            <div className="avatars">
              {[["#E8500A","KA"],["#222","YM"],["#1E6B40","AB"],["#7B5EA7","EK"]].map(([bg, init], i) => (
                <div key={i} className="av" style={{ background: bg }}>{init}</div>
              ))}
            </div>
            <span>312 people already waiting in Accra</span>
          </div>
        </>
      ) : (
        <div className="success">
          <Check/>
          You're on the list — we'll reach you when Accra launches.
        </div>
      )}
    </>
  );

  return (
    <>
      <style>{css}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-logo">
          <Logo/>
          <span className="nav-logo-text">Swaply</span>
        </div>
        <div className="nav-right">
          <a className="nav-link" href="#how">How it works</a>
          <a className="nav-link" href="#who">For who</a>
          <button className="nav-cta" onClick={scrollCta}>Join waitlist</button>
        </div>
      </nav>

      {/* HERO */}
      <div className="hero">
        <div className="hero-left">
          <div className="eyebrow">
            <span className="eyebrow-dot"/>
            Launching in Accra · Join the waitlist
          </div>
          <h1 className="hero-h1">
            Your work<br/>is your<br/><em>currency.</em>
          </h1>
          <p className="hero-sub">
            Swaply is where skilled people trade services — no cash required. Structured deals, real contracts, honest ratings. A designer swaps with a plumber. A developer swaps with a photographer. Everyone wins.
          </p>
          <Form/>
        </div>

        <div className="hero-right">
          <div className="panel-lbl">Live swaps</div>

          <div className="scard">
            <div className="scard-top">
              <div className="pi">
                <h4>Kofi Asante</h4>
                <span>Graphic Designer · Accra</span>
              </div>
              <span className="pill pill-o">Offer sent</span>
            </div>
            <div className="soffer"><span>Offering</span>Brand identity — logo, colours, business cards</div>
            <div className="sdiv"><div className="sdiv-line"/><Arrows/><div className="sdiv-line"/></div>
            <div className="soffer soffer-gray"><span>Wants</span>Full bathroom refit — tiling, pipes, fittings</div>
          </div>

          <div className="scard">
            <div className="scard-top">
              <div className="pi">
                <h4>Abena Kusi</h4>
                <span>Photographer · Tema</span>
              </div>
              <span className="pill pill-g">Deal signed</span>
            </div>
            <div className="soffer"><span>Traded</span>Half-day shoot + 30 edited photos</div>
            <div className="sdiv"><div className="sdiv-line"/><Arrows/><div className="sdiv-line"/></div>
            <div className="soffer soffer-gray"><span>Received</span>Portfolio website + 6 months hosting</div>
          </div>

          <div style={{ fontSize:12, color:"#AAAAAA", textAlign:"center", marginTop:4 }}>
            Updated live · Accra, Ghana
          </div>
        </div>
      </div>

      {/* NUMBERS */}
      <div className="nums">
        <div className="num-block">
          <div className="num-big">0<span>%</span></div>
          <div className="num-lbl">Cash needed to make a deal</div>
        </div>
        <div className="num-block">
          <div className="num-big"><span>#1</span></div>
          <div className="num-lbl">Service barter platform built for Africa</div>
        </div>
        <div className="num-block">
          <div className="num-big">2<span>min</span></div>
          <div className="num-lbl">To list your skills and start swapping</div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how" id="how">
        <div className="sec-hdr">
          <h2 className="sec-title">Three steps.<br/><em>Zero cash.</em></h2>
          <p className="sec-desc">We've made the whole thing simple. List, match, sign. That's it.</p>
        </div>
        <div className="steps">
          {steps.map(s => (
            <div key={s.n} className="step">
              <div className="step-n">{s.n}</div>
              <div className="step-ico">{s.ico}</div>
              <h3 className="step-h">{s.h}</h3>
              <p className="step-p">{s.p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* EXAMPLES */}
      <div className="exs" id="who">
        <div className="sec-hdr">
          <h2 className="sec-title">Real swaps.<br/><em>Real people.</em></h2>
          <p className="sec-desc">The kinds of deals that happen on Swaply every day.</p>
        </div>
        <div className="ex-grid">
          {examples.map((ex, i) => (
            <div key={i} className="ex-card">
              <div className="ex-tag">{ex.tag}</div>
              <div className="ex-people">
                <div className="ex-p">
                  <div className="ex-p-name">{ex.a.name}</div>
                  <div className="ex-p-role">{ex.a.role}</div>
                </div>
                <Arrows/>
                <div className="ex-p" style={{ textAlign:"right" }}>
                  <div className="ex-p-name">{ex.b.name}</div>
                  <div className="ex-p-role">{ex.b.role}</div>
                </div>
              </div>
              <div className="ex-deal">
                <div className="ex-item">
                  <div className="ex-dot" style={{ background:"#E8500A" }}/>
                  <span>{ex.ao}</span>
                </div>
                <div className="ex-item">
                  <div className="ex-dot" style={{ background:"#BBBBBB" }}/>
                  <span>{ex.bo}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MANIFESTO */}
      <div className="mani">
        <h2 className="mani-q">
          Why should cash decide who gets access to <em>your skills?</em>
        </h2>
        <div>
          <p className="mani-body">
            Ghana's economy runs on <strong>relationships and trust.</strong> People have always helped each other — a cousin who fixes your car, a friend who designs your flyer. Swaply makes that formal, fair, and scalable.
          </p>
          <p className="mani-body">
            We're not replacing money. We're giving <strong>skilled people</strong> a way to access services they need, even when cash is tight. Your skills are real value. They deserve to be treated that way.
          </p>
          <span className="mani-chip">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="7" cy="7" r="6" stroke="#E8500A" strokeWidth="1.2"/>
              <path d="M4.5 7L6.5 9L9.5 5" stroke="#E8500A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Built in Accra, for Accra
          </span>
        </div>
      </div>

      {/* FINAL CTA */}
      <div className="cta-sec" ref={ctaRef}>
        <div>
          <h2 className="cta-h">Ready to start <em>swapping?</em></h2>
          <p className="cta-p">
            Join the waitlist. Be first when Swaply opens in Accra. No spam — just one email when we launch.
          </p>
        </div>
        <div>
          <Form/>
          {!done && <p className="cta-note">No spam. Just one email when we go live.</p>}
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="fl">
          <Logo size={20}/>
          <span className="fl-txt">Swaply</span>
        </div>
        <span style={{ fontStyle:"italic" }}>Your work is your currency.</span>
        <span>© 2026 Swaply · Built in Accra</span>
      </footer>
    </>
  );
}