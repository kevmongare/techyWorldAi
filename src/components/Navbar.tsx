import React, { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "../constants";

interface NavbarProps {
  onAdminClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onAdminClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, menuOpen ? 300 : 0); // wait for menu close animation
  };

  const textColor = scrolled ? "#0d0d0d" : "#ffffff";

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 100,
          padding: "0 40px",
          background: scrolled || menuOpen ? "rgba(255,255,255,0.97)" : "transparent",
          borderBottom: scrolled || menuOpen ? "1px solid #e8e8e8" : "1px solid transparent",
          backdropFilter: scrolled || menuOpen ? "blur(14px)" : "none",
          transition: "background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Brand */}
          <button
            onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "none", border: "none", cursor: "pointer", padding: 0,
            }}
          >
            <Logo size={34} light={!scrolled && !menuOpen} />
            <span
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "-0.3px",
                color: scrolled || menuOpen ? "#0d0d0d" : "#ffffff",
                transition: "color 0.4s",
              }}
            >
              techy
              <span
                style={{
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: 300,
                  letterSpacing: "4px",
                  fontSize: 14,
                }}
              >
                WORLD
              </span>
              <span
                style={{
                  background: scrolled || menuOpen ? "#0d0d0d" : "#ffffff",
                  color: scrolled || menuOpen ? "#ffffff" : "#0d0d0d",
                  padding: "1px 7px",
                  marginLeft: 4,
                  fontSize: 10,
                  letterSpacing: "2px",
                  fontFamily: "system-ui, sans-serif",
                  fontWeight: 700,
                  transition: "background 0.4s, color 0.4s",
                }}
              >
                AI
              </span>
            </span>
          </button>

          {/* Desktop nav links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              // Hide on mobile
              ...(typeof window !== "undefined" && window.innerWidth < 768
                ? { display: "none" }
                : {}),
            }}
            className="desktop-nav"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link.toLowerCase())}
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "system-ui, sans-serif",
                  fontSize: 11, letterSpacing: "2.5px", fontWeight: 500,
                  color: textColor, opacity: 0.75,
                  transition: "color 0.4s, opacity 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.75")}
              >
                {link.toUpperCase()}
              </button>
            ))}

            <button
              onClick={() => scrollTo("contact")}
              style={{
                background: scrolled ? "#0d0d0d" : "#ffffff",
                color: scrolled ? "#ffffff" : "#0d0d0d",
                border: "none", cursor: "pointer",
                padding: "10px 24px",
                fontFamily: "system-ui, sans-serif",
                fontSize: 11, letterSpacing: "2.5px", fontWeight: 700,
                transition: "background 0.4s, color 0.4s, opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.82")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
            >
              START PROJECT
            </button>
          </div>

          {/* Hamburger button — mobile only */}
          <button
            className="hamburger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            style={{
              display: "none", // shown via CSS
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 5,
              background: "none", border: "none", cursor: "pointer",
              padding: 8, marginRight: -8,
              width: 40, height: 40,
            }}
          >
            {/* Three bars that animate into X */}
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 22,
                  height: 1.5,
                  background: scrolled || menuOpen ? "#0d0d0d" : "#ffffff",
                  transformOrigin: "center",
                  transition: "transform 0.3s ease, opacity 0.3s ease, background 0.4s",
                  transform: menuOpen
                    ? i === 0 ? "translateY(6.5px) rotate(45deg)"
                    : i === 2 ? "translateY(-6.5px) rotate(-45deg)"
                    : "scaleX(0)"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        style={{
          position: "fixed",
          top: 72,
          left: 0, right: 0, bottom: 0,
          zIndex: 99,
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(14px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: 8,
          pointerEvents: menuOpen ? "all" : "none",
          opacity: menuOpen ? 1 : 0,
          transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
        className="mobile-drawer"
      >
        {NAV_LINKS.map((link, i) => (
          <button
            key={link}
            onClick={() => scrollTo(link.toLowerCase())}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontFamily: "system-ui, sans-serif",
              fontSize: 13, letterSpacing: "3px", fontWeight: 500,
              color: "#0d0d0d",
              padding: "14px 40px",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(8px)",
              transition: `opacity 0.3s ease ${i * 0.05 + 0.1}s, transform 0.3s ease ${i * 0.05 + 0.1}s`,
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.5")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
          >
            {link.toUpperCase()}
          </button>
        ))}

        <button
          onClick={() => scrollTo("contact")}
          style={{
            background: "#0d0d0d",
            color: "#ffffff",
            border: "none", cursor: "pointer",
            padding: "14px 40px",
            marginTop: 16,
            fontFamily: "system-ui, sans-serif",
            fontSize: 11, letterSpacing: "2.5px", fontWeight: 700,
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(8px)",
            transition: `opacity 0.3s ease ${NAV_LINKS.length * 0.05 + 0.1}s, transform 0.3s ease ${NAV_LINKS.length * 0.05 + 0.1}s`,
          }}
        >
          START PROJECT
        </button>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: flex !important; }
        }
        @media (min-width: 768px) {
          .mobile-drawer { display: none !important; }
        }
        nav { padding: 0 20px !important; }
        @media (min-width: 768px) {
          nav { padding: 0 40px !important; }
        }
      `}</style>
    </>
  );
};