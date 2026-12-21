import Image from "next/image";
import Link from "next/link";
import { DONATE_HREF, nav, site } from "@/lib/site";
import { Button, Container } from "./ui";

const heading = "text-[13px] font-bold uppercase tracking-[.12em] text-leaf-soft";
const footLink = "text-[#e9e2d8] no-underline hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="bg-ink pt-[72px] pb-8 text-[#e9e2d8]">
      <Container className="flex flex-col gap-12">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-10">
          <div className="flex flex-col gap-4">
            <span className="flex self-start rounded-[14px] bg-white px-3.5 py-2.5">
              <Image src="/logo.png" alt="SCP logo" width={96} height={48} className="h-12 w-auto" />
            </span>
            <p className="m-0 font-display text-xl font-semibold text-white">{site.motto}</p>
            <p className="m-0 text-[15px] leading-[1.6] text-[#bdb4a9]">
              A non-governmental, non-profit and charitable organisation, established 2008, Kaduna State, Nigeria.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-2.5">
            <span className={heading}>Explore</span>
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={footLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2.5 text-[15px] leading-[1.6]">
            <span className={heading}>Contact</span>
            <span>{site.address}</span>
            {site.phones.map((p) => (
              <a key={p.href} href={p.href} className={footLink}>
                {p.local}
              </a>
            ))}
            <a href={`mailto:${site.email}`} className={footLink}>
              {site.email}
            </a>
          </div>

          <div className="flex flex-col items-start gap-3.5">
            <span className={heading}>Support the mission</span>
            <p className="m-0 text-[15px] leading-[1.6] text-[#bdb4a9]">
              Every contribution helps a patient access medication, guidance and care.
            </p>
            <Button href={DONATE_HREF}>Donate</Button>
          </div>
        </div>
        <div className="border-t border-ink-soft pt-6 text-sm text-[#a89f94]">
          © 2026 {site.name} ({site.shortName}). All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
