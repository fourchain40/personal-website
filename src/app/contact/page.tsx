import type { Metadata } from "next";
import FadeIn from "@/app/components/FadeIn";
import SectionHeading from "@/app/components/SectionHeading";
import ContactCard from "@/app/components/ContactCard";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch — LinkedIn and email.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <FadeIn>
        <SectionHeading
          title="Contact"
          subtitle="I'm always happy to connect — reach out anytime."
        />
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="space-y-3">
          <ContactCard
            icon="external"
            label="LinkedIn"
            value="linkedin.com/in/naad-kundu"
            href="https://www.linkedin.com/in/naad-kundu/"
            external
          />
          <ContactCard
            icon="mail"
            label="Email"
            value="nk8pw@virginia.edu"
            href="mailto:nk8pw@virginia.edu"
          />
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="mt-10 text-sm text-slate-400 dark:text-slate-500">
          Response times vary — I&apos;ll get back to you when I can.
        </p>
      </FadeIn>
    </div>
  );
}
