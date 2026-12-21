import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Button, Container, H1, H2, Eyebrow, IconCircle, MoreLink, Pill, cn, grid } from "@/components/ui";

export const metadata: Metadata = { title: "Get Involved" };

const ways = [
  {
    title: "Financial Donations",
    text: "Help mobilise funds for patients' medical treatment, medication support, clinic activities and the foundation's work.",
    link: { href: "#donate", label: "Donation details" },
    icon: (
      <>
        <rect x="3" y="6" width="18" height="13" rx="2.5" />
        <path d="M3 10h18" />
        <path d="M7 15h4" />
      </>
    ),
  },
  {
    title: "Medication and Medical Supplies",
    text: "Contribute essential medicines and other approved medical supplies. Please contact the foundation first to confirm current needs and suitability.",
    link: { href: "/contact", label: "Contact us first" },
    icon: (
      <>
        <rect x="4" y="7" width="16" height="13" rx="2" />
        <path d="M9 7V5h6v2" />
        <path d="M12 10.5v6M9 13.5h6" />
      </>
    ),
  },
  {
    title: "Volunteer with Us",
    text: "Give your time, skills and experience to support clinic days, awareness campaigns, community outreach and other foundation activities.",
    link: { href: "/contact", label: "Get in touch" },
    icon: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M17 8v6M14 11h6" />
      </>
    ),
  },
  {
    title: "Partnerships and Collaborations",
    text: "Work with us to address the challenges faced by people living with sickle cell disease. The foundation has developed working relationships with government agencies, media houses, traditional institutions and other stakeholders.",
    link: { href: "/contact", label: "Partner with us" },
    icon: (
      <>
        <path d="M3 12l4-4 4 3 3-2 7 5" />
        <path d="M7 8l-4 8h3l3 3 3-1 3 1 3-3" />
      </>
    ),
  },
];

const labelCls = "text-[13px] font-bold uppercase tracking-[.12em] text-label";

export default function GetInvolvedPage() {
  return (
    <>
      <section className="pt-16 pb-20 md:pt-20 md:pb-[88px]">
        <Container className={cn(grid.split440, "items-center gap-14")}>
          <div className="flex flex-col gap-[22px]">
            <Eyebrow>Get Involved</Eyebrow>
            <H1 className="text-[clamp(40px,5.2vw,66px)] leading-[1.05]">Help Us Keep the Mission Alive</H1>
            <p className="m-0 text-lg leading-[1.65] text-body">
              For 18 years, the foundation has continued to provide care and support to people living with sickle cell
              disease, many of whom come from financially disadvantaged backgrounds.
            </p>
            <p className="m-0 text-lg leading-[1.65] text-body">
              Sustaining and expanding this work requires the continued support of individuals, organisations and
              partners.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1.5">
              <Button href="#donate">Donate Now</Button>
              <Button href="/contact" variant="line">
                Contact Us
              </Button>
            </div>
          </div>
          <div className="rounded-[28px] bg-brand px-7 py-10 text-white md:px-11 md:py-12">
            <p className="m-0 font-display text-[28px] leading-[1.4] font-semibold">
              Every contribution can help a patient access medication, receive medical guidance, obtain support for
              treatment or benefit from the foundation&apos;s clinic and outreach activities.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <Container className="flex flex-col gap-11">
          <H2>Ways to Support Us</H2>
          <div className={cn(grid.cards250, "gap-5")}>
            {ways.map((w) => (
              <div key={w.title} className="flex flex-col gap-3.5 rounded-[22px] bg-white px-7 py-8">
                <IconCircle>{w.icon}</IconCircle>
                <h3 className="m-0 font-display text-[23px] font-bold">{w.title}</h3>
                <p className="m-0 flex-1 text-base leading-[1.6] text-muted">{w.text}</p>
                <MoreLink href={w.link.href} className="py-2">
                  {w.link.label}
                </MoreLink>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="donate" className="scroll-mt-24 py-16 md:py-24">
        <Container>
          <div className={cn(grid.split400, "items-center gap-12 rounded-[32px] bg-ink px-7 py-10 text-white md:px-[52px] md:py-14")}>
            <div className="flex flex-col gap-[18px]">
              <Pill tone="brand">Donate</Pill>
              <H2 className="text-[clamp(32px,3.4vw,44px)] tracking-normal">Donation Details</H2>
              <p className="m-0 text-[17px] leading-[1.65] text-[#d9d1c7]">
                Make a transfer to the foundation&apos;s account below. For donation enquiries, contact us by email or
                phone.
              </p>
              <div className="flex flex-col gap-2 text-base leading-normal">
                <a href={`mailto:${site.email}`} className="text-[#e9e2d8] no-underline hover:text-white hover:underline">
                  {site.email}
                </a>
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="text-[#e9e2d8] no-underline hover:text-white hover:underline">
                    {p.intl}
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col rounded-3xl bg-cream px-6 py-8 text-ink md:px-[34px]">
              <div className="flex flex-col gap-1 border-b border-[#e0d5c7] pb-[18px]">
                <span className={labelCls}>Bank</span>
                <span className="text-xl font-bold">{site.bank.name}</span>
              </div>
              <div className="flex flex-col gap-1 border-b border-[#e0d5c7] py-[18px]">
                <span className={labelCls}>Account name</span>
                <span className="text-xl leading-[1.35] font-bold">{site.bank.accountName}</span>
              </div>
              <div className="flex flex-col gap-1 pt-[18px]">
                <span className={labelCls}>Account number</span>
                <span className="font-display text-[clamp(32px,4vw,40px)] font-extrabold tracking-[.04em] text-brand">
                  {site.bank.accountNumber}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
