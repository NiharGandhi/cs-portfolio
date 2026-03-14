"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

const exp = [
  {
    role: "Computer Vision & Web Dev Intern",
    company: "Zulkom Technologies",
    location: "Dubai, UAE",
    period: "May – Aug 2025",
    type: "Internship",
    current: false,
    bullets: [
      "Built a production Face Recognition Attendance System",
      "Emotion recognition with Python, OpenCV, MEGVII Face++ API",
      "FastAPI backend + React frontend, PostgreSQL, microservices",
    ],
    stack: ["Python", "OpenCV", "FastAPI", "React", "PostgreSQL"],
  },
  {
    role: "Freelance Website Developer",
    company: "Beans & Pods / Dallas Trading / Polreco",
    location: "Remote",
    period: "Jan 2025 – Present",
    type: "Freelance",
    current: true,
    bullets: [
      "Production sites across retail, trading, and sustainability sectors",
      "End-to-end: requirements, UI/UX design, SEO, hosting, version control",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
  },
  {
    role: "President, Machine Learning Society",
    company: "RIT Dubai",
    location: "Dubai, UAE",
    period: "Jan 2024 – Present",
    type: "Leadership",
    current: true,
    bullets: [
      "Organizing Vibe-a-thon — UAE-wide 24hr AI Hackathon",
      "Pursuing sponsorships: Noon, Oracle, Mastercard, LinkedIn",
      "Running technical workshops and managing club operations",
    ],
    stack: ["AI/ML", "Event Org", "Sponsorships"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const svgLineRef = useRef<SVGLineElement>(null);
  const svgWrapRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Eyebrow clip reveal ──────────────────────────────────────────────
      gsap.fromTo(eyebrowRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.inOut",
          scrollTrigger: { trigger: eyebrowRef.current!, start: "top 82%" } }
      );

      // ── Heading word split ────────────────────────────────────────────
      if (headingRef.current) {
        gsap.fromTo(headingRef.current.querySelectorAll("[data-word]"),
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.07, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
        );
      }

      // ── SVG vertical line draws downward (scrub) ─────────────────────
      if (svgLineRef.current && svgWrapRef.current) {
        const lineEl = svgLineRef.current;
        const totalLen = lineEl.getTotalLength?.() ?? 400;
        gsap.set(lineEl, { strokeDasharray: totalLen, strokeDashoffset: totalLen });
        gsap.to(lineEl, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: svgWrapRef.current,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1,
          },
        });

        // SVG dots pop in as line reaches each
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return;
          gsap.fromTo(dot,
            { r: 0, opacity: 0 },
            {
              r: 5, opacity: 1, duration: 0.4, ease: "back.out(2)",
              scrollTrigger: {
                trigger: rowRefs.current[i] ?? svgWrapRef.current!,
                start: "top 72%",
              },
            }
          );
        });
      }

      // ── Rows: alternating slide left / right ─────────────────────────
      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        const fromX = i % 2 === 0 ? -40 : 40;
        gsap.fromTo(row,
          { x: fromX, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.7, ease: "power2.out",
            scrollTrigger: { trigger: row, start: "top 82%" },
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} style={{ padding: "160px 0 120px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 40px" }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          marginBottom: 20, clipPath: "inset(0 100% 0 0)",
        }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.25)" }} />
          <p className="eyebrow" style={{ margin: 0 }}>Experience</p>
        </div>

        {/* Heading */}
        <div ref={headingRef} style={{ marginBottom: 72 }}>
          <div style={{
            fontFamily: "var(--font-serif)", fontWeight: 400,
            fontSize: "clamp(40px, 6vw, 72px)",
            letterSpacing: "-0.03em", lineHeight: 1.0, color: "#fff",
          }}>
            {"Where I've worked.".split(" ").map((w, i) => (
              <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
                <span className="word-inner" data-word>{w}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>

          {/* SVG line + dots */}
          <div ref={svgWrapRef} style={{
            position: "absolute", left: 0, top: 0, bottom: 0, width: 20,
          }} className="exp-svg-col">
            <svg
              width="20"
              height="100%"
              style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
              preserveAspectRatio="none"
            >
              {/* Vertical connecting line */}
              <line
                ref={svgLineRef}
                x1="10" y1="8"
                x2="10" y2="99%"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
              {/* Dots per item — positioned at 1/6, 3/6, 5/6 of height */}
              {exp.map((_, i) => (
                <circle
                  key={i}
                  ref={el => { dotRefs.current[i] = el; }}
                  cx="10"
                  cy={`${(i / (exp.length - 1)) * 88 + 6}%`}
                  r="0"
                  fill="#fff"
                  opacity="0"
                />
              ))}
            </svg>
          </div>

          {/* Rows */}
          <div style={{ paddingLeft: 40 }} className="exp-rows">
            {exp.map((e, i) => (
              <div
                key={i}
                ref={el => { rowRefs.current[i] = el; }}
                style={{
                  paddingBottom: i < exp.length - 1 ? 56 : 0,
                  opacity: 0,
                }}
              >
                {/* Header */}
                <div style={{
                  display: "flex", justifyContent: "space-between",
                  alignItems: "flex-start", flexWrap: "wrap", gap: 12,
                  marginBottom: 16,
                }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5, flexWrap: "wrap" }}>
                      <h3 style={{
                        fontFamily: "var(--font-sans)", fontWeight: 500,
                        fontSize: 17, color: "#fff", letterSpacing: "-0.02em", margin: 0,
                      }}>{e.role}</h3>
                      {e.current && (
                        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <span className="dot" style={{ width: 5, height: 5 }} />
                          <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "rgba(74,222,128,0.6)", letterSpacing: "0.1em" }}>now</span>
                        </span>
                      )}
                    </div>
                    <p style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgba(255,255,255,0.28)", margin: 0 }}>
                      {e.company} · {e.location}
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: 10, alignItems: "center", flexShrink: 0 }}>
                    <span style={{
                      fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.1em",
                      padding: "3px 9px", border: "1px solid rgba(255,255,255,0.07)",
                      borderRadius: 3, color: "rgba(255,255,255,0.28)", textTransform: "uppercase",
                    }}>{e.type}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.22)" }}>{e.period}</span>
                  </div>
                </div>

                {/* Bullets */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 7 }}>
                  {e.bullets.map((b, j) => (
                    <li key={j} style={{ display: "flex", gap: 12, fontSize: 14, color: "rgba(255,255,255,0.4)", fontWeight: 300, lineHeight: 1.65 }}>
                      <span style={{ color: "rgba(255,255,255,0.18)", flexShrink: 0 }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {e.stack.map(s => <span key={s} className="pill">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-svg-col { display: none; }
          .exp-rows { padding-left: 0 !important; }
        }
      `}</style>
    </section>
  );
}
