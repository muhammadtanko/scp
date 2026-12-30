"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DONATE_HREF, nav } from "@/lib/site";
import { Button, Container, cn } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-line bg-cream transition-shadow",
        scrolled && "shadow-[0_6px_20px_rgba(22,20,18,.06)]",
      )}
    >
      <Container className="relative flex items-center justify-between gap-x-6 gap-y-3 py-3.5 lg:flex-wrap">
        <Link href="/" aria-label="SCPHPC home" className="flex items-center gap-3 no-underline">
          <Image src="/logo.png" alt="SCP logo" width={104} height={52} priority className="h-[52px] w-auto" />
          <span className="font-display text-[15px] leading-[1.2] font-semibold text-ink">
            Sickle Cell Patient
            <br />
            Health Promotion Center
          </span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="flex size-12 flex-col items-center justify-center gap-[5px] rounded-xl lg:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={cn("block h-0.5 w-6 rounded bg-ink transition", open && "translate-y-[7px] rotate-45")} />
          <span className={cn("block h-0.5 w-6 rounded bg-ink transition", open && "opacity-0")} />
          <span className={cn("block h-0.5 w-6 rounded bg-ink transition", open && "-translate-y-[7px] -rotate-45")} />
        </button>

        <nav
          id="main-nav"
          aria-label="Main"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
          className={cn(
            "absolute inset-x-0 top-full flex-col items-stretch border-b border-line bg-cream px-5 pt-2 pb-5 shadow-[0_12px_24px_rgba(22,20,18,.08)]",
            "lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:gap-x-7 lg:gap-y-1 lg:border-0 lg:p-0 lg:shadow-none",
            open ? "flex" : "hidden",
          )}
        >
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "border-b border-[#efe6da] px-1 py-3.5 text-sm font-medium tracking-[.08em] uppercase no-underline lg:border-0 lg:px-0.5 lg:py-3",
                  active ? "text-brand-link lg:shadow-[inset_0_-2px_0_#B71C1C]" : "text-ink hover:text-brand-link",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href={DONATE_HREF} className="mt-3.5 min-h-11 px-[22px] lg:mt-0">
            Donate
          </Button>
        </nav>
      </Container>
    </header>
  );
}
