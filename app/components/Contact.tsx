"use client";
import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

const contacts = [
  { label: "Email", value: "nihargandhi0000@gmail.com", href: "mailto:nihargandhi0000@gmail.com", note: "Fastest response" },
  { label: "LinkedIn", value: "/in/nihargandhi1485", href: "https://linkedin.com/in/nihargandhi1485", note: "Connect with me" },
  { label: "GitHub", value: "NiharGandhi", href: "https://github.com/NiharGandhi", note: "See the code" },
  { label: "Phone", value: "+971 58 274 5157", href: "tel:+971582745157", note: "Dubai, UAE" },
];

// Text scramble utility
function scrambleTo(el: HTMLElement, target: string, duration = 1.2) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#—";
  const totalFrames = Math.round(duration * 60);
  let frame = 0;
  const tick = () => {
    frame++;
    const progress = frame / totalFrames;
    const revealedChars = Math.floor(progress * target.length);
    let result = "";
    for (let i = 0; i < target.length; i++) {
      if (target[i] === " ") { result += " "; continue; }
      if (i < revealedChars) {
        result += target[i];
      } else {
        result += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = result;
    if (frame < totalFrames) requestAnimationFrame(tick);
    else el.textContent = target;
  };
  requestAnimationFrame(tick);
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scramble1Ref = useRef<HTMLSpanElement>(null);
  const scramble2Ref = useRef<HTMLSpanElement>(null);
  const svgDecoRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Heading line 1: word split ───────────────────────────────────
      if (line1Ref.current) {
        gsap.fromTo(line1Ref.current.querySelectorAll("[data-word]"),
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.07, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: line1Ref.current, start: "top 82%" } }
        );
      }

      // ── Heading line 2: scramble + word split ────────────────────────
      if (line2Ref.current) {
        gsap.fromTo(line2Ref.current.querySelectorAll("[data-word]"),
          { y: "110%", opacity: 0 },
          {
            y: "0%", opacity: 1, stagger: 0.08, duration: 0.8, ease: "power3.out",
            scrollTrigger: {
              trigger: line2Ref.current, start: "top 82%",
              onEnter: () => {
                // Fire scramble on each word
                if (scramble1Ref.current) scrambleTo(scramble1Ref.current, "build", 1.0);
                if (scramble2Ref.current) scrambleTo(scramble2Ref.current, "something.", 1.2);
              },
            },
          }
        );
      }

      // ── Sub paragraph ────────────────────────────────────────────────
      gsap.fromTo(subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out",
          scrollTrigger: { trigger: subRef.current!, start: "top 85%" } }
      );

      // ── Grid cells stagger scale up ──────────────────────────────────
      if (gridRef.current) {
        const cells = gridRef.current.querySelectorAll(".contact-cell");
        gsap.fromTo(cells,
          { scale: 0.94, opacity: 0, y: 20 },
          {
            scale: 1, opacity: 1, y: 0,
            duration: 0.6, ease: "power2.out", stagger: 0.08,
            scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
          }
        );
      }

      // ── CTA button ───────────────────────────────────────────────────
      gsap.fromTo(ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: "power2.out",
          scrollTrigger: { trigger: ctaRef.current!, start: "top 88%" } }
      );

      // ── SVG decorative paths draw in ─────────────────────────────────
      if (svgDecoRef.current) {
        const paths = svgDecoRef.current.querySelectorAll("path, circle");
        paths.forEach(path => {
          const len = (path as SVGPathElement).getTotalLength?.() ?? 100;
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut",
            scrollTrigger: { trigger: svgDecoRef.current!, start: "top 80%" },
            delay: Math.random() * 0.4,
          });
        });
      }

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} style={{ padding: "160px 40px 100px", maxWidth: 900, margin: "0 auto", position: "relative" }}>

      {/* Decorative SVG */}
      <svg ref={svgDecoRef} style={{
        position: "absolute", right: -60, top: 80,
        opacity: 0.3, pointerEvents: "none", overflow: "visible",
      }} width="120" height="200" viewBox="0 0 120 200" fill="none">
        <circle cx="60" cy="60" r="50" stroke="rgba(255,255,255,0.15)" strokeWidth="1"/>
        <path d="M10 140 Q 60 100 110 140" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <path d="M30 180 L 60 140 L 90 180" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        <circle cx="60" cy="60" r="4" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none"/>
      </svg>

      {/* Heading */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.25)" }} />
          <p className="eyebrow" style={{ margin: 0 }}>Contact</p>
        </div>

        {/* Line 1 */}
        <div ref={line1Ref} style={{
          fontFamily: "var(--font-serif)", fontWeight: 400,
          fontSize: "clamp(40px, 6vw, 72px)",
          letterSpacing: "-0.03em", lineHeight: 1.0, color: "#fff",
        }}>
          {"Let's".split(" ").map((w, i) => (
            <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
              <span className="word-inner" data-word>{w}</span>
            </span>
          ))}
        </div>

        {/* Line 2 — scramble words */}
        <div ref={line2Ref} style={{
          fontFamily: "var(--font-serif)", fontWeight: 400,
          fontSize: "clamp(40px, 6vw, 72px)",
          letterSpacing: "-0.03em", lineHeight: 1.0,
          fontStyle: "italic", color: "rgba(255,255,255,0.35)",
          marginBottom: 28,
        }}>
          <span className="word-wrap" style={{ marginRight: "0.22em" }}>
            <span className="word-inner" data-word>
              <span ref={scramble1Ref}>build</span>
            </span>
          </span>
          <span className="word-wrap">
            <span className="word-inner" data-word>
              <span ref={scramble2Ref}>something.</span>
            </span>
          </span>
        </div>

        <p ref={subRef} style={{
          fontSize: 16, fontWeight: 300,
          color: "rgba(255,255,255,0.38)",
          maxWidth: 380, lineHeight: 1.75, margin: 0, opacity: 0,
        }}>
          Open to internships, part-time roles, and interesting problems. I reply fast.
        </p>
      </div>

      {/* Grid */}
      <div ref={gridRef} style={{
        display: "grid", gridTemplateColumns: "1fr 1fr",
        border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: 14, overflow: "hidden",
        marginTop: 56,
      }} className="contact-grid">
        {contacts.map((c, i) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener"
            className="contact-cell"
            style={{
              display: "flex", flexDirection: "column", justifyContent: "space-between",
              padding: "28px", textDecoration: "none",
              borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none",
              borderRight: i % 2 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
              background: "transparent", minHeight: 120,
              transition: "background 0.2s", opacity: 0,
            }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.02)"}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "transparent"}
          >
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.18em",
              textTransform: "uppercase", color: "rgba(255,255,255,0.2)", margin: "0 0 12px",
            }}>{c.label}</p>
            <div>
              <p style={{
                fontFamily: "var(--font-sans)", fontSize: 14,
                color: "rgba(255,255,255,0.75)", fontWeight: 400, margin: "0 0 4px",
              }}>{c.value}</p>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.18)", margin: 0 }}>
                {c.note} ↗
              </p>
            </div>
          </a>
        ))}
      </div>

      {/* Resume CTA */}
      <div ref={ctaRef} style={{ marginTop: 40, display: "flex", justifyContent: "center", opacity: 0 }}>
        <a href="/resume.pdf" target="_blank" rel="noopener" className="btn btn-white" style={{ padding: "13px 36px", fontSize: 14 }}>
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path d="M6.5 1v8M3 6l3.5 3.5L10 6M1 12h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Download Resume
        </a>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .contact-cell { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.06) !important; }
          .contact-cell:last-child { border-bottom: none !important; }
        }
      `}</style>
    </section>
  );
}
