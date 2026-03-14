"use client";
import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.fromTo(footerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6,
        scrollTrigger: { trigger: footerRef.current!, start: "top 95%" } }
    );
  }, []);

  return (
    <footer ref={footerRef} style={{
      borderTop: "1px solid rgba(255,255,255,0.05)",
      padding: "28px 40px",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: 12, opacity: 0,
    }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.16)", letterSpacing: "0.06em" }}>
        © 2025 Nihar Gandhi — Built with Next.js & GSAP
      </span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: "rgba(255,255,255,0.12)", letterSpacing: "0.06em", display: "flex", alignItems: "center", gap: 7 }}>
        <span className="dot" style={{ width: 4, height: 4 }} />
        RIT Dubai · May 2027
      </span>
    </footer>
  );
}
