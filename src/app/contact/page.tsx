import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Button, Container, Eyebrow, H1, IconCircle } from "@/components/ui";

export const metadata: Metadata = { title: "Contact" };

const valueCls = "font-display text-[22px] font-semibold leading-[1.4] text-ink no-underline hover:text-brand-link";

function ContactCard({ label, icon, children }: { label: string; icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-3xl border border-line bg-white px-8 py-9">
      <IconCircle>{icon}</IconCircle>
      <span className="text-[13px] font-bold tracking-[.12em] text-label uppercase">{label}</span>
      {children}
    </div>
  );
}

export default function ContactPage() {
  return (
    <section className="pt-16 pb-16 md:pt-20 md:pb-24">
      <Container className="flex flex-col gap-14">
        <div className="flex max-w-[820px] flex-col gap-5">
          <Eyebrow>Contact</Eyebrow>
          <H1 className="text-[clamp(40px,5.2vw,66px)] leading-[1.05]">We Would Love to Hear From You</H1>
          <p className="m-0 text-[19px] leading-[1.6] text-body">
            Whether you are seeking support, interested in volunteering, looking to partner with us or simply want to
            learn more about our work, we would be happy to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5">
          <ContactCard
            label="Address"
            icon={
              <>
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </>
            }
          >
            <span className="font-display text-[22px] leading-[1.4] font-semibold">{site.address}</span>
          </ContactCard>
          <ContactCard
            label="Phone"
            icon={
              <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
            }
          >
            {site.phones.map((p) => (
              <a key={p.href} href={p.href} className={valueCls}>
                {p.local.replace(/\s/g, "")}
              </a>
            ))}
          </ContactCard>
          <ContactCard
            label="Email"
            icon={
              <>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </>
            }
          >
            <a href={`mailto:${site.email}`} className={`${valueCls} text-[21px] wrap-anywhere`}>
              {site.email}
            </a>
          </ContactCard>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-brand px-7 py-9 text-white md:px-11 md:py-10">
          <p className="m-0 flex-[1_1_480px] font-display text-2xl leading-[1.4] font-semibold">
            Want to support a patient today? See how you can give, volunteer or partner with us.
          </p>
          <Button href="/get-involved" variant="white">
            Get Involved
          </Button>
        </div>
      </Container>
    </section>
  );
}
