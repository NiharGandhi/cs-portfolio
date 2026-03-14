"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";

const stats = [
  { value: 3.7, display: "3.7", suffix: "", label: "GPA", decimals: 1 },
  { value: 2, display: "2+", suffix: "+", label: "Years Exp", decimals: 0 },
  { value: 7, display: "7+", suffix: "+", label: "Shipped", decimals: 0 },
  { value: 100, display: "100+", suffix: "+", label: "Hackathon Participants", decimals: 0 },
];

const row1 = ["Python", "TypeScript", "React", "Next.js", "FastAPI", "RAG", "LLMs", "OpenCV", "PyTorch", "PostgreSQL", "Docker", "Qdrant"];
const row2 = ["Redis", "MongoDB", "Node.js", "Django", "Flask", "TensorFlow", "Figma", "Framer", "CI/CD", "Microservices", "Git", "Vercel"];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const counterEls = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Eyebrow clip reveal ──────────────────────────────────────────────
      gsap.fromTo(eyebrowRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.inOut",
          scrollTrigger: { trigger: eyebrowRef.current!, start: "top 82%" } }
      );

      // ── Heading words stagger ────────────────────────────────────────────
      if (headingRef.current) {
        gsap.fromTo(headingRef.current.querySelectorAll("[data-word]"),
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.07, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
        );
      }

      // ── Bio paragraph lines fade up ──────────────────────────────────────
      gsap.fromTo(bioRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: bioRef.current!, start: "top 82%" } }
      );

      // ── Counter animation ────────────────────────────────────────────────
      stats.forEach((stat, i) => {
        const el = counterEls.current[i];
        if (!el) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.value,
          duration: 1.6,
          ease: "power2.out",
          onUpdate() {
            el.textContent = stat.decimals > 0
              ? obj.val.toFixed(stat.decimals) + stat.suffix
              : Math.round(obj.val) + stat.suffix;
          },
          scrollTrigger: { trigger: statsRef.current!, start: "top 82%", once: true },
        });
      });

      // ── Stats container scale in ─────────────────────────────────────────
      gsap.fromTo(statsRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out",
          scrollTrigger: { trigger: statsRef.current!, start: "top 83%" } }
      );

      // ── Marquee section fades in ─────────────────────────────────────────
      gsap.fromTo(marqueeRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6,
          scrollTrigger: { trigger: marqueeRef.current!, start: "top 88%" } }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} style={{ padding: "160px 0 120px", position: "relative" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 40px" }}>

        {/* Eyebrow */}
        <div ref={eyebrowRef} style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          marginBottom: 20, clipPath: "inset(0 100% 0 0)",
        }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.25)" }} />
          <p className="eyebrow" style={{ margin: 0 }}>About</p>
        </div>

        {/* Heading — word split */}
        <div ref={headingRef} style={{ marginBottom: 72 }}>
          <div style={{
            fontFamily: "var(--font-serif)", fontWeight: 400,
            fontSize: "clamp(40px, 6vw, 72px)",
            letterSpacing: "-0.03em", lineHeight: 1.0, color: "#fff",
          }}>
            <div style={{ marginBottom: 4 }}>
              {"Builder first,".split(" ").map((w, i) => (
                <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
                  <span className="word-inner" data-word>{w}</span>
                </span>
              ))}
            </div>
            <div style={{ fontStyle: "italic", color: "rgba(255,255,255,0.35)" }}>
              {"student second.".split(" ").map((w, i) => (
                <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
                  <span className="word-inner" data-word>{w}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bio + Stats grid */}
        <div style={{
          display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 80,
          marginBottom: 80, alignItems: "start",
        }} className="about-cols">
          <div ref={bioRef} style={{ opacity: 0 }}>
            <p style={{
              fontFamily: "var(--font-sans)", fontWeight: 300,
              fontSize: 17, color: "rgba(255,255,255,0.48)",
              lineHeight: 1.8, marginBottom: 20,
            }}>
              I&apos;m a Computing & IT student at{" "}
              <span style={{ color: "rgba(255,255,255,0.85)" }}>RIT Dubai</span>{" "}
              who builds production systems, not just prototypes. My focus is the
              gap between an idea and something real users depend on daily.
            </p>
            <p style={{
              fontFamily: "var(--font-sans)", fontWeight: 300,
              fontSize: 17, color: "rgba(255,255,255,0.48)", lineHeight: 1.8,
            }}>
              From{" "}
              <span style={{ color: "rgba(255,255,255,0.85)" }}>RAG pipelines</span>{" "}
              to computer vision to e-commerce — shipped across the full stack.
              I also run the{" "}
              <span style={{ color: "rgba(255,255,255,0.85)" }}>ML Society at RIT Dubai</span>{" "}
              and am organizing Vibe-a-thon, a UAE-wide 24hr AI hackathon.
            </p>
          </div>

          {/* Stats grid — counters */}
          <div ref={statsRef} style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1,
            border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14,
            overflow: "hidden", opacity: 0,
          }}>
            {stats.map((s, i) => (
              <div key={s.label} style={{
                padding: "28px 24px",
                background: "rgba(255,255,255,0.015)",
                borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
                borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
              }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 6 }}>
                  <span ref={el => { counterEls.current[i] = el; }} style={{
                    fontFamily: "var(--font-serif)", fontStyle: "italic",
                    fontSize: 36, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1,
                  }}>0</span>
                </div>
                <p style={{
                  fontFamily: "var(--font-mono)", fontSize: 9,
                  letterSpacing: "0.14em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.22)", margin: 0,
                }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Double marquee skills */}
      <div ref={marqueeRef} style={{ opacity: 0 }}>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "14px 0", marginBottom: 1, overflow: "hidden" }}>
          <div className="marquee-track">
            {[...row1, ...row1].map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 40 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.12em", color: "rgba(255,255,255,0.25)", textTransform: "uppercase", whiteSpace: "nowrap" }}>{item}</span>
                <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.12)", flexShrink: 0 }} />
              </span>
            ))}
          </div>
        </div>
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", padding: "14px 0", overflow: "hidden" }}>
          <div className="marquee-track-rev">
            {[...row2, ...row2].map((item, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: 40 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.12em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase", whiteSpace: "nowrap" }}>{item}</span>
                <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.1)", flexShrink: 0 }} />
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .about-cols { grid-template-columns: 1fr !important; gap: 40px !important; } }
      `}</style>
    </section>
  );
}
