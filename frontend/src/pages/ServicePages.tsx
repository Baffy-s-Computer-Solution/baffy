import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { serviceDetails } from "../content";
import PageIntro from "../components/PageIntro";

type ServiceKey = keyof typeof serviceDetails;

export function ServicePage({ service }: { service: ServiceKey }) {
  const details = serviceDetails[service];
  const Icon = details.icon;

  return (
    <>
      <PageIntro eyebrow={details.eyebrow} title={details.title} description={details.description}>
        <Link className="button button-primary" to="/contact">
          Talk through your needs <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </PageIntro>
      <section className="section">
        <div className="container service-layout">
          <div className="service-main">
            <span className="service-icon-large"><Icon aria-hidden="true" size={30} strokeWidth={1.6} /></span>
            <span className="eyebrow">A considered approach</span>
            <h2>{details.title}, shaped around your goals.</h2>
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
      <section className="section section-soft">
        <div className="container service-steps">
          <div><span className="eyebrow">The process</span><h2>Clarity before complexity.</h2></div>
          <div className="service-step-list">
            <p><strong>01 / Understand</strong><span>Talk through the context, goals and people involved.</span></p>
            <p><strong>02 / Scope</strong><span>Agree deliverables, boundaries, timing and responsibilities.</span></p>
            <p><strong>03 / Deliver</strong><span>Work to the agreed plan, test carefully and share progress.</span></p>
            <p><strong>04 / Handover</strong><span>Document the outcome and discuss support or next steps.</span></p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container related-links">
          <div><span className="eyebrow">Explore more</span><h2>Connected expertise.</h2></div>
          <Link to="/solutions">Digital solutions <ArrowUpRight size={16} /></Link>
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
