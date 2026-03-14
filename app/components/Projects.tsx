"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import Image from "next/image";

const projects = [
  {
    id: 1,
    name: "NOVA",
    tagline: "RAG-powered LMS",
    description: "24/7 AI course assistant with real-time professor analytics. Serves live users at RIT Dubai every day.",
    stack: ["Next.js", "FastAPI", "Qdrant", "Redis"],
    live: "https://nova4you.org",
    image: "/Nova.png",
    category: "AI / Full-Stack",
    index: "01",
  },
  {
    id: 2,
    name: "LUNA",
    tagline: "AI HR Platform",
    description: "Intelligent hiring platform for Space42. Ingests internal docs and APIs with role-based access.",
    stack: ["React", "FastAPI", "RAG"],
    live: "https://space42-luna.vercel.app",
    image: "/Luna.png",
    category: "AI / Full-Stack",
    index: "02",
  },
  {
    id: 3,
    name: "Peer Reject",
    tagline: "Multi-Agent Grant Review",
    description: "7 adversarial AI reviewers stress-test proposals. Live token streaming, severity-ranked feedback.",
    stack: ["Next.js", "K2 Think V2", "Streaming"],
    live: "https://peer-reject.vercel.app",
    image: "/PeerReject.png",
    category: "AI / Research",
    index: "03",
  },
  {
    id: 4,
    name: "Beans & Pods",
    tagline: "Production B2B E-Commerce",
    description: "B2B and B2C site for a global agricultural commodities supplier. SEO-optimized, fast.",
    stack: ["Next.js", "TypeScript", "SEO"],
    live: "https://beansandpods.com",
    image: "/BeanAndPods.png",
    category: "Web / Production",
    index: "04",
  },
  {
    id: 5,
    name: "Polreco",
    tagline: "Consumer Goods Brand Site",
    description: "Multi-product catalog for a Polish consumer goods company. Clean UI, fast, fully responsive.",
    stack: ["Next.js", "Tailwind CSS"],
    live: "https://polreco.co",
    image: "/Polreco.png",
    category: "Web / Production",
    index: "05",
  },
  {
    id: 6,
    name: "Dallas Trading",
    tagline: "B2B Trading Presence",
    description: "Professional B2B site with clear value proposition, contact pipeline, and brand consistency.",
    stack: ["Next.js", "TypeScript"],
    live: "https://dallastrading.net",
    image: "/DallasTrading.png",
    category: "Web / Production",
    index: "06",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // ── Eyebrow + heading animate in before pin ──────────────────────
      gsap.fromTo(eyebrowRef.current,
        { clipPath: "inset(0 100% 0 0)" },
        { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power3.inOut",
          scrollTrigger: { trigger: eyebrowRef.current!, start: "top 82%" } }
      );
      if (headingRef.current) {
        gsap.fromTo(headingRef.current.querySelectorAll("[data-word]"),
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, stagger: 0.07, duration: 0.8, ease: "power3.out",
            scrollTrigger: { trigger: headingRef.current, start: "top 80%" } }
        );
      }

      // ── Horizontal scroll pin ─────────────────────────────────────────
      const track = trackRef.current!;
      const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);

      const horizontalTween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: pinWrapRef.current!,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          invalidateOnRefresh: true,
          onUpdate(self) {
            // Progress bar
            if (progressBarRef.current) {
              gsap.set(progressBarRef.current, { scaleX: self.progress });
            }
          },
        },
      });

      // ── Per-card reveal (clip-path) as they enter viewport ───────────
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(card,
          { clipPath: "inset(0 100% 0 0 round 14px)" },
          {
            clipPath: "inset(0 0% 0 0 round 14px)",
            duration: 1, ease: "power3.inOut",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              start: "left 90%",
              end: "left 30%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      // ── Image parallax inside each card ──────────────────────────────
      imgRefs.current.forEach((img) => {
        if (!img) return;
        gsap.fromTo(img,
          { x: "-8%" },
          {
            x: "8%",
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement!,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef}>

      {/* Header — outside pin so it's visible before */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "160px 40px 64px" }}>
        <div ref={eyebrowRef} style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          marginBottom: 20, clipPath: "inset(0 100% 0 0)",
        }}>
          <div style={{ width: 24, height: 1, background: "rgba(255,255,255,0.25)" }} />
          <p className="eyebrow" style={{ margin: 0 }}>Projects</p>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
          <div ref={headingRef}>
            <div style={{
              fontFamily: "var(--font-serif)", fontWeight: 400,
              fontSize: "clamp(40px, 6vw, 72px)",
              letterSpacing: "-0.03em", lineHeight: 1.0, color: "#fff",
            }}>
              {"Things I've built.".split(" ").map((w, i) => (
                <span key={i} className="word-wrap" style={{ marginRight: "0.22em" }}>
                  <span className="word-inner" data-word>{w}</span>
                </span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: "0.1em" }}>
              SCROLL TO EXPLORE
            </span>
            <svg width="32" height="12" viewBox="0 0 32 12" fill="none">
              <path d="M0 6h30M25 1l5 5-5 5" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Pinned horizontal scroll */}
      <div ref={pinWrapRef} style={{ height: "100vh", overflow: "hidden", position: "relative" }}>

        {/* Progress bar */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 1,
          background: "rgba(255,255,255,0.06)", zIndex: 10,
        }}>
          <div ref={progressBarRef} style={{
            height: "100%", background: "rgba(255,255,255,0.5)",
            transformOrigin: "left", transform: "scaleX(0)",
          }} />
        </div>

        {/* Track */}
        <div
          ref={trackRef}
          style={{
            display: "flex",
            alignItems: "center",
            height: "100%",
            paddingLeft: "max(40px, calc((100vw - 1100px) / 2))",
            gap: 24,
            willChange: "transform",
          }}
        >
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={el => { cardRefs.current[i] = el; }}
              style={{
                flexShrink: 0,
                width: "min(440px, 80vw)",
                height: "72vh",
                borderRadius: 14,
                overflow: "hidden",
                background: "#0c0c0c",
                border: "1px solid rgba(255,255,255,0.07)",
                display: "flex",
                flexDirection: "column",
                clipPath: "inset(0 100% 0 0 round 14px)",
                position: "relative",
              }}
            >
              {/* Image with parallax container */}
              <div style={{
                flex: "0 0 58%",
                overflow: "hidden",
                position: "relative",
              }}>
                <div
                  ref={el => { imgRefs.current[i] = el; }}
                  style={{
                    position: "absolute",
                    inset: "-10% -12%",
                    width: "124%",
                    height: "120%",
                  }}
                >
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    style={{ objectFit: "cover", objectPosition: "top" }}
                    sizes="500px"
                    priority={i < 2}
                  />
                  {/* Image overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "linear-gradient(to bottom, transparent 50%, #0c0c0c 100%)",
                  }} />
                </div>

                {/* Index number */}
                <span style={{
                  position: "absolute", top: 16, left: 20,
                  fontFamily: "var(--font-mono)", fontSize: 10,
                  color: "rgba(255,255,255,0.4)", letterSpacing: "0.1em",
                  zIndex: 2,
                }}>{project.index}</span>

                {/* Category badge */}
                <span style={{
                  position: "absolute", top: 16, right: 16,
                  fontFamily: "var(--font-mono)", fontSize: 9,
                  letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "rgba(255,255,255,0.5)",
                  padding: "4px 10px",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 4,
                  background: "rgba(0,0,0,0.4)",
                  backdropFilter: "blur(8px)",
                  zIndex: 2,
                }}>{project.category}</span>
              </div>

              {/* Info */}
              <div style={{
                flex: 1, padding: "20px 24px 24px",
                display: "flex", flexDirection: "column", justifyContent: "space-between",
              }}>
                <div>
                  <h3 style={{
                    fontFamily: "var(--font-serif)", fontWeight: 400,
                    fontSize: 24, letterSpacing: "-0.02em",
                    color: "#fff", margin: "0 0 4px",
                    fontStyle: "italic",
                  }}>{project.name}</h3>
                  <p style={{
                    fontFamily: "var(--font-sans)", fontSize: 12,
                    color: "rgba(255,255,255,0.4)", fontWeight: 300,
                    lineHeight: 1.6, margin: "0 0 14px",
                  }}>{project.description}</p>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {project.stack.map(s => <span key={s} className="pill">{s}</span>)}
                  </div>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: 36, height: 36, borderRadius: "50%",
                      border: "1px solid rgba(255,255,255,0.12)",
                      color: "rgba(255,255,255,0.5)",
                      transition: "all 0.2s", flexShrink: 0,
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = "#fff";
                      el.style.color = "#000";
                      el.style.borderColor = "#fff";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLAnchorElement;
                      el.style.background = "transparent";
                      el.style.color = "rgba(255,255,255,0.5)";
                      el.style.borderColor = "rgba(255,255,255,0.12)";
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 11L11 1M11 1H5M11 1V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* End cap */}
          <div style={{
            flexShrink: 0, width: "max(40px, calc((100vw - 1100px) / 2))",
            height: 1,
          }} />
        </div>
      </div>
    </section>
  );
}
