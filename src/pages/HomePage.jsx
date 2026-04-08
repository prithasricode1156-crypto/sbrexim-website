import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { brand, clients, serviceCards } from '../data/siteData';

function ClientsSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Trusted by Leading Organizations"
          title="Supporting active clients across manufacturing and export-oriented sectors."
          text="Supporting clients across automotive, engineering, packaging, wind energy, leather, and export-oriented sectors."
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
      <section className="hero-section dark-gradient">
        <div className="container hero-grid">
          <div>
            <div className="pill">DGFT • Customs • MEPZ • GST • EOU</div>
            <h1>Professional EXIM consulting for smooth compliance and documentation.</h1>
            <p className="hero-copy">
              SBR EXIM Consultants supports businesses with practical guidance across DGFT,
              Customs, MEPZ, GST, EOU, and export-import related documentation and follow-up.
            </p>
            <div className="button-row">
              <Link to="/contact" className="button button-primary">Get Consultation</Link>
              <Link to="/services" className="button button-outline-light">View Services</Link>
            </div>
          </div>

          <div className="hero-side-grid">
            <div className="glass-card">
              <div className="small-heading">Core Strengths</div>
              <div className="mini-grid">
                {[
                  'Documentation-focused support',
                  'Responsive client coordination',
                  'Trade compliance guidance',
                  'Professional follow-up approach',
                ].map((point) => (
                  <div key={point} className="mini-card">{point}</div>
                ))}
              </div>
            </div>
            <div className="white-card">
              <div className="small-heading accent-text">Website</div>
              <a href={`https://${brand.domain}`} className="website-domain link-accent">
                {brand.domain}
              </a>
              <p>
                Built to present your consultancy with clarity, trust, and a modern professional look.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col-grid">
          <div>
            <SectionTitle
              eyebrow="About Us"
              title="Focused support for modern trade documentation and compliance."
              text="We are a specialized EXIM consulting firm offering advisory and compliance assistance across DGFT, Customs, MEPZ, GST, EOU, and export-import operations. Our approach is practical, professional, and process-oriented."
            />
          </div>
          <div className="stack-grid">
            {[
              'Specialized support for DGFT, Customs, MEPZ, GST, and EOU matters',
              'Strong industry-oriented understanding of export-import procedures',
              'Reliable coordination with regulatory and related authorities',
              'Clear and responsive support for documentation-driven requirements',
            ].map((item) => (
              <div key={item} className="check-card">
                <div className="check-icon">✓</div>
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
            title="Service areas structured for import-export businesses."
            text="Presenting your services in separate pages improves clarity for visitors and gives you room to grow your website over time."
          />
          <div className="card-grid card-grid-three">
            {serviceCards.map((service) => (
              <article key={service.slug} className="service-card">
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
                <ul>
                  {service.items.slice(0, 4).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={`/services/${service.slug}`} className="button button-secondary">Learn More</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Our Process"
            title="A simple workflow built for clarity and timely execution."
          />
          <div className="card-grid card-grid-four">
            {[
              ['01', 'Understand Requirement', 'We review the requirement, documents, and timeline before starting the process.'],
              ['02', 'Prepare Documents', 'We organize the required forms, annexures, supporting records, and compliance inputs.'],
              ['03', 'Coordinate & Follow Up', 'We support communication, submission flow, clarification handling, and status follow-up.'],
              ['04', 'Closure & Support', 'We help complete the process and remain available for ongoing compliance assistance.'],
            ].map(([step, title, text]) => (
              <div key={step} className="process-card">
                <div className="step-number">{step}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
