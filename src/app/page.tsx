import { DONATE_HREF } from "@/lib/site";
import { Button, Container, Eyebrow, H1, H2, IconCircle, MoreLink, Pill, PhotoSlot, Stat, cn, grid } from "@/components/ui";

const services = [
  {
    title: "Medical Consultation",
    text: "Providing access to medical consultation and guidance for people living with sickle cell.",
    icon: (
      <>
        <path d="M6 3v6a4 4 0 0 0 8 0V3" />
        <path d="M10 13v2a5 5 0 0 0 10 0v-2" />
        <circle cx="20" cy="11" r="2" />
      </>
    ),
  },
  {
    title: "Medication Support",
    text: "Helping patients access essential medications and other forms of assistance.",
    icon: (
      <>
        <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" />
        <path d="M9.5 9.5l5 5" />
      </>
    ),
  },
  {
    title: "Sickle Cell Awareness",
    text: "Educating individuals, families and communities about sickle cell disease.",
    icon: (
      <>
        <path d="M3 10v4h3l6 4V6L6 10H3z" />
        <path d="M16 9a4 4 0 0 1 0 6" />
        <path d="M18.5 6.5a7.5 7.5 0 0 1 0 11" />
      </>
    ),
  },
  {
    title: "Patient Welfare",
    text: "Offering compassionate support to patients, particularly those facing financial hardship.",
    icon: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-16 pb-20 md:pt-[72px] md:pb-[88px]">
        <Container className={cn(grid.split440, "items-center gap-14")}>
          <div className="flex flex-col gap-6">
            <Eyebrow>Kaduna State, Nigeria · Since 2008</Eyebrow>
            <H1>
              Every Life Matters. <span className="text-brand">Every Patient Deserves Support.</span>
            </H1>
            <p className="m-0 max-w-[560px] text-[19px] leading-[1.6] text-body">
              The Sickle Cell Patient Health Promotion Center (SCPHPC) is a non-governmental, non-profit and charitable
              organisation established in 2008. Based in Kaduna State, Nigeria, it is dedicated to improving the lives
              of people living with sickle cell disease through patient care, medication support, health education and
              community engagement.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Button href="/get-involved">Support Our Mission</Button>
              <Button href="/about" variant="line">
                Learn About Us
              </Button>
            </div>
          </div>
          <div className="relative">
            <PhotoSlot
              src="/images/IMG-3.jpeg"
              label="Foundation team members standing together outside a hospital's Accident and Emergency entrance"
              className="aspect-video rounded-[28px]"
              preload
            />
            <div className="absolute -bottom-14 left-2 sm:-bottom-[26px] flex flex-col gap-0.5 rounded-[18px] bg-ink px-[22px] py-4 text-white sm:-left-[18px]">
              <span className="font-display text-[30px] leading-none font-extrabold">18 years</span>
              <span className="text-[13px] text-[#d9d1c7]">of service to the needy</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Our story */}
      <section className="bg-sand py-16 md:py-24">
        <Container className={cn(grid.split400, "items-center gap-16")}>
          <PhotoSlot
            src="/images/IMG-4.jpeg"
            label="Hajia Badiya Inuwa, founder of the foundation, speaking into a microphone"
            className="aspect-[4/5] max-w-[460px] justify-self-center rounded-[240px_240px_28px_28px] bg-[#e4d6c4] text-[#5f554b]"
          />
          <div className="flex flex-col gap-5">
            <Eyebrow>Our Story</Eyebrow>
            <H2>A Mother&apos;s Love. A Mission That Lives On.</H2>
            <p className="m-0 text-lg leading-[1.65] text-body">
              In 2008, following the loss of her son, Isa Inuwa, who lived with sickle cell disease, Hajia Badiya Inuwa
              established the Sickle Cell Patient Health Promotion Center. She turned her personal loss into a
              commitment to supporting other patients and families facing the challenges of the condition.
            </p>
            <p className="m-0 text-lg leading-[1.65] text-body">
              Determined to help others facing similar challenges, she founded the Sickle Cell Patient Health Promotion
              Center to promote awareness, provide support and help people living with sickle cell access the care and
              guidance they need.
            </p>
            <p className="m-0 font-display text-[22px] leading-[1.45] font-semibold">
              What began as a response to personal loss has grown into a lasting commitment to compassion, service and
              hope. Today, her work continues to make a difference, one patient at a time.
            </p>
            <MoreLink href="/about">Read our story</MoreLink>
          </div>
        </Container>
      </section>

      {/* What we do */}
      <section className="py-16 md:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex max-w-[720px] flex-col gap-4">
            <Eyebrow>What We Do</Eyebrow>
            <H2>Support Beyond Awareness. Care Beyond Words.</H2>
          </div>
          <div className={cn(grid.cards250, "gap-5")}>
            {services.map((s) => (
              <div key={s.title} className="flex flex-col gap-3.5 rounded-[22px] border border-line bg-white px-7 py-8">
                <IconCircle>{s.icon}</IconCircle>
                <h3 className="m-0 font-display text-[23px] font-bold">{s.title}</h3>
                <p className="m-0 text-base leading-[1.6] text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Weekly clinics */}
      <section className="pb-16 md:pb-24">
        <Container>
          <div className={cn(grid.split420, "overflow-hidden rounded-[32px] bg-ink text-white")}>
            <div className="flex flex-col gap-5 px-7 py-10 md:px-[52px] md:py-14">
              <Pill>Every Wednesday</Pill>
              <H2 className="text-[clamp(32px,3.4vw,44px)] tracking-normal">
                Weekly Clinics. Consistent Care and Support.
              </H2>
              {[
                "The foundation organises weekly clinics for registered people living with sickle cell disease, particularly patients who may struggle to afford the care and support they need.",
                "Through consultations, medical advice, medication assistance and other forms of support, the foundation provides a place where patients can find help, understanding and encouragement.",
                "The clinics provide a regular point of care, education and encouragement for patients and their families.",
              ].map((t) => (
                <p key={t} className="m-0 text-[17px] leading-[1.65] text-[#d9d1c7]">
                  {t}
                </p>
              ))}
            </div>
            <PhotoSlot
              src="/images/IMG-9.jpeg"
              label="A foundation member in a white coat giving a talk to seated women and children"
              className="h-full min-h-[420px] bg-[#2e2925] text-[#bdb4a9]"
            />
          </div>
        </Container>
      </section>

      {/* Impact */}
      <section className="bg-brand py-16 text-white md:py-24">
        <Container className="flex flex-col gap-14">
          <div className={cn(grid.split420, "items-center gap-14")}>
            <div className="flex flex-col gap-5">
              <Eyebrow light>Our Impact</Eyebrow>
              <H2 className="tracking-normal">Making a Difference, One Patient at a Time.</H2>
              <p className="m-0 text-lg leading-[1.65] text-brand-fog">
                Since its establishment in 2008, the Sickle Cell Patient Health Promotion Center has continued to support
                people living with sickle cell disease through patient care, medication assistance and awareness
                activities.
              </p>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 pt-3">
                <Stat
                  value="5,000+"
                  title="Patients Supported"
                  text="More than 5,000 sickle cell patients reported as beneficiaries."
                />
                <Stat value="1,000+" title="Clinic Days" text="More than 1,000 clinic days reported by the organisation." />
              </div>
              <MoreLink href="/our-work" className="text-white hover:text-white">
                See our impact
              </MoreLink>
            </div>
            <PhotoSlot
              src="/images/IMG-1.jpeg"
              label="Two smiling women holding a World Sickle Cell Day 2024 gift bag"
              className="aspect-square rounded-full bg-[#a82222] p-12 text-brand-mist"
              imageClassName="origin-bottom scale-[1.03]"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-cream px-6 py-8 text-ink md:px-11 md:py-10">
            <p className="m-0 flex-[1_1_520px] font-display text-[22px] leading-[1.45] font-semibold">
              Your contribution can help provide routine and life-supportive medication, support weekly clinic
              activities, assist with treatment costs and extend awareness and patient-support programmes.
            </p>
            <Button href={DONATE_HREF} variant="ink" className="min-h-14 px-8 text-base">
              Donate Today
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
