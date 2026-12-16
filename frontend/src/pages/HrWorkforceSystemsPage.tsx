import { ArrowUpRight, Check, ChevronDown, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro";
import { hrSystemCategories } from "../hrWorkforceSystems";

const audiences = [
  {
    title: "Schools and educational institutions",
    needs: [
      "Staff and personnel records",
      "Teacher attendance, leave and duty management",
      "Recruitment, appraisals and professional development",
      "Training, certification, contracts and document management",
      "Payroll administration and reporting",
    ],
  },
  {
    title: "Hospitals, clinics and healthcare facilities",
    needs: [
      "Healthcare employee records and departmental staffing reports",
      "Shift and duty rosters, attendance, leave and overtime",
      "Recruitment, onboarding and workforce planning",
      "Training, licensing and certification tracking",
      "Payroll support",
    ],
  },
  {
    title: "Private companies and corporate businesses",
    needs: [
      "Employee records, onboarding and offboarding",
      "Payroll and benefits administration",
      "Performance reviews and recruitment",
      "Leave, attendance and timesheets",
      "Employee and manager self-service portals",
    ],
  },
  {
    title: "Sports clubs, football clubs and associations",
    needs: [
      "Staff, coaches and technical personnel records",
      "Attendance, schedules and contracts",
      "Recruitment and selection workflows",
      "Performance evaluation, club administration and reporting",
    ],
  },
  {
    title: "NGOs, government and community institutions",
    needs: [
      "Personnel databases and department, programme or branch management",
      "Employee documents and approvals",
      "Compliance and training records",
      "Staff reporting and workforce planning",
    ],
  },
  {
    title: "Other employers",
    needs: [
      "Construction, hospitality, retail and security companies",
      "Transport operators and mining companies",
      "Agricultural organisations, churches and professional associations",
      "Other employers with clearly scoped workforce needs",
    ],
  },
];

const customFeatures = [
  "Modern, responsive web dashboards for computers, tablets and phones",
  "Separate employee, manager, HR and administrator portals",
  "Role-based access control and permissions",
  "Support for multiple departments, branches and locations",
  "Configurable approval workflows and forms",
  "Searchable employee records and document management",
  "Reports, dashboards and analytics",
  "PDF and spreadsheet exports with controlled access",
  "Document uploads and expiry reminders",
  "Email notifications and system alerts",
  "Audit trails for important user actions",
  "Authorised data import, migration and third-party integrations",
];

const modules = [
  "Attendance and leave",
  "Recruitment and onboarding",
  "Contracts and documents",
  "Payroll and benefits",
  "Performance and training",
  "Management reports",
];

const implementationSteps = [
  "Discovery meeting and requirements assessment",
  "Review current processes, documents and systems",
  "Define users, roles, permissions and approval responsibilities",
  "Agree functional scope, workflow diagrams and solution architecture",
  "Review a prototype or interface where appropriate",
  "Develop in agreed milestones",
  "Test, complete security checks and support user acceptance",
  "Migrate data only where included and authorised",
  "Deploy, train administrators and prepare user guidance",
  "Hand over documentation and agree any ongoing support",
];

const governanceConsiderations = [
  "Least-privilege access and role-based permissions",
  "Secure authentication and password practices",
  "Encryption in transit and, where supported, at rest",
  "Backup and recovery procedures",
  "Audit logs for sensitive operations",
  "Controlled exports and document access",
  "Agreed data-retention and deletion rules",
  "Secure development and vulnerability remediation",
  "Written authorisation for integrations and data migration",
  "Applicable Lesotho legal and regulatory requirements",
];

const possibleAdditionalCosts = [
  "Domain registration or renewal",
  "Cloud hosting, storage or bandwidth",
  "SMS, email delivery or other usage-based services",
  "Third-party software licences",
  "Biometric devices or other physical equipment",
  "Payment gateway charges",
  "Extensive legacy-data cleaning or migration",
  "On-site travel, where applicable",
  "Maintenance and support after the agreed warranty or handover",
];

const organisationExamples = [
  "A school could start with staff records, teacher attendance, leave and professional-development tracking.",
  "A hospital could start with shift scheduling, workforce records, overtime and training compliance.",
  "A football club could start with personnel, coaching contracts, schedules and performance records.",
  "A small company could start with employee records, leave requests and payslip access.",
  "A large organisation could connect recruitment, HR, payroll, workforce planning and analytics.",
];

export default function HrWorkforceSystemsPage() {
  const systemCount = hrSystemCategories.reduce((total, category) => total + category.systems.length, 0);

  return (
    <>
      <PageIntro
        eyebrow="Custom HR and workforce management"
        title="A workforce system shaped around your organisation."
        description={`Explore ${systemCount} custom HR, employee and workforce system ideas. Start with one module or plan a connected platform after requirements discovery.`}
      >
        <div className="hr-intro-actions">
          <Link className="button button-primary" to="/contact?enquiry=quote">
            Discuss your requirements <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
          <a
            className="button button-outline"
            download
            href="/documents/Custom_HR_and_Workforce_Management_Systems_Catalogue.pdf"
          >
            Download the full catalogue (PDF) <ArrowUpRight aria-hidden="true" size={17} />
          </a>
        </div>
      </PageIntro>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">A catalogue of options</span>
            <h2>Choose what fits; you do not need every module.</h2>
            <p>
              Systems may be developed independently, combined into modules or integrated
              into a larger platform. The right option depends on your people, workflows,
              existing tools and agreed project scope.
            </p>
          </div>
          <div className="hr-audience-grid">
            {audiences.map((audience) => (
              <article className="hr-info-card" key={audience.title}>
                <h3>{audience.title}</h3>
                <ul>
                  {audience.needs.map((need) => <li key={need}>{need}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-soft" id="system-catalogue">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Indicative system catalogue</span>
            <h2>{systemCount} system ideas across ten areas.</h2>
            <p>
              Select a category to see the listed systems and their indicative
              development starting estimates in Lesotho Loti (M).
            </p>
          </div>
          <div className="hr-category-list">
            {hrSystemCategories.map((category) => (
              <details className="hr-category" key={category.title}>
                <summary>
                  <span className="hr-category-summary">
                    <strong>{category.title}</strong>
                    <span>{category.systems.length} system options</span>
                  </span>
                  <ChevronDown aria-hidden="true" size={21} />
                </summary>
                <ol className="hr-system-list">
                  {category.systems.map((system) => (
                    <li className="hr-system-row" key={system.number}>
                      <span className="hr-system-number">{system.number}</span>
                      <span className="hr-system-name">{system.title}</span>
                      <span className="hr-system-price">From {system.startingPrice}</span>
                    </li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
          <p className="hr-catalogue-note">
            These are approximate starting development estimates, not fixed quotations,
            binding offers or guaranteed market prices. Final costs depend on user numbers,
            workflows, integrations, security requirements, data migration, hosting,
            support, third-party services and implementation complexity. A formal quotation
            follows requirements discovery and an agreed scope.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Possible custom features</span>
            <h2>Connect the work people already do.</h2>
            <p>
              Feature availability is confirmed during requirements discovery and depends
              on the system design, integrations and security needs.
            </p>
          </div>
          <ul className="hr-feature-grid">
            {customFeatures.map((feature) => (
              <li key={feature}><Check aria-hidden="true" size={18} />{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Example modular implementation</span>
            <h2>Begin with an employee records core.</h2>
            <p>
              A central platform can provide a consistent employee record while access is
              restricted according to each user&apos;s role. Shared data structures,
              integrations and permissions must be designed and agreed during requirements
              analysis.
            </p>
          </div>
          <div className="hr-module-layout">
            <div className="hr-core-module">
              <span className="eyebrow">Central core</span>
              <h3>Employee records</h3>
              <p>A considered starting point for the agreed workforce information.</p>
            </div>
            <div className="hr-module-grid">
              {modules.map((module) => (
                <div className="hr-module-card" key={module}>
                  <Check aria-hidden="true" size={18} />
                  <span>{module}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Examples by organisation type</span>
            <h2>Start with a useful first step.</h2>
          </div>
          <ul className="hr-example-list">
            {organisationExamples.map((example) => (
              <li key={example}><Check aria-hidden="true" size={18} />{example}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container hr-process-layout">
          <div>
            <span className="eyebrow">Implementation and delivery</span>
            <h2>From discovery to supported handover.</h2>
            <p>
              The delivery stages below are tailored to the agreed project. Data migration,
              deployment and support are included only when they are part of the written
              scope.
            </p>
          </div>
          <ol className="hr-process-list">
            {implementationSteps.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container hr-governance">
          <ShieldCheck aria-hidden="true" size={26} />
          <div>
            <span className="eyebrow">Security, privacy and governance</span>
            <h2>Protect employee information by design.</h2>
            <p>
              Employee and payroll information is confidential. The organisation remains
              responsible for approving lawful purposes, access, retention rules and
              authorised users. Do not deploy a system with real employee data until
              relevant security, privacy and operational requirements have been agreed.
            </p>
            <ul className="hr-governance-list">
              {governanceConsiderations.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container hr-pricing-layout">
          <div>
            <span className="eyebrow">Pricing, hosting and ongoing support</span>
            <h2>Make the full project scope clear.</h2>
            <p>
              Catalogue prices do not automatically include the items below. These are
              identified separately in a formal quotation where they apply.
            </p>
          </div>
          <ul className="hr-cost-list">
            {possibleAdditionalCosts.map((item) => (
              <li key={item}><Check aria-hidden="true" size={17} />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container hr-closing">
          <span className="eyebrow">Why a custom system?</span>
          <h2>Improve the process, not just digitise the paperwork.</h2>
          <p>
            A custom system can be designed around an organisation&apos;s actual policies,
            departments, approval structures and reporting needs. It can reduce repeated
            data entry, improve access to records, make approvals easier to track and
            support more consistent management reporting.
          </p>
          <p>
            Payment milestones, delivery dates, warranty, ownership, hosting responsibilities
            and support arrangements should be recorded in a written agreement.
          </p>
          <div className="hr-intro-actions">
            <Link className="button button-primary" to="/contact?enquiry=quote">
              Request a requirements discussion <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
            <a
              className="text-link"
              download
              href="/documents/Custom_HR_and_Workforce_Management_Systems_Catalogue.pdf"
            >
              Download the supplied PDF catalogue <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <p className="hr-source-note">
            The PDF is provided as supplied. For current Baffy&apos;s Computer Solutions
            enquiries, use the company contact details in the site footer or contact page.
          </p>
        </div>
      </section>
    </>
  );
}
