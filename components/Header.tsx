"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { whatsappUrl, DEFAULT_WPP } from "@/lib/site";

const NAV = [
  { href: "/", label: "Início" },
  { href: "/#legado", label: "Nossa História" },
  { href: "/#processo", label: "Processo" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/orcamento", label: "Orçamento" },
];

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setSolid(window.scrollY > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  const [light, setLight] = useState(false);
  useEffect(() => setLight(document.documentElement.dataset.theme === "light"), []);
  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    if (next) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem("tema", next ? "claro" : "escuro");
    } catch {}
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className={`hdr ${solid || pathname !== "/" ? "is-solid" : ""}`}>
        <Link href="/" className="hdr-logo" aria-label="Fundição Tropical, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-fundicao-tropical.webp" alt="" width={42} height={42} />
          <span>
            <b>
              Fundição <em>Tropical</em>
            </b>
            <small>Maringá · PR · Desde 1985</small>
          </span>
        </Link>
        <nav className="hdr-nav" aria-label="Principal">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="lnk">
              {n.label}
            </Link>
          ))}
          <a className="btn btn-sm btn-solid" href={whatsappUrl(DEFAULT_WPP)} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </nav>
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label={light ? "Mudar para o modo escuro" : "Mudar para o modo claro"}
          title={light ? "Modo escuro" : "Modo claro"}
        >
          {light ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
            </svg>
          )}
        </button>
        <button
          className={`burger ${open ? "open" : ""}`}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="hdr-progress" ref={bar} aria-hidden />
      </header>
      <nav className={`mnav ${open ? "open" : ""}`} aria-label="Menu" aria-hidden={!open}>
        {NAV.map((n, i) => (
          <Link key={n.href} href={n.href} className="m" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            {n.label}
            <span>0{i + 1}</span>
          </Link>
        ))}
        <a
          className="btn btn-solid"
          style={{ marginTop: "1.5rem" }}
          href={whatsappUrl(DEFAULT_WPP)}
          target="_blank"
          rel="noopener"
          tabIndex={open ? 0 : -1}
        >
          Falar no WhatsApp
        </a>
      </nav>
    </>
  );
}
