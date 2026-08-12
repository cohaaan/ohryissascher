"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "The Rav" },
  { href: "/seforim", label: "Seforim" },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <span className="neiros" aria-hidden="true">
          <span className="candle">
            <span className="flame" />
            <span className="wick" />
          </span>
          <span className="candle">
            <span className="flame" />
            <span className="wick" />
          </span>
        </span>
        <span className="brand-text">
          <span className="brand-he">מכון אור יששכר</span>
          <span className="brand-en">Ohr Yissachar</span>
        </span>
      </Link>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Menu
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {LINKS.map((l) => {
          const current =
            l.href === "/"
              ? path === "/"
              : path === l.href || path.startsWith(`${l.href}/`);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={current ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
