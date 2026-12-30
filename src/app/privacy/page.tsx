import type { Metadata } from "next";
import Link from "next/link";
import StaticPageShell from "@/components/StaticPageShell";
import { SITE } from "@/lib/site";

const TITLE = `Privacy Policy | ${SITE.name}`;
const DESCRIPTION =
  "What MoKan Property Buyers collects when you ask for an offer, how it is used, who receives it, and how to have it corrected or deleted.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE.url}/privacy` },
};

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "What we collect",
    body: [
      "When you ask for an offer, we receive what you enter: your name, email, phone number, the property address and your message.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use it to answer you, look at the property, prepare an offer, complete a purchase if you accept, and keep our business records.",
    ],
  },
  {
    heading: "Who receives it",
    body: [
      "Requests reach our inbox through Resend, an email delivery service. Vercel hosts the website and processes technical data such as your IP address and the pages you request.",
      "If you sell to us, we share only what the sale needs with those involved, such as a title company. We do not sell your personal information or give it to anyone else for their own marketing. We may disclose information when the law requires it.",
    ],
  },
  {
    heading: "Cookies and tracking",
    body: [
      "This website runs no analytics or advertising tags, so it does not change when a browser sends a Do Not Track or Global Privacy Control signal.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can ask what information we have about you, or ask us to correct or delete it. We will not treat you differently for asking. We may need to confirm the request is really from you, and we may have to keep some records the law requires.",
    ],
  },
  {
    heading: "Children",
    body: ["This site is meant for adults. We do not knowingly collect information from children under 13."],
  },
  {
    heading: "Changes",
    body: ["If we change this policy, we will post the new version here and update the date at the top."],
  },
];

export default function PrivacyPage() {
  return (
    <StaticPageShell
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      h1="Privacy Policy"
    >
      <div className="mt-8 space-y-8 text-slate">
        <p>Effective December 29, 2026.</p>
        {SECTIONS.map((s) => (
          <section key={s.heading} className="space-y-4">
            <h2 className="text-2xl font-semibold text-ink">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
        <p>
          To make a request or ask a question, use our{" "}
          <Link className="underline hover:text-clay-ink" href="/contact">
            contact form
          </Link>
          .
        </p>
      </div>
    </StaticPageShell>
  );
}
