"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";

const links = ["about", "experience", "projects", "contact"];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.05 });

    // Logo slides in
    tl.fromTo(logoRef.current,
      { opacity: 0, x: -16 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
    );

    // Nav links stagger in from top
    tl.fromTo(linkRefs.current.filter(Boolean),
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, stagger: 0.07, duration: 0.5, ease: "power2.out" },
      "-=0.3"
    );

    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <nav ref={navRef} style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 40px", height: 58,
        background: scrolled ? "rgba(3,3,3,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "1px solid transparent",
        transition: "background 0.4s, border-color 0.4s",
      }}>
        <a ref={logoRef} href="#" style={{
          fontFamily: "var(--font-serif)", fontSize: 17, fontStyle: "italic",
          color: "#fff", textDecoration: "none", opacity: 0,
        }}>
          Nihar Gandhi
        </a>

        <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="nav-desktop">
          {links.map((l, i) => (
            <a key={l} href={`#${l}`} className="nav-a"
              ref={el => { linkRefs.current[i] = el; }}
              style={{ opacity: 0 }}>
              {l}
            </a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener"
            ref={el => { linkRefs.current[links.length] = el; }}
            className="btn btn-outline" style={{ padding: "7px 16px", fontSize: 11, opacity: 0 }}>
            Resume ↓
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="nav-burger"
          style={{ background: "none", border: "none", cursor: "none", color: "#fff", padding: 4 }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            {open
              ? <><line x1="3" y1="3" x2="15" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><line x1="15" y1="3" x2="3" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></>
              : <><line x1="3" y1="5" x2="15" y2="5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><line x1="3" y1="9" x2="15" y2="9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><line x1="3" y1="13" x2="15" y2="13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></>
            }
          </svg>
        </button>
      </nav>

      {open && (
        <div style={{
          position: "fixed", top: 58, left: 0, right: 0, zIndex: 99,
          background: "rgba(3,3,3,0.97)", backdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "24px 40px", display: "flex", flexDirection: "column", gap: 20,
        }}>
          {links.map(l => (
            <a key={l} href={`#${l}`} className="nav-a"
              onClick={() => setOpen(false)}
              style={{ fontSize: 16 }}>
              {l}
            </a>
          ))}
          <a href="/resume.pdf" className="btn btn-white" style={{ width: "fit-content" }}>
            Download Resume
          </a>
        </div>
      )}
    </>
  );
}
