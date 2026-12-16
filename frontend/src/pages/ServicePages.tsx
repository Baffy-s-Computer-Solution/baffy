import { ArrowRight, ArrowUpRight, BookOpenCheck, Check, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { serviceDetails } from "../content";
import PageIntro from "../components/PageIntro";

type ServiceKey = keyof typeof serviceDetails;

const trainingPrograms = [
  {
    title: "Cybersecurity awareness",
    description:
      "Help people recognise common digital risks and know how to respond without blame or panic.",
    topics: [
      "Spot suspicious emails, messages and unusual requests",
      "Verify identities and report concerns through agreed channels",
      "Use safer browsing, downloads and public Wi-Fi practices",
    ],
  },
  {
    title: "Safer accounts and devices",
    description:
      "Build repeatable habits that reduce avoidable account and device exposure.",
    topics: [
      "Use unique passphrases, password managers and multi-factor authentication",
      "Keep devices, browsers and applications updated",
      "Review account access and protect work devices",
    ],
  },
  {
    title: "Data handling and incident readiness",
    description:
      "Make it easier for teams to protect information and raise issues early.",
    topics: [
      "Share and store information using approved tools",
      "Recognise possible account compromise or data exposure",
      "Follow a clear internal reporting and escalation route",
    ],
  },
  {
    title: "Digital skills and secure delivery",
    description:
      "Tailor practical learning to the people who use, support or build your technology.",
    topics: [
      "Build confidence with workplace software and digital workflows",
      "Discuss secure design, access boundaries and dependency upkeep",
      "Turn a technology challenge into clear requirements and next steps",
    ],
  },
];

const reviewAreas = [
  {
    title: "Website and application exposure",
    description:
      "Review only the agreed domains, applications, APIs and test accounts, with attention to the parts of the service the owner has asked us to assess.",
  },
  {
    title: "Identity and access",
    description:
      "Assess agreed login, session, account-recovery and permission boundaries for risks that could expose accounts or information.",
  },
  {
    title: "Data handling and configuration",
    description:
      "Review relevant input handling, information exposure, security configuration, transport protection and security headers at a high level.",
  },
  {
    title: "Risk and remediation",
    description:
      "Explain findings in context, rank them by practical risk, and suggest proportionate fixes the system owner can plan and verify.",
  },
];

const securityDeliverables = [
  "A written record of the approved scope, assumptions and assessment window",
  "An executive summary and prioritised findings for technical and non-technical readers",
  "Carefully limited evidence and practical remediation recommendations",
  "An optional follow-up review of agreed fixes, with remaining risks recorded",
];

const defaultProcess = [
  ["01 / Understand", "Talk through the context, goals and people involved."],
  ["02 / Scope", "Agree deliverables, boundaries, timing and responsibilities."],
  ["03 / Deliver", "Work to the agreed plan, test carefully and share progress."],
  ["04 / Handover", "Document the outcome and discuss support or next steps."],
];

const serviceProcesses: Partial<Record<ServiceKey, { title: string; steps: string[][] }>> = {
  training: {
    title: "Learning shaped around your people.",
    steps: [
      ["01 / Set goals", "Agree audience, current confidence, desired outcomes and accessibility needs."],
      ["02 / Tailor", "Choose relevant examples, format and level with the organiser."],
      ["03 / Learn", "Deliver an interactive session with practical, safe examples."],
      ["04 / Follow up", "Share a concise recap and identify useful next learning steps."],
    ],
  },
  cybersecurity: {
    title: "Clear boundaries from start to finish.",
    steps: [
      ["01 / Authorise", "Confirm the system owner's written permission and named contact."],
      ["02 / Scope", "Record exact targets, exclusions, test accounts, timing and safety limits."],
      ["03 / Assess", "Review only the approved scope using non-destructive methods."],
      ["04 / Report", "Explain evidence, priorities, mitigations and any agreed recheck."],
    ],
  },
};

function TrainingDetails() {
  return (
    <>
      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Learning that fits the audience</span>
            <h2>Practical skills for safer, more confident work.</h2>
            <p>
              Select a starting point for a staff workshop, community session, student
              learning activity or technical-team discussion. Content and depth are
              agreed with you before delivery.
            </p>
          </div>
          <div className="training-program-grid">
            {trainingPrograms.map((program) => (
              <article className="training-program-card" key={program.title}>
                <BookOpenCheck aria-hidden="true" size={25} />
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <ul>
                  {program.topics.map((topic) => (
                    <li key={topic}><Check aria-hidden="true" size={16} />{topic}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container consultant-profile">
          <div className="consultant-profile-copy">
            <span className="eyebrow">Consultant profile</span>
            <h2>Meet Bafokeng Khoali.</h2>
            <p>
              Bafokeng is an IT specialist and full-stack developer based in Maseru.
              His public portfolio describes work across software development,
              AI/ML systems and IT infrastructure.
            </p>
            <p>
              Explore the profile for the published background, education, projects
              and certificates. Training topics and consulting scope are agreed for
              each engagement; no security certification or accreditation is implied.
            </p>
            <a
              className="button button-outline"
              href="https://bkresume.vercel.app/about.html"
              rel="noreferrer"
              target="_blank"
            >
              Open the full consultant profile <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>
          <div className="consultant-profile-embed">
            <div className="consultant-profile-heading">
              <strong>Professional profile</strong>
              <a href="https://bkresume.vercel.app/" rel="noreferrer" target="_blank">
                bkresume.vercel.app <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </div>
            <iframe
              title="Consultant profile of Bafokeng Khoali"
              src="https://bkresume.vercel.app/about.html"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
            <p>
              If the embedded profile does not load, use the full-profile link.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function CybersecurityDetails() {
  return (
    <>
      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Website penetration testing</span>
            <h2>Understand risk in the systems you own.</h2>
            <p>
              A scoped web security assessment looks for weaknesses in the agreed
              service and explains what to address first. Typical review areas are
              agreed in advance and may draw on established guidance such as OWASP.
            </p>
          </div>
          <div className="security-review-grid">
            {reviewAreas.map((area) => (
              <article className="security-review-card" key={area.title}>
                <ShieldCheck aria-hidden="true" size={25} />
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container security-delivery-layout">
          <div>
            <span className="eyebrow">What you receive</span>
            <h2>Findings your team can act on.</h2>
            <p>
              The handover is designed to help owners and developers understand
              what was reviewed, what matters, and how to plan remediation.
            </p>
          </div>
          <ul className="security-deliverables">
            {securityDeliverables.map((item) => (
              <li key={item}><Check aria-hidden="true" size={18} />{item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container awareness-layout">
          <div>
            <span className="eyebrow">Cybersecurity training & awareness</span>
            <h2>Make safer choices part of everyday work.</h2>
            <p>
              Awareness sessions help people recognise risks, protect accounts and
              know how to report concerns. Sessions can be tailored for staff,
              students, managers or technical teams.
            </p>
          </div>
          <div className="awareness-topics">
            <p><strong>Safer messages</strong><span>Recognise suspicious requests, verify identity and report concerns.</span></p>
            <p><strong>Accounts and devices</strong><span>Use strong authentication, updates and approved access practices.</span></p>
            <p><strong>Information care</strong><span>Handle, share and store information using agreed organisational rules.</span></p>
            <Link className="text-link" to="/training-consultancy">
              Explore training and consultancy <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container security-boundary">
          <ShieldCheck aria-hidden="true" size={24} />
          <div>
            <h2>Authorisation and safety come first.</h2>
            <p>
              Testing starts only after written permission from the system owner and
              an agreed scope, schedule, contacts and exclusions. Work stays within
              those limits and avoids destructive actions, service disruption,
              credential theft and unnecessary access to personal data. Findings are
              shared privately with the authorised contact.
            </p>
            <p>
              This service is not a guarantee of security, a compliance certificate
              or a substitute for ongoing monitoring and maintenance.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServicePage({ service }: { service: ServiceKey }) {
  const details = serviceDetails[service];
  const Icon = details.icon;
  const process = serviceProcesses[service] ?? {
    title: "Clarity before complexity.",
    steps: defaultProcess,
  };

  return (
    <>
      <PageIntro eyebrow={details.eyebrow} title={details.title} description={details.description}>
        <Link className="button button-primary" to="/contact">
          {service === "cybersecurity" ? "Discuss an authorised review" : "Talk through your needs"}
          <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </PageIntro>
      <section className="section">
        <div className="container service-layout">
          <div className="service-main">
            <span className="service-icon-large"><Icon aria-hidden="true" size={30} strokeWidth={1.6} /></span>
            <span className="eyebrow">A considered approach</span>
            <h2>
              {service === "cybersecurity"
                ? "A scoped security review, shaped around your goals."
                : `${details.title}, shaped around your goals.`}
            </h2>
            <p className="body-lede">{details.intro}</p>
            <div className="service-list">
              {details.services.map((item) => (
                <div className="service-list-item" key={item}><span><Check size={15} /></span>{item}</div>
              ))}
            </div>
          </div>
          <aside className="service-aside">
            <span className="eyebrow">Good to know</span>
            <p>{details.note}</p>
            <div className="service-aside-rule" />
            <span className="aside-label">A clear starting point</span>
            <p>We&apos;ll listen, ask the right questions and help you decide what makes sense next.</p>
            <Link className="text-link" to="/contact">Start a conversation <ArrowRight size={16} /></Link>
          </aside>
        </div>
      </section>
      {service === "training" && <TrainingDetails />}
      {service === "cybersecurity" && <CybersecurityDetails />}
      <section className="section section-soft">
        <div className="container service-steps">
          <div><span className="eyebrow">The process</span><h2>{process.title}</h2></div>
          <div className="service-step-list">
            {process.steps.map(([title, description]) => (
              <p key={title}><strong>{title}</strong><span>{description}</span></p>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container related-links">
          <div><span className="eyebrow">Explore more</span><h2>Connected expertise.</h2></div>
          <Link to="/solutions">Digital solutions <ArrowUpRight size={16} /></Link>
          {service === "systems" && (
            <Link to="/solutions/hr-workforce-management">HR & workforce systems catalogue <ArrowUpRight size={16} /></Link>
          )}
          <Link to="/training-consultancy">Training & consultancy <ArrowUpRight size={16} /></Link>
          <Link to="/cybersecurity">Cybersecurity <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

export function SolutionsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Solutions"
        title="Practical technology. Thoughtfully delivered."
        description="Explore how digital systems, training and security can help you address the needs of your organisation."
      >
        <Link className="button button-primary" to="/contact">Request a consultation <ArrowUpRight size={17} /></Link>
      </PageIntro>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Three connected pillars</span>
            <h2>Right-sized support for real-world needs.</h2>
            <p>We start with what you need to achieve, then shape a sensible approach around it.</p>
          </div>
          <div className="solution-cards">
            {Object.entries(serviceDetails).slice(0, 3).map(([key, item], index) => {
              const Icon = item.icon;
              const href = key === "systems" ? "/solutions/systems-software" : `/${key === "training" ? "training-consultancy" : key}`;
              return (
                <Link className="solution-card" key={key} to={href}>
                  <span className="solution-number">0{index + 1}</span>
                  <Icon aria-hidden="true" size={26} strokeWidth={1.6} />
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="text-link">Explore this area <ArrowUpRight size={16} /></span>
                </Link>
              );
            })}
          </div>
          <div className="supporting-callout hr-systems-callout">
            <div><span className="eyebrow">Custom systems</span><h3>HR & workforce management</h3></div>
            <p>Explore 67 modular HR system ideas, indicative Lesotho Loti starting estimates and the questions to resolve before implementation.</p>
            <Link className="text-link" to="/solutions/hr-workforce-management">View the catalogue <ArrowRight size={16} /></Link>
          </div>
          <div className="supporting-callout">
            <div><span className="eyebrow">Also available</span><h3>Supporting IT services</h3></div>
            <p>Diagnostics, maintenance and practical technical support remain available where the right scope and capacity are confirmed.</p>
            <Link className="text-link" to="/it-support">Explore IT support <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container service-steps">
          <div><span className="eyebrow">How we work</span><h2>From the question to a clear plan.</h2></div>
          <div className="service-step-list">
            <p><strong>Discover</strong><span>Understand the context, users and desired outcome.</span></p>
            <p><strong>Plan</strong><span>Set scope, priorities and an appropriate approach.</span></p>
            <p><strong>Deliver</strong><span>Build, teach or review with care and accountability.</span></p>
            <p><strong>Support</strong><span>Hand over clearly and identify the next useful step.</span></p>
          </div>
        </div>
      </section>
    </>
  );
}
