"use client";
import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

// Word-split helper
function splitWords(text: string) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
      <span className="word-inner" data-word>{word}</span>
    </span>
  ));
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);
  const magnetRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // 1. Badge fades up
      tl.fromTo(badgeRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      );

      // 2. Line 1 — words clip up (stagger per word)
      if (line1Ref.current) {
        tl.fromTo(line1Ref.current.querySelectorAll("[data-word]"),
          { y: "105%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.08, duration: 0.75, ease: "power3.out" },
          "-=0.2"
        );
      }

      // 3. Line 2 — italic words clip up
      if (line2Ref.current) {
        tl.fromTo(line2Ref.current.querySelectorAll("[data-word]"),
          { y: "105%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.06, duration: 0.75, ease: "power3.out" },
          "-=0.55"
        );
      }

      // 4. Sub paragraph
      tl.fromTo(subRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      );

      // 5. CTAs
      tl.fromTo(ctaRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.25"
      );

      // 6. Socials + scroll hint
      tl.fromTo([socialsRef.current, scrollHintRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.5, stagger: 0.1 },
        "-=0.15"
      );

      // SVG floating shapes — infinite float loop
      if (svgRef.current) {
        const shapes = svgRef.current.querySelectorAll(".float-shape");
        shapes.forEach((shape, i) => {
          gsap.to(shape, {
            y: i % 2 === 0 ? -18 : 14,
            rotation: i % 3 === 0 ? 12 : -8,
            duration: 2.8 + i * 0.4,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
            delay: i * 0.3,
          });
        });

        // SVG paths draw on load
        const paths = svgRef.current.querySelectorAll(".draw-path");
        paths.forEach((path) => {
          const len = (path as SVGPathElement).getTotalLength?.() ?? 200;
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(path, {
            strokeDashoffset: 0,
            duration: 2,
            ease: "power2.inOut",
            delay: 1.2,
          });
        });
      }

      // Ticker slides in
      tl.fromTo(tickerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        "-=0.2"
      );
    }, sectionRef);

    // Magnetic buttons
    magnetRefs.current.forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * 0.35, y: y * 0.35, duration: 0.35, ease: "power2.out" });
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      });
    });

    return () => ctx.revert();
  }, []);

  const tickerItems = [
    "React", "Next.js", "FastAPI", "RAG", "LLMs", "PostgreSQL",
    "Python", "TypeScript", "OpenCV", "Docker", "Qdrant", "Redis",
    "React", "Next.js", "FastAPI", "RAG", "LLMs", "PostgreSQL",
    "Python", "TypeScript", "OpenCV", "Docker", "Qdrant", "Redis",
  ];

  return (
    <section ref={sectionRef} style={{
      minHeight: "100vh",
      display: "flex", flexDirection: "column",
      justifyContent: "center", alignItems: "center",
      textAlign: "center",
      padding: "110px 32px 0",
      position: "relative", overflow: "hidden",
    }}>
      {/* Decorative SVG shapes */}
      <svg ref={svgRef} style={{
        position: "absolute", inset: 0, width: "100%", height: "100%",
        pointerEvents: "none", overflow: "visible",
      }} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {/* Large circle outline — top left */}
        <circle className="float-shape" cx="80" cy="160" r="90"
          fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
        {/* Small solid circle */}
        <circle className="float-shape" cx="140" cy="220" r="6"
          fill="rgba(255,255,255,0.12)" />
        {/* Top right cross */}
        <g className="float-shape">
          <line x1="1080" y1="120" x2="1080" y2="160" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
          <line x1="1060" y1="140" x2="1100" y2="140" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
        </g>
        {/* Bottom left triangle outline */}
        <polygon className="float-shape"
          points="100,680 130,620 160,680"
          fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        {/* Right side rectangle */}
        <rect className="float-shape"
          x="1060" y="380" width="40" height="60" rx="4"
          fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        {/* Animated draw paths */}
        <path className="draw-path float-shape"
          d="M 60 400 C 100 360, 140 440, 180 400"
          fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeLinecap="round" />
        <path className="draw-path float-shape"
          d="M 1020 280 C 1060 240, 1100 320, 1140 280"
          fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" strokeLinecap="round" />
        {/* Dot grid accent — bottom right */}
        {[0,1,2,3].map(r => [0,1,2,3].map(c => (
          <circle key={`${r}-${c}`}
            cx={1060 + c * 14} cy={560 + r * 14} r="1.5"
            fill="rgba(255,255,255,0.07)" />
        )))}
      </svg>

      {/* Radial glow */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 60% 40% at 50% 40%, rgba(255,255,255,0.025) 0%, transparent 70%)",
      }} />

      <div style={{ maxWidth: 800, position: "relative", zIndex: 1 }}>
        {/* Badge */}
        <div ref={badgeRef} style={{ display: "flex", justifyContent: "center", marginBottom: 40, opacity: 0 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.18em",
            color: "rgba(255,255,255,0.35)", padding: "6px 18px",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 100, textTransform: "uppercase",
          }}>
            <span className="dot" />
            Available · Dubai, UAE
          </span>
        </div>

        {/* Line 1 — word split */}
        <div ref={line1Ref} style={{
          fontFamily: "var(--font-serif)", fontWeight: 400,
          fontSize: "clamp(52px, 9.5vw, 108px)",
          lineHeight: 0.95, letterSpacing: "-0.03em", color: "#fff",
          marginBottom: 4,
        }}>
          {splitWords("Building things")}
        </div>

        {/* Line 2 — italic word split */}
        <div ref={line2Ref} style={{
          fontFamily: "var(--font-serif)", fontWeight: 400,
          fontSize: "clamp(52px, 9.5vw, 108px)",
          lineHeight: 0.95, letterSpacing: "-0.03em",
          fontStyle: "italic", color: "rgba(255,255,255,0.35)",
          marginBottom: 32,
        }}>
          {splitWords("that ship.")}
        </div>

        <p ref={subRef} style={{
          fontFamily: "var(--font-sans)", fontWeight: 300,
          fontSize: "clamp(15px, 2vw, 17px)",
          color: "rgba(255,255,255,0.4)", maxWidth: 460,
          margin: "0 auto 40px", lineHeight: 1.75, opacity: 0,
        }}>
          CS student at RIT Dubai — RAG systems, AI tools, and production web apps.
          2+ years of hands‑on experience building for real users.
        </p>

        {/* CTA — magnetic */}
        <div ref={ctaRef} style={{
          display: "flex", gap: 12, justifyContent: "center",
          flexWrap: "wrap", opacity: 0,
        }}>
          {[
            { href: "#projects", label: "View Work →", cls: "btn-white" },
            { href: "#contact", label: "Get in Touch", cls: "btn-outline" },
            { href: "/resume.pdf", label: "Resume ↓", cls: "btn-outline", ext: true },
          ].map((b, i) => (
            <a key={b.label}
              href={b.href}
              ref={el => { magnetRefs.current[i] = el; }}
              target={b.ext ? "_blank" : undefined}
              rel={b.ext ? "noopener" : undefined}
              className={`btn ${b.cls}`}
              style={{ willChange: "transform" }}>
              {b.label}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div ref={socialsRef} style={{
          display: "flex", gap: 24, justifyContent: "center",
          marginTop: 52, opacity: 0,
        }}>
          {[
            { href: "https://github.com/NiharGandhi", icon: <GH /> },
            { href: "https://linkedin.com/in/nihargandhi1485", icon: <LI /> },
            { href: "mailto:nihargandhi0000@gmail.com", icon: <ML /> },
          ].map((s, i) => (
            <a key={i} href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener"
              style={{ color: "rgba(255,255,255,0.2)", display: "flex", textDecoration: "none", transition: "color 0.15s" }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#fff"}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.2)"}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div ref={scrollHintRef} style={{
        position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
        opacity: 0, zIndex: 2,
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: "0.22em", color: "rgba(255,255,255,0.15)", textTransform: "uppercase" }}>scroll</span>
        <div style={{
          width: 1, height: 40,
          background: "linear-gradient(to bottom, rgba(255,255,255,0.2), transparent)",
          animation: "blink 2s ease-in-out infinite",
        }} />
      </div>

      {/* Bottom ticker */}
      <div ref={tickerRef} style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "12px 0", overflow: "hidden", opacity: 0,
      }}>
        <div className="marquee-track">
          {tickerItems.map((item, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 48 }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.15em", color: "rgba(255,255,255,0.18)", textTransform: "uppercase" }}>
                {item}
              </span>
              <span style={{ width: 3, height: 3, borderRadius: "50%", background: "rgba(255,255,255,0.1)", flexShrink: 0 }} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function GH() { return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>; }
function LI() { return <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>; }
function ML() { return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>; }
