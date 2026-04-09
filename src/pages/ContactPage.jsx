import SectionTitle from '../components/SectionTitle';
import { brand, serviceCards } from '../data/siteData';

export default function ContactPage() {
  return (
    <section className="section contact-section-dark">
      <div className="container two-col-grid contact-grid align-start">
        <div>
          <SectionTitle
            eyebrow="Contact Us"
            title="Ready to discuss your EXIM requirement?"
            text="Connect with us for practical guidance on documentation, registrations, customs support, certifications, and end-to-end export-import process assistance."
          />
        </div>

        <div className="contact-card">
          <div className="contact-item">
            <div className="contact-label">Business Name</div>
            <div className="contact-value">{brand.name}</div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Website</div>
            <a className="contact-value link-accent" href={`https://${brand.domain}`} target="_blank" rel="noreferrer">
              {brand.domain}
            </a>
          </div>
          <div className="contact-item">
            <div className="contact-label">Email</div>
            <div className="contact-value stack-links">
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              <a href={`mailto:${brand.secondaryEmail}`}>{brand.secondaryEmail}</a>
            </div>
          </div>
          <div className="contact-item">
            <div className="contact-label">Phone</div>
            <a className="contact-value" href={`tel:${brand.phoneRaw}`}>{brand.phone}</a>
          </div>
          <div className="contact-item">
            <div className="contact-label">Address</div>
            <a className="contact-value" href={brand.mapsLink} target="_blank" rel="noreferrer">
              {brand.location}
            </a>
          </div>

          <form
            action={`https://formsubmit.co/${brand.email}`}
            method="POST"
            className="contact-form"
          >
            <input type="hidden" name="_subject" value="New enquiry from SBR EXIM website" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_next" value={`https://${brand.domain}/contact?success=1`} />

            <div className="form-field">
              <label htmlFor="name">Full Name</label>
              <input id="name" type="text" name="name" required placeholder="Enter your name" />
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" required placeholder="Enter your email" />
              </div>
              <div className="form-field">
                <label htmlFor="phone">Phone</label>
                <input id="phone" type="tel" name="phone" required placeholder="Enter your phone number" />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="service">Service Required</label>
              <select id="service" name="service" defaultValue="">
                <option value="" disabled>Select a service</option>
                {serviceCards.map((service) => (
                  <option key={service.slug}>{service.title}</option>
                ))}
                <option>General Consultation</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows="5" placeholder="Tell us about your requirement" />
            </div>

            <button type="submit" className="button button-primary">Send Enquiry</button>
          </form>

          <div className="map-wrap">
            <iframe
              title="SBR EXIM Consultants location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(brand.location)}&output=embed`}
              width="100%"
              height="260"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="button-row compact-buttons">
            <a href={brand.mapsLink} target="_blank" rel="noreferrer" className="button button-primary">View on Google Maps</a>
            <a href={`tel:${brand.phoneRaw}`} className="button button-secondary">Call Now</a>
            <a href={`mailto:${brand.email}`} className="button button-secondary">Email Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
