import type { Metadata } from "next";
import { site } from "@/lib/site";
import { Button, Container, Eyebrow, H1, H2, PhotoSlot, cn, grid } from "@/components/ui";

export const metadata: Metadata = { title: "About Us" };

const facts = [
  { label: "Motto", value: site.motto },
  { label: "Location of operations", value: "Kaduna State, Nigeria" },
  { label: "Established", value: "2008" },
];

const story = [
  "Hajia Badiya Inuwa founded the organisation following the loss of her beloved son, Isa Inuwa, who lived with sickle cell disease.",
  "His passing left a void in her life, but it also strengthened her determination to help other people and families navigating the challenges of sickle cell.",
  "Rather than allowing her pain to end with loss, she channelled it into a mission of service.",
  "Since establishing the organisation in 2008, she has continued to welcome patients, seek support for those in need and dedicate her time and resources to improving the lives of people living with the condition.",
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-16 pb-20 md:pt-20 md:pb-[88px]">
        <Container className="flex flex-col gap-12">
          <div className={cn(grid.split440, "items-start gap-14")}>
            <div className="flex flex-col gap-5">
              <Eyebrow>About Us</Eyebrow>
              <H1>Who We Are</H1>
              <p className="m-0 font-display text-2xl leading-[1.45] font-semibold text-brand">
                Our work is built on a simple belief: people living with sickle cell deserve access to care, dignity,
                understanding and support, regardless of their financial circumstances.
              </p>
            </div>
            <div className="flex flex-col gap-5 pt-2">
              <p className="m-0 text-lg leading-[1.65] text-body">
                The Sickle Cell Patient Health Promotion Center (SCPHPC) is a non-governmental, non-profit and charitable
                organisation established in 2008. Operating in Kaduna State, Nigeria, it is dedicated to providing
                support and assistance to people living with sickle cell disease, particularly poor and financially
                disadvantaged patients.
              </p>
              <p className="m-0 text-lg leading-[1.65] text-body">
                Since its establishment, the organisation has supported patients through free medical advisory services
                and consultations, the provision of routine and life-supportive medication, health education,
                counselling, screening and other forms of assistance.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-4">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1.5 rounded-[20px] border border-line bg-white px-7 py-6">
                <span className="text-[13px] font-bold tracking-[.12em] text-label uppercase">{f.label}</span>
                <span className="font-display text-2xl font-bold">{f.value}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <Container className={cn(grid.split400, "items-center gap-16")}>
          <div className="flex flex-col gap-5">
            <Eyebrow>Our Story</Eyebrow>
            <H2>The Heart Behind the Mission</H2>
            <p className="m-0 font-display text-[22px] leading-[1.45] font-semibold">
              Behind the foundation is a deeply personal story.
            </p>
            {story.map((t) => (
              <p key={t} className="m-0 text-[17px] leading-[1.65] text-body">
                {t}
              </p>
            ))}
            <blockquote className="mt-2 mb-0 border-t-2 border-brand pt-5 pl-6 font-display text-xl leading-normal font-semibold">
              For Hajia Badiya, the work is more than an organisation. It is a continuing commitment to honouring her
              son&apos;s memory through the lives she touches.
            </blockquote>
          </div>
          <PhotoSlot
            src="/images/IMG-8.jpeg"
            label="Hajia Badiya Inuwa handing a World Sickle Cell Day gift bag to a patient in a hospital bed"
            imageClassName="object-[22%_50%]"
            className="aspect-[4/5] max-w-[480px] justify-self-center rounded-[240px_240px_28px_28px] bg-[#e4d6c4] text-[#5f554b]"
          />
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className={cn(grid.split420, "gap-6")}>
          <div className="flex flex-col gap-[18px] rounded-[28px] bg-brand px-7 py-10 text-white md:px-11 md:py-12">
            <span className="text-sm font-bold tracking-[.14em] text-brand-mist uppercase">Our Mission</span>
            <p className="m-0 font-display text-[26px] leading-[1.4] font-semibold">
              To improve the health, wellbeing and quality of life of people living with sickle cell disease through
              awareness, accessible medical guidance, patient support and community engagement.
            </p>
          </div>
          <div className="flex flex-col gap-[18px] rounded-[28px] bg-leaf px-7 py-10 text-white md:px-11 md:py-12">
            <span className="text-sm font-bold tracking-[.14em] text-leaf-mist uppercase">Our Vision</span>
            <p className="m-0 font-display text-[26px] leading-[1.4] font-semibold">
              A society where every person living with sickle cell disease has access to the care, information and
              support needed to live a healthier and more fulfilling life.
            </p>
          </div>
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container className="flex flex-col gap-9">
          <div className={cn(grid.split420, "items-end gap-x-14 gap-y-8")}>
            <div className="flex flex-col gap-4">
              <Eyebrow>Meet Our Team</Eyebrow>
              <H2>The People Behind the Care</H2>
            </div>
            <p className="m-0 text-lg leading-[1.65] text-body">
              Our work is made possible by a dedicated team committed to supporting patients, organising weekly clinics,
              advancing sickle cell awareness and working with communities and partners.
            </p>
          </div>
          <PhotoSlot
            src="/images/IMG-6.jpeg"
            label="Six members of the foundation team in matching patterned outfits"
            className="aspect-[21/9] rounded-[28px]"
            sizes="100vw"
          />
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-ink px-7 py-9 text-white md:px-12 md:py-11">
            <p className="m-0 flex-[1_1_480px] font-display text-[26px] leading-[1.35] font-semibold">
              Help us keep the mission alive for every patient who needs it.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Button href="/get-involved">Get Involved</Button>
              <Button href="/our-work" variant="white" className="text-ink">
                See Our Work
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
