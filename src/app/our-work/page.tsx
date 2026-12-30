import type { Metadata } from "next";
import { Container, Eyebrow, H1, H2, Pill, PhotoSlot, Stat, cn, grid } from "@/components/ui";

export const metadata: Metadata = { title: "Our Work" };

const areas = [
  "Free medical advisory services and consultations, alongside health talks, counselling and screening for registered patients.",
  "Provision of routine and life-supportive medication to poor and needy sickle cell patients.",
  "Awareness and education on sickle cell disease, its effects and the importance of genotype testing.",
  "Financial mobilisation and assistance towards the medical treatment of sickle cell patients and support for disadvantaged families.",
  "School and community sensitisation programmes, advocacy with traditional institutions, hospital visits, patient empowerment and partnerships with relevant organisations.",
];

const programmes = [
  {
    title: "Partnerships and Financial Mobilisation",
    text: "The foundation collaborates with government agencies, media houses, traditional institutions, individuals and other organisations. It also mobilises financial support towards the medical treatment of sickle cell patients.",
  },
  {
    title: "Hospital Visits",
    text: "The foundation visits patients in hospitals, offering encouragement and support during periods of treatment and hospitalisation.",
  },
  {
    title: "Patient Empowerment",
    text: "The foundation's empowerment programme aims to equip people living with sickle cell disease with skills that can help them earn a decent living and strengthen their independence.",
  },
  {
    title: "Awareness, Education and Advocacy",
    text: "The foundation conducts sensitisation programmes in schools and communities to improve public understanding of sickle cell disease, its effects and the importance of genotype testing. It also works with traditional institutions on advocacy and sensitisation activities.",
  },
];

const clinicTags = ["Health talks", "Counselling", "Screening", "Free medication", "Consultation"];

const gallery = [
  {
    src: "/images/IMG-5.jpeg",
    label: "Foundation members walking through hospital grounds in conversation with a man in a white kaftan",
    position: "object-left",
    caption: "Working with patients, families and partners to improve wellbeing and strengthen support.",
  },
  {
    src: "/images/IMG-9.jpeg",
    label: "A foundation member speaking to women and children at an outdoor gathering",
    position: "object-[50%_8%]",
    caption: "Taking sickle cell education and awareness into schools and communities.",
  },
  {
    src: "/images/IMG-8.jpeg",
    label: "Hajia Badiya Inuwa giving a gift bag to a patient in a hospital bed",
    position: "object-center",
    caption: "Providing routine and life-supportive medication and assistance to patients in need.",
  },
  {
    src: "/images/IMG-7.jpeg",
    label: "A foundation member and a health worker attending to a patient",
    position: "object-center",
    caption: "Supporting registered patients through health talks, counselling, screening and medication distribution.",
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="pt-16 pb-16 md:pt-20 md:pb-24">
        <Container className="flex flex-col gap-12">
          <div className="flex max-w-[820px] flex-col gap-5">
            <Eyebrow>Our Work</Eyebrow>
            <H1>Our Areas of Support</H1>
            <p className="m-0 text-[19px] leading-[1.6] text-body">
              Medical guidance, medication, awareness and practical support for people living with sickle cell disease
              and their families.
            </p>
          </div>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-4 p-0">
            {areas.map((text, i) => (
              <li key={i} className="flex items-start gap-[18px] rounded-[22px] border border-line bg-white p-7">
                <span className="flex-none font-display text-[32px] leading-none font-extrabold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[17px] leading-[1.6] text-[#2e2925]">{text}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-24">
        <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-x-16 gap-y-12">
          {programmes.map((p) => (
            <div key={p.title} className="flex flex-col gap-3.5 border-t-[3px] border-ink pt-6">
              <h2 className="m-0 font-display text-[30px] leading-[1.15] font-extrabold">{p.title}</h2>
              <p className="m-0 text-[17px] leading-[1.65] text-body">{p.text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className={cn(grid.split420, "overflow-hidden rounded-[32px] bg-ink text-white")}>
            <PhotoSlot
              src="/images/IMG-2.jpeg"
              label="A foundation member in a white coat leaning in to speak with a patient on a drip"
              className="h-full min-h-[440px] bg-[#2e2925] text-[#bdb4a9]"
              imageClassName="object-[48%_50%] origin-top scale-[1.03]"
            />
            <div className="flex flex-col gap-5 px-7 py-10 md:px-[52px] md:py-14">
              <Pill>Our Wednesday Clinic</Pill>
              <H2 className="text-[clamp(32px,3.4vw,44px)] tracking-normal">Weekly Clinics: Making Time for Care.</H2>
              <p className="m-0 text-[17px] leading-[1.65] text-[#d9d1c7]">
                The foundation organises weekly clinics on Wednesdays for registered patients. Clinic activities include
                health talks, counselling, screening and the distribution of free medication, alongside medical guidance
                and consultation.
              </p>
              <p className="m-0 text-[17px] leading-[1.65] text-[#d9d1c7]">
                These clinics provide an important opportunity for patients to receive regular guidance and support,
                including medication assistance that may otherwise be difficult to afford.
              </p>
              <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0 pt-1">
                {clinicTags.map((t) => (
                  <li key={t} className="rounded-full border border-muted px-4 py-2 text-sm">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-brand py-16 text-white md:py-24">
        <Container className="flex flex-col gap-12">
          <div className="flex max-w-[760px] flex-col gap-4">
            <span className="text-sm font-bold tracking-[.12em] text-brand-mist uppercase">Our Impact</span>
            <H2 className="tracking-normal">A Record of Care, Support and Community Engagement.</H2>
            <p className="m-0 text-lg leading-[1.65] text-brand-fog">
              Since its establishment in 2008, the foundation has reported the following achievements.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-6">
            <Stat size="md" value="5,000+" text="sickle cell patients reported as beneficiaries" />
            <Stat size="md" value="1,000+" text="clinic days reported" />
            <Stat size="sm" value="[NUMBER]" text="people reached through awareness and sensitisation programmes" />
            <Stat size="sm" value="[NUMBER]" text="medication distributions or support packages provided" />
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container className="flex flex-col gap-10">
          <div className={cn(grid.split420, "items-end gap-x-14 gap-y-6")}>
            <div className="flex flex-col gap-4">
              <Eyebrow>Impact in Pictures</Eyebrow>
              <H2>Our Work, in Pictures</H2>
            </div>
            <p className="m-0 text-lg leading-[1.65] text-body">
              Moments from clinic days, patient support activities and community programmes.
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,500px),1fr))] gap-x-6 gap-y-8">
            {gallery.map((g) => (
              <figure key={g.label} className="m-0 flex flex-col gap-3.5">
                <PhotoSlot
                  src={g.src}
                  label={g.label}
                  className="aspect-video rounded-[22px]"
                  imageClassName={g.position}
                />
                <figcaption className="text-base leading-normal text-body">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
