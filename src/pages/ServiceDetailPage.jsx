import { Link, useParams } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import { serviceDetails } from '../data/siteData';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = serviceDetails[slug];

  if (!service) {
    return (
      <section className="section">
        <div className="container narrow-wrap">
          <h1>Service page not found</h1>
          <p className="page-copy">The requested service page does not exist yet.</p>
          <Link to="/services" className="button button-primary">Back to Services</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section section-plain">
      <div className="container narrow-wrap">
        <SectionTitle eyebrow="Service Area" title={service.title} text={service.intro} />

        <div className="detail-panel">
          <div className="stack-grid">
            {service.bullets.map((item) => (
              <div key={item} className="detail-item">
                <div className="check-icon">+</div>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="button-row top-gap">
            <Link to="/contact" className="button button-primary">Enquire Now</Link>
            <Link to="/services" className="button button-secondary">Back to Services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
