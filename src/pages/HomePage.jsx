import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { brand, clients, serviceCards } from '../data/siteData';

const trustPoints = [
  'One point of contact across documentation-heavy EXIM requirements',
  'Practical support for registrations, incentives, customs, and special approvals',
  'Clear coordination style for manufacturers, merchants, and export teams',
  'Execution-minded assistance built for ongoing compliance, not one-off filing only',
];

const workflow = [
  ['01', 'Understand the Requirement', 'We review the transaction, documents, business model, and timeline before suggesting the right route.'],
  ['02', 'Prepare the Documentation', 'Applications, annexures, declarations, and support papers are organized to reduce avoidable objections.'],
  ['03', 'Coordinate and Follow Up', 'We stay engaged through submission, clarification, and authority-facing follow-up until the process moves ahead.'],
  ['04', 'Support the Next Step', 'Once the case closes, we remain available for repeat transactions, renewals, and connected compliance needs.'],
];

function ClientsSection() {
  return (
    <section className="section section-plain">
      <div className="container">
        <SectionTitle
          eyebrow="Trusted By"
          title="Supporting manufacturers, exporters, and trade-focused businesses."
          text="Our client base includes engineering, packaging, automotive, and export-oriented businesses that need reliable EXIM support they can keep coming back to."
        />
        <div className="client-logo-grid">
          {clients.map((client) => (
            <div key={client.name} className="client-logo-card" title={client.name}>
              <img src={client.src} alt={client.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="pill">EXIM Consultancy | DGFT | Customs | Trade Compliance</div>
            <h1>Complete export-import documentation and compliance support under one roof.</h1>
            <p className="hero-copy">
              SBR EXIM Consultants helps businesses manage DGFT filings, customs procedures,
              certifications, and ongoing trade documentation with a practical, coordination-first approach.
            </p>
            <div className="button-row">
              <Link to="/contact" className="button button-primary">Talk to Our Team</Link>
              <Link to="/services" className="button button-outline-light">Explore Services</Link>
            </div>
          </div>

          <div className="hero-side-grid">
            <div className="hero-panel">
              <div className="small-heading">Core Coverage</div>
              <div className="hero-kicker">Documentation services built for active trade operations.</div>
              <div className="service-chip-list">
                {serviceCards.map((service) => (
                  <div key={service.slug} className="service-chip">{service.title}</div>
                ))}
              </div>
            </div>
            <div className="metric-grid">
              {[
                ['4', 'Specialized service clusters'],
                ['1', 'Single-window consulting approach'],
                ['100%', 'Documentation-focused support'],
              ].map(([value, label]) => (
                <div key={label} className="metric-card">
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section split-band">
        <div className="container two-col-grid align-start">
          <div>
            <SectionTitle
              eyebrow="Why Businesses Choose Us"
              title="A support model shaped around real paperwork, real timelines, and real follow-up."
              text="The Afleo-style direction is reflected here through stronger positioning, broader EXIM coverage, and a more operational tone built around trust and execution."
            />
          </div>
          <div className="stack-grid">
            {trustPoints.map((item) => (
              <div key={item} className="check-card">
                <div className="check-icon">+</div>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsSection />

      <section className="section section-muted">
        <div className="container">
          <SectionTitle
            eyebrow="Our Services"
            title="Service areas designed like a modern EXIM solutions company."
            text="Each service area has been rewritten to feel broader, clearer, and more commercially relevant, similar to the reference site while staying tailored to SBR EXIM Consultants."
          />
          <div className="card-grid card-grid-two">
            {serviceCards.map((service) => (
              <article key={service.slug} className="service-card service-card-strong">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={`/services/${service.slug}`} className="button button-secondary">View details</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-plain">
        <div className="container">
          <SectionTitle
            eyebrow="How We Work"
            title="A straightforward process that keeps compliance work moving."
            text="We keep the workflow simple: understand the requirement, prepare the file properly, stay on top of follow-up, and support the next requirement when it comes."
          />
          <div className="card-grid card-grid-four timeline-grid">
            {workflow.map(([step, title, text]) => (
              <div key={step} className="process-card process-card-dark">
                <div className="step-number">{step}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-strip">
        <div className="container cta-strip-inner">
          <div>
            <div className="section-eyebrow">Ready To Start</div>
            <h2>Need support for DGFT, customs, or a specialized EXIM requirement?</h2>
            <p>
              Connect with <a href={`https://${brand.domain}`} className="link-accent">{brand.domain}</a> for requirement-based consulting and documentation support.
            </p>
          </div>
          <div className="button-row compact-buttons">
            <Link to="/contact" className="button button-primary">Get Consultation</Link>
            <Link to="/services" className="button button-secondary">Browse Services</Link>
          </div>
        </div>
      </section>
    </>
  );
}
