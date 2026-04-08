import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { serviceCards } from '../data/siteData';

export default function ServicesPage() {
  return (
    <section className="section section-muted">
      <div className="container">
        <SectionTitle
          eyebrow="Service Pages"
          title="A multi-page service structure that you can keep expanding."
          text="Each of these sections can later become a detailed SEO page with your exact scope, requirements, and enquiry form."
        />

        <div className="card-grid card-grid-three">
          {serviceCards.map((service) => (
            <article key={service.slug} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ul>
                {service.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to={`/services/${service.slug}`} className="text-link">Open Page →</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
