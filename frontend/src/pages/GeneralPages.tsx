import { useState, type FormEvent } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, CircleHelp, ExternalLink, FileCheck2, Github, Mail, Phone, ShieldCheck } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { industries, pillars, projects } from "../content";
import PageIntro from "../components/PageIntro";

export function AboutPage() {
  const values = [
    ["Innovation", "Choose practical ideas and keep improving."],
    ["Integrity", "Be honest about scope, capabilities and outcomes."],
    ["Professionalism", "Communicate clearly and deliver thoughtfully."],
    ["Customer focus", "Understand the need before proposing a solution."],
    ["Continuous learning", "Build knowledge as technology changes."],
    ["Digital empowerment", "Make technology more useful and accessible."],
  ];

  return (
    <>
      <PageIntro
        eyebrow="About BCS"
        title="Technology should create opportunity."
        description="Baffy's Computer Solutions is building a people-first technology practice focused on digital solutions, skills and safer technology."
      />
      <section className="section">
        <div className="container split-section">
          <div><span className="eyebrow">Our perspective</span><h2>Start with people. Solve the right problem.</h2></div>
          <div>
            <p className="body-lede">We believe technology is most valuable when it helps people do meaningful things better.</p>
            <p>That means listening before recommending, being clear about what a project involves, and choosing approaches that make sense for the people who will use and maintain them.</p>
            <p>Our work is organised around three connected areas: digital solutions, training and consultancy, and cybersecurity. Practical IT support complements that work when it is a good fit.</p>
          </div>
        </div>
      </section>
      <section className="section section-mission">
        <div className="container mission-vision-grid">
          <article>
            <span className="eyebrow eyebrow-light">Our mission</span>
            <h2>Empower people with practical technology.</h2>
            <p>To help people, businesses and institutions build digital skills, improve the way they work and make more confident technology decisions.</p>
          </article>
          <article>
            <span className="eyebrow eyebrow-light">Our vision</span>
            <h2>A trusted partner for a digital future.</h2>
            <p>To become a trusted technology and digital solutions company recognised for meaningful contributions to digital transformation in Lesotho and beyond.</p>
          </article>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">What guides us</span><h2>Principles behind the work.</h2></div>
          <div className="values-grid">{values.map(([name, text]) => <article className="value-card" key={name}><span className="value-mark"><Check size={17} /></span><h3>{name}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Our focus</span><h2>Three ways to make a difference.</h2></div>
          <div className="pillar-grid">{pillars.map(({ number, title, description, href, icon: Icon }) => <Link className="pillar-card" key={title} to={href}><div className="card-topline"><span>{number}</span><Icon size={24} /></div><h3>{title}</h3><p>{description}</p><span className="text-link">Explore <ArrowUpRight size={16} /></span></Link>)}</div>
        </div>
      </section>
    </>
  );
}

export function IndustriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Who we serve"
        title="Useful technology for every kind of team."
        description="Different people face different challenges. We shape conversations around your context, goals and the people you support."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Potential pathways</span><h2>Where could technology help you?</h2><p>These are examples of common needs, not a list of clients or completed engagements.</p></div>
          <div className="industry-detail-grid">
            {industries.map(({ title, icon: Icon }, index) => (
              <article className="industry-detail-card" key={title}>
                <span className="industry-detail-icon"><Icon size={24} strokeWidth={1.7} /></span>
                <span className="industry-index">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{[
                  "Build digital confidence and explore practical systems for learners, educators and administrators.",
                  "Improve everyday workflows, strengthen your online presence and plan technology investments.",
                  "Bring systems, digital skills and responsible security into a clearer organisational plan.",
                  "Make digital tools more accessible and support community-focused work.",
                  "Develop useful skills and get considered advice for your next technology step.",
                  "Give people the knowledge and tools to work more effectively together.",
                ][index]}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft"><div className="container compact-cta"><div><span className="eyebrow">Every situation is different</span><h2>Tell us what you&apos;re working toward.</h2></div><Link className="button button-primary" to="/contact">Start a conversation <ArrowRight size={17} /></Link></div></section>
    </>
  );
}

export function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = [
    { id: "all", label: "All projects" },
    { id: "solutions", label: "Digital solutions" },
    { id: "security", label: "Security & networks" },
    { id: "learning", label: "Learning & skills" },
  ];
  const visibleProjects = activeFilter === "all"
    ? projects
    : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      <PageIntro
        eyebrow="Our work"
        title="Digital work, made practical."
        description="Explore software, learning and security projects built to solve real problems and support people across Lesotho."
      />
      <section className="section">
        <div className="container">
          <div className="projects-heading">
            <div>
              <span className="eyebrow">Selected projects</span>
              <h2>Different challenges. Thoughtful technology.</h2>
              <p>Project statuses and links reflect the published portfolio and public repositories; private repository contents have not been independently reviewed.</p>
            </div>
            <Link className="text-link" to="/contact">Discuss a project <ArrowUpRight size={16} /></Link>
          </div>
          <div aria-label="Filter projects" className="project-filters" role="group">
            {filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter.id}
                className={`project-filter${activeFilter === filter.id ? " is-active" : ""}`}
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="projects-grid">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.name}>
                  <div className={`project-visual project-visual-${project.category}`}>
                    <span className="project-visual-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="project-visual-icon"><Icon aria-hidden="true" size={30} strokeWidth={1.6} /></span>
                    <span className="project-visual-wordmark">{project.name}</span>
                    <span aria-hidden="true" className="project-visual-orbit" />
                  </div>
                  <div className="project-card-body">
                    <div className="project-meta">
                      <span className="project-category">{project.category === "security" ? "Security & networks" : project.category === "learning" ? "Learning & skills" : "Digital solutions"}</span>
                      <span className="project-status"><span />{project.status}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-summary">{project.description}</p>
                    <details className="project-details">
                      <summary>Project details <ArrowRight aria-hidden="true" size={14} /></summary>
                      <p>{project.detail}</p>
                    </details>
                    <div className="project-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </div>
                    <div className="project-links">
                      {project.links.map((link) => {
                        const isGithub = link.href.includes("github.com");
                        const ActionIcon = isGithub ? Github : ExternalLink;
                        return (
                          <a
                            href={link.href}
                            key={link.href}
                            rel="noreferrer noopener"
                            target="_blank"
                          >
                            <ActionIcon aria-hidden="true" size={14} />
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="projects-source-note">Live-service availability can change. Product functionality and development stages are described as published and are not represented as an independent security or operational certification.</p>
        </div>
      </section>
    </>
  );
}

export function InsightsPage() {
  return (
    <>
      <PageIntro
        eyebrow="Insights"
        title="Clear ideas for a changing digital world."
        description="Useful, reviewed guidance on digital transformation, software, cybersecurity and practical digital skills."
      />
      <section className="section">
        <div className="container empty-content">
          <span className="empty-icon"><BookOpen size={26} /></span>
          <span className="eyebrow">Thoughtful, not rushed</span>
          <h2>New resources are in the works.</h2>
          <p>We&apos;re preparing useful articles with clear publication dates and careful technical review. Until then, explore the services or get in touch with a question.</p>
          <Link className="text-link" to="/solutions">Explore our services <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState("");
  const isQuoteRequest = searchParams.get("enquiry") === "quote";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("This website preview is not connected to an email service yet. Your details have not been sent or saved. Please try again after the contact service is configured.");
  }

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title={isQuoteRequest ? "Let’s scope your project." : "Let’s start with a conversation."}
        description="Tell us what you’re hoping to achieve. We’ll use that context to help identify a useful next step."
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-intro">
            <span className="eyebrow">A good first step</span>
            <h2>Share the challenge, not a perfect brief.</h2>
            <p>You don&apos;t need to have everything figured out. A few details about your goals will help shape a useful conversation.</p>
            <div className="contact-assurance"><ShieldCheck size={20} /><span><strong>Privacy matters</strong><span>This preview does not transmit or store form details.</span></span></div>
            <div className="contact-assurance"><CircleHelp size={20} /><span><strong>Not sure where to start?</strong><span>Choose the area that feels closest. We can clarify the rest together.</span></span></div>
            <div className="contact-details">
              <span className="eyebrow">Contact BCS directly</span>
              <a href="mailto:baffy.bcs@gmail.com"><Mail aria-hidden="true" size={17} />baffy.bcs@gmail.com</a>
              <a href="tel:+26663210786"><Phone aria-hidden="true" size={17} />+266 6321 0786</a>
              <a href="https://wa.me/26663210786" rel="noreferrer noopener" target="_blank"><ExternalLink aria-hidden="true" size={16} />Message us on WhatsApp</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-grid">
              <label className="form-field"><span>Your name <b>*</b></span><input autoComplete="name" maxLength={120} name="name" placeholder="How should we address you?" required /></label>
              <label className="form-field"><span>Email address <b>*</b></span><input autoComplete="email" maxLength={254} name="email" placeholder="you@example.com" required type="email" /></label>
              <label className="form-field"><span>Organisation <em>Optional</em></span><input autoComplete="organization" maxLength={160} name="organisation" placeholder="Company, school or organisation" /></label>
              <label className="form-field"><span>What can we help with? <b>*</b></span><select defaultValue="" name="enquiryType" required><option disabled value="">Choose an area</option><option>Digital solutions</option><option>Training & consultancy</option><option>Cybersecurity</option><option>IT support</option><option>Partnership or other</option></select></label>
              <label className="form-field form-field-wide"><span>Tell us a little more <b>*</b></span><textarea maxLength={2000} name="message" placeholder="What are you trying to achieve?" required rows={5} /></label>
              <label className="consent-field form-field-wide"><input name="consent" required type="checkbox" /><span>I agree that Baffy&apos;s Computer Solutions may use these details to respond to my enquiry. <Link to="/privacy-policy">Read the privacy notice.</Link></span></label>
            </div>
            <button className="button button-primary form-submit" type="submit">Review enquiry <ArrowUpRight size={17} /></button>
            <p aria-live="polite" className="form-preview-note">Preview only: this form is not yet connected to an email provider or backend.</p>
            {status && <p aria-live="assertive" className="form-status" role="alert">{status}</p>}
          </form>
        </div>
      </section>
      <section className="section section-soft"><div className="container contact-bottom-note"><span className="eyebrow">A helpful reminder</span><p>Please do not send passwords, health information or other sensitive details through a general enquiry.</p></div></section>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageIntro eyebrow="Privacy" title="Your information deserves care." description="This notice describes the current behaviour of this website preview and what will need review before any data-collection service is launched." />
      <section className="section"><article className="container legal-content">
        <span className="legal-notice"><ShieldCheck size={18} /> Current site status: no enquiry backend, account system, analytics or database is connected.</span>
        <h2>Information submitted through the preview</h2><p>The contact form is a visual and interaction preview only. It does not transmit or store the information entered. Do not enter sensitive personal, financial or confidential information.</p>
        <h2>Future contact services</h2><p>Before a live contact service is enabled, this notice must be updated to identify the organisation responsible for the data, the information collected, the purpose, recipients, retention period and a contact route for privacy questions.</p>
        <h2>Cookies, local storage and analytics</h2><p>This website uses browser local storage to remember your light or dark theme preference. That preference stays in your browser and is not sent to BCS. The site does not currently include analytics, advertising pixels or an account login. If these are introduced later, the privacy notice and any applicable consent controls must be updated before release.</p>
        <h2>Security and updates</h2><p>Only information required for a clearly explained purpose should be collected. Access, retention and deletion procedures must be defined before enquiry data is stored.</p>
        <p className="legal-review-note">This draft should be reviewed and approved for the organisation and applicable law before production use.</p>
      </article></section>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageIntro eyebrow="Terms" title="Clear expectations make better work." description="These draft website terms explain the limited purpose of this frontend preview. They are not a substitute for approved legal terms." />
      <section className="section"><article className="container legal-content">
        <span className="legal-notice"><FileCheck2 size={18} /> This frontend is an informational website preview.</span>
        <h2>Website information</h2><p>Content is provided to describe areas of interest and possible services. It is not a binding offer, statement of guaranteed availability or substitute for a written project agreement.</p>
        <h2>Project scope</h2><p>Any service, deliverable, schedule, fee, assessment or support arrangement must be agreed in writing before work begins.</p>
        <h2>Security assessments</h2><p>No security test may be performed without explicit written authorisation, agreed systems, boundaries, timing and rules of engagement.</p>
        <h2>Third-party services</h2><p>Future integrations, if added, will be subject to their own terms and privacy information.</p>
        <p className="legal-review-note">These draft terms require review and approval before production use.</p>
      </article></section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="not-found"><div className="container"><span className="eyebrow">404 · Page not found</span><h1>This page took a different path.</h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-primary" to="/">Back to homepage <ArrowRight size={17} /></Link></div></section>
  );
}
