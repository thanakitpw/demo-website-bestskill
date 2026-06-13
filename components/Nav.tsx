"use client";

import { useEffect, useState } from "react";
import { MenuIcon, CloseIcon, SearchIcon, BagIcon, BeanIcon } from "./icons";

const LINKS = [
  { href: "#story", label: "เรื่องราว" },
  { href: "#shop", label: "เมล็ดกาแฟ" },
  { href: "#process", label: "การคั่ว" },
  { href: "#subscribe", label: "สมาชิก" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-5">
      <div
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between gap-3 rounded-full border border-line bg-bg/95 pl-5 pr-2.5 backdrop-blur-md transition-shadow lg:mt-4 ${
          scrolled ? "shadow-[0_8px_30px_-12px_rgba(28,40,20,0.35)]" : "shadow-sm"
        }`}
      >
        {/* Logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2 py-3 font-display text-xl font-semibold tracking-tight text-ink"
          aria-label="RÅST หน้าแรก"
        >
          <BeanIcon className="h-5 w-5 text-primary" />
          RÅST<span className="text-accent">.</span>
        </a>

        {/* Center links */}
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-ink/70 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="ค้นหา"
            className="hidden h-9 w-9 place-items-center rounded-full text-ink/70 transition-colors hover:bg-surface hover:text-ink sm:grid"
          >
            <SearchIcon className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            aria-label="ตะกร้าสินค้า"
            className="hidden h-9 w-9 place-items-center rounded-full text-ink/70 transition-colors hover:bg-surface hover:text-ink sm:grid"
          >
            <BagIcon className="h-[18px] w-[18px]" />
          </button>
          <a
            href="#lead"
            className="ml-1 hidden rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary-deep sm:inline-block"
          >
            สั่งซื้อ
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center text-ink md:hidden"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={open}
          >
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-bg p-2 shadow-lg md:hidden">
          <ul className="flex flex-col">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-3.5 text-lg text-ink transition-colors hover:bg-surface"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="p-2">
              <a
                href="#lead"
                onClick={() => setOpen(false)}
                className="block rounded-full bg-primary px-5 py-3.5 text-center text-base font-medium text-on-primary"
              >
                สั่งซื้อ / ติดต่อ
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
