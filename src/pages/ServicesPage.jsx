import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { serviceCards } from '../data/siteData';

export default function ServicesPage() {
  return (
    <section className="section section-muted services-showcase">
      <div className="container">
        <SectionTitle
          eyebrow="Service Coverage"
          title="Documentation, compliance, and EXIM support designed to feel complete."
          text="This page now follows the broader commercial tone of the Afleo reference, with stronger service packaging for exporters, importers, and compliance-led businesses."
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
              <Link to={`/services/${service.slug}`} className="text-link">Open service page</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
