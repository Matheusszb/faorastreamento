"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigation } from "@/lib/config";
import { ContactLink, Logo, WhatsAppIcon } from "./ui";

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

export function Header() {
  const [open, setOpen] = useState(false);
  const light = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "light",
    () => false,
  );
  const [active, setActive] = useState("#inicio");
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 },
    );
    navigation.forEach((item) => {
      const el = document.querySelector(item.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  function toggleTheme() {
    const nextLight = !light;
    document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    try {
      localStorage.setItem("fao-theme", nextLight ? "light" : "dark");
    } catch {}
  }

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="site-header" ref={headerRef}>
        <Logo />
        <nav
          id="main-navigation"
          className={`main-nav${open ? " is-open" : ""}`}
          aria-label="Navegação principal"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "active" : ""}
              aria-current={active === item.href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <ContactLink className="mobile-contact" arrow={false}>
            <WhatsAppIcon />
            Falar no WhatsApp
          </ContactLink>
        </nav>
        <div className="header-actions">
          <button
            className="icon-button theme-toggle"
            aria-label={light ? "Ativar tema escuro" : "Ativar tema claro"}
            onClick={toggleTheme}
          >
            {light ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <ContactLink className="header-contact" arrow={false}>
            <WhatsAppIcon size={19} />
            Falar no WhatsApp
          </ContactLink>
          <button
            ref={menuRef}
            className="icon-button menu-toggle"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
    </>
  );
}
