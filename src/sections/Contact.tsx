import { Reveal } from "../components/Reveal";
import { Section } from "../components/Section";
import { SocialLinks } from "../components/SocialLinks";
import { ContactForm } from "../components/ContactForm";
import { profile } from "../data/profile";

const details = [
  { label: "Email", href: profile.email && `mailto:${profile.email}`, text: profile.email },
  { label: "LinkedIn", href: profile.linkedin, text: profile.linkedin.replace("https://", "") },
  { label: "GitHub", href: profile.github, text: profile.github.replace("https://", "") },
];

export function Contact() {
  return (
    <Section
      id="contact"
      title={
        <>
          Have a Project in Mind?
          <br />
          <span className="grad">Let's Build Something Great.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="leading-relaxed text-mute">
            Tell me what you’re building, moving or trying to automate. I’m based in {profile.location}.
          </p>
          <p className="mt-4 leading-relaxed text-mute">
            I’m happy to hear from businesses, startup founders, Shopify and WordPress agencies, recruiters and fellow developers.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            {details.map(({ label, href, text }) => (
              <div key={label}>
                <dt className="text-mute">{label}</dt>
                <dd className="mt-1 break-all font-semibold">
                  {href ? (
                    <a className="hover:text-blue" href={href} target="_blank" rel="noreferrer">
                      {text}
                    </a>
                  ) : (
                    "To be added"
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
