import SectionTitle from '../components/SectionTitle';

export default function AboutPage() {
  return (
    <section className="section section-plain">
      <div className="container two-col-grid align-start">
        <div>
          <SectionTitle
            eyebrow="About SBR EXIM Consultants"
            title="A sharper digital presence for an EXIM firm that needs to look established and capable."
            text="This version of the website is styled around the stronger service packaging and operational credibility seen on Afleo, while staying tailored to your consultancy and service mix."
          />
          <p className="page-copy">
            The messaging is now broader and more commercial, so the business can speak to exporters,
            importers, manufacturers, and trade teams that need both advisory support and reliable execution.
          </p>
        </div>

        <div className="soft-panel">
          {[
            'Broader EXIM service positioning inspired by the reference site',
            'Sharper home and services presentation for trust and credibility',
            'Expandable service pages for future SEO and lead generation',
            'A design direction that feels more like a modern trade solutions company',
          ].map((item) => (
            <div key={item} className="soft-panel-card">
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
