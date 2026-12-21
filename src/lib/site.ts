export const site = {
  name: "Sickle Cell Patient Health Promotion Center",
  shortName: "SCPHPC",
  motto: "Service to the Needy",
  description:
    "The Sickle Cell Patient Health Promotion Center (SCPHPC) is a non-profit in Kaduna State, Nigeria, supporting people living with sickle cell disease since 2008.",
  address: "No. 9 Aminci Close, Off Kamsalem Road, Badarawa, Kaduna, Nigeria",
  email: "sicklecellpatient@gmail.com",
  phones: [
    { href: "tel:+2348037879799", local: "0803 787 9799", intl: "(+234) 803 787 9799" },
    { href: "tel:+2349032212191", local: "0903 221 2191", intl: "(+234) 903 221 2191" },
  ],
  bank: {
    name: "Zenith Bank",
    accountName: "Sickle Cell Patient Health Promotion Center",
    accountNumber: "1011750843",
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/our-work", label: "Our Work" },
  { href: "/get-involved", label: "Get Involved" },
  { href: "/contact", label: "Contact" },
] as const;

export const DONATE_HREF = "/get-involved#donate";
