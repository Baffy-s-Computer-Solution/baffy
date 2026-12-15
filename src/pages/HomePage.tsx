import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  Compass,
  MoveUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { deliverySteps, industries, offerings, pillars } from "../content";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" /> Digital solutions · Skills · Security
            </span>
            <h1>
              Building smarter
              <br />
              <span>digital futures.</span>
            </h1>
            <p className="hero-lede">
              We help people and organisations make technology work better — through thoughtful
              digital solutions, practical training and responsible cybersecurity.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">
                Discuss a project <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <Link className="button button-outline" to="/solutions">
                Explore our services <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><Check size={15} /></span>
              <span>Clear thinking. Practical technology. People-first delivery.</span>
            </div>
          </div>

          <div aria-label="Digital solutions, learning and security" className="hero-visual" role="img">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-cross cross-one" />
            <div className="visual-cross cross-two" />
            <div className="visual-card visual-card-main">
              <div className="visual-card-top">
                <span className="visual-status"><span /> Technology, with purpose</span>
                <span className="visual-menu-dots">•••</span>
              </div>
              <div className="visual-symbol">
                <span className="symbol-corner corner-top" />
                <span className="symbol-corner corner-bottom" />
                <span className="symbol-core"><Compass size={39} strokeWidth={1.5} /></span>
                <span className="symbol-node node-a" />
                <span className="symbol-node node-b" />
                <span className="symbol-node node-c" />
                <span className="symbol-node node-d" />
              </div>
              <div className="visual-card-caption">
                <span>Ideas into impact</span>
                <span className="caption-arrow"><MoveUpRight size={17} /></span>
              </div>
            </div>
            <div className="floating-pill pill-solutions"><span className="pill-icon"><CircleCheck size={16} /></span> Built around people</div>
            <div className="floating-pill pill-growth"><span className="pill-icon pill-icon-dark"><ArrowDown size={16} /></span> Ready for what&apos;s next</div>
            <div className="hero-visual-label">BAFFY&apos;S COMPUTER SOLUTIONS <span>·</span> LESOTHO</div>
          </div>
        </div>
        <div className="container hero-bottom">
          <span>Helping you move forward with technology</span>
          <span className="hero-bottom-line" />
          <a href="#our-approach">Discover our approach <ArrowDown aria-hidden="true" size={14} /></a>
        </div>
      </section>

      <section className="section section-pillar" id="our-approach">
        <div className="container">
          <div className="section-heading heading-split">
            <div>
              <span className="eyebrow">What we do</span>
              <h2>Technology should move you forward.</h2>
            </div>
            <p>
              From a first idea to a more confident team, we bring the right support to the challenge
              in front of you.
            </p>
          </div>
          <div className="pillar-grid">
            {pillars.map(({ number, title, description, href, icon: Icon }) => (
              <Link className="pillar-card" key={title} to={href}>
                <div className="card-topline"><span>{number}</span><Icon aria-hidden="true" size={24} strokeWidth={1.7} /></div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="text-link">Explore <ArrowUpRight aria-hidden="true" size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container solutions-preview">
          <div className="solutions-copy">
            <span className="eyebrow">A useful place to start</span>
            <h2>Good technology starts with understanding.</h2>
            <p>
              Tell us what you&apos;re working toward. We&apos;ll help you clarify the need, explore
              practical options and agree on a sensible next step.
            </p>
            <Link className="button button-primary" to="/about">
              How we work <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>
          <div className="offering-list">
            {offerings.map(({ title, summary, icon: Icon }, index) => (
              <Link className="offering-row" key={title} to={index === 0 ? "/solutions" : index === 1 ? "/training-consultancy" : "/cybersecurity"}>
                <span className="offering-icon"><Icon aria-hidden="true" size={22} /></span>
                <span className="offering-copy"><strong>{title}</strong><span>{summary}</span></span>
                <ArrowUpRight aria-hidden="true" className="offering-arrow" size={19} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading heading-split">
            <div>
              <span className="eyebrow">Who we work with</span>
              <h2>Technology for the people behind it.</h2>
            </div>
            <Link className="text-link" to="/industries">Explore who we serve <ArrowUpRight size={16} /></Link>
          </div>
          <div className="industry-grid">
            {industries.slice(0, 4).map(({ title, icon: Icon }) => (
              <Link className="industry-tile" key={title} to="/industries">
                <Icon aria-hidden="true" size={24} strokeWidth={1.6} />
                <span>{title}</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-process">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">A clear way forward</span>
            <h2>From the first conversation to what comes next.</h2>
            <p>Every engagement is different. A thoughtful process keeps the work focused and expectations clear.</p>
          </div>
          <div className="process-grid">
            {deliverySteps.map(({ number, title, description }) => (
              <div className="process-item" key={number}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-work">
        <div className="container work-callout">
          <div className="work-callout-mark"><span>BCS</span><span>Digital, made practical.</span></div>
          <div className="work-callout-copy">
            <span className="eyebrow eyebrow-light">A conversation is a good start</span>
            <h2>Have a challenge you&apos;re ready to solve?</h2>
            <p>Share a little about what you need. We&apos;ll help you find a considered next step.</p>
            <Link className="button button-light" to="/contact">Let&apos;s talk <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-insights">
        <div className="container insights-strip">
          <div>
            <span className="eyebrow">Ideas worth sharing</span>
            <h2>Useful technology insights, coming soon.</h2>
            <p>We&apos;re preparing clear, reviewed resources on digital skills, systems and online safety.</p>
          </div>
          <Link className="button button-outline" to="/insights">Visit insights <ArrowRight size={17} /></Link>
        </div>
      </section>
    </>
  );
}
