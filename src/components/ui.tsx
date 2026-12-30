import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("w-full px-5 md:px-10 xl:px-16 2xl:px-24", className)}>{children}</div>;
}

/** Green double-bar label shown above section headings. */
export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  if (light) {
    return <span className="text-sm font-bold uppercase tracking-[.12em] text-brand-mist">{children}</span>;
  }
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="flex flex-col gap-1">
        <span className="block h-[5px] w-8 bg-leaf" />
        <span className="block h-[5px] w-8 bg-leaf" />
      </span>
      <span className="text-sm font-bold uppercase tracking-[.12em] text-leaf-text">{children}</span>
    </div>
  );
}

export function Pill({ children, tone = "leaf" }: { children: ReactNode; tone?: "leaf" | "brand" }) {
  return (
    <span
      className={cn(
        "self-start rounded-full px-3.5 py-2 text-[13px] font-bold uppercase tracking-[.12em] text-white",
        tone === "leaf" ? "bg-leaf" : "bg-brand",
      )}
    >
      {children}
    </span>
  );
}

export function H1({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <h1
      className={cn(
        "m-0 font-display text-[clamp(40px,5.4vw,70px)] leading-[1.04] font-extrabold tracking-[-0.02em]",
        className,
      )}
    >
      {children}
    </h1>
  );
}

export function H2({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <h2
      className={cn(
        "m-0 font-display text-[clamp(32px,3.8vw,48px)] leading-[1.1] font-extrabold tracking-[-0.01em]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

const buttonVariants = {
  red: "bg-brand text-white hover:bg-brand-dark hover:text-white",
  ink: "bg-ink text-white hover:bg-ink-soft hover:text-white",
  line: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  white: "bg-white text-brand-link hover:bg-[#fbeaea] hover:text-brand-deep",
} as const;

export function Button({
  variant = "red",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: keyof typeof buttonVariants }) {
  return (
    <Link
      className={cn(
        "inline-flex min-h-12 items-center justify-center rounded-full px-[26px] text-[15px] font-bold tracking-[.02em] no-underline",
        buttonVariants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function MoreLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn("self-start py-2.5 font-bold tracking-[.02em] no-underline hover:underline", className)}
      {...props}
    >
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

/**
 * Image placeholder from the design. Pass `src` once a real photo is available
 * (put the file in /public) and it will fill the same shape.
 */
export function PhotoSlot({
  label,
  src,
  className,
  imageClassName,
  sizes = "(max-width: 960px) 100vw, 50vw",
  preload = false,
}: {
  label: string;
  src?: string;
  className?: string;
  /** Extra classes for the image itself, e.g. an `object-[x_y]` focal point. */
  imageClassName?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-center overflow-hidden bg-sand-deep p-6 text-center text-[15px] text-label",
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={label}
          fill
          sizes={sizes}
          preload={preload}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        label
      )}
    </div>
  );
}

export function IconCircle({ children }: { children: ReactNode }) {
  return (
    <span className="flex size-14 items-center justify-center rounded-full bg-brand-tint">
      <svg
        aria-hidden="true"
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#C62828"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </svg>
    </span>
  );
}

export function Stat({ value, title, text, size = "lg" }: { value: string; title?: string; text: string; size?: "lg" | "md" | "sm" }) {
  return (
    <div className="flex flex-col gap-2 border-t-2 border-white/50 pt-[18px]">
      <span
        className={cn(
          "font-display leading-none font-extrabold",
          size === "lg" && "text-6xl",
          size === "md" && "text-[56px]",
          size === "sm" && "text-[40px] leading-[1.4]",
        )}
      >
        {value}
      </span>
      {title && <span className="text-[17px] font-bold">{title}</span>}
      <span className={cn("leading-normal", title ? "text-[15px] text-brand-mist" : "text-base text-brand-fog")}>
        {text}
      </span>
    </div>
  );
}

export const grid = {
  /** Two columns that collapse below the given min width. */
  split440: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))]",
  split420: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]",
  split400: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,400px),1fr))]",
  cards250: "grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))]",
};
