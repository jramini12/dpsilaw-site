import type { Metadata } from "next";
import Link from "next/link";
import { CONTACT_EMAIL, REVIEWER } from "@/lib/site";

export const metadata: Metadata = {
  title: "About these guides",
  description:
    "Who writes the DPSI Law guides, how each one is researched and checked, and how to tell us when something is wrong.",
  alternates: { canonical: "/about" },
};

export default function About() {
  const interpreter = REVIEWER.name
    ? `${REVIEWER.name}${REVIEWER.credentials ? `, ${REVIEWER.credentials},` : ""}`
    : "a public service interpreter";

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-stone-900">About these guides</h1>

      <div className="post-body mt-10">
        <p>
          We&apos;re a small family team. One of us builds apps, and the other is {interpreter}, an interpreter
          herself. We built the DPSI Law app for candidates preparing for the Law pathway, and these guides go with it.
        </p>

        <h2 id="how-a-guide-is-made">How a guide is made</h2>
        <p>
          Each guide starts from the official sources: CIOL Qualifications&apos; specification and candidate
          regulations, NRPSI, and the Ministry of Justice interpreter framework. Fees, dates and rules are checked
          against those pages on the day a guide is written, and every guide lists its sources at the end.
        </p>
        <p>
          We use AI tools to help with research and a first draft. Nothing goes live until our interpreter has read
          it, corrected it and added what only someone who does the job would know. Where a guide has an audio talk,
          that&apos;s her speaking, and the text is the transcript.
        </p>
        <p>
          We don&apos;t publish pass rates or a &quot;pass mark&quot;, because CIOL doesn&apos;t publish them and
          the numbers you see online have no source.
        </p>

        <h2 id="independence">Independence</h2>
        <p>
          This is an independent study aid. We aren&apos;t connected to, or endorsed by, the Chartered Institute of
          Linguists or CIOL Qualifications. For anything that affects your registration or results, their own pages
          have the final word.
        </p>

        <h2 id="corrections">Spotted a mistake?</h2>
        <p>
          Rules and fees change. If something here is out of date or wrong, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll fix it and note the change on the
          guide. You can also read <Link href="/blog">all the guides</Link>.
        </p>
      </div>
    </div>
  );
}
