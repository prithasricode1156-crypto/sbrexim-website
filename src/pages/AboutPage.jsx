import SectionTitle from '../components/SectionTitle';

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container two-col-grid">
        <div>
          <SectionTitle
            eyebrow="About SBR EXIM Consultants"
            title="A professional website presence for a specialized EXIM consulting firm."
            text="This website is designed to position your firm as clear, trustworthy, and service-focused. The tone, layout, and structure are built around DGFT, Customs, MEPZ, GST, and EOU support requirements."
          />
          <p className="page-copy">
            The content style is intentionally formal and business-oriented so it can be used on your
            website, company profile, or Google Business presence with only minor edits.
          </p>
        </div>

        <div className="soft-panel">
          {[
            'Professional and credibility-first presentation',
            'Designed for website, mobile, and future SEO growth',
            'Expandable service page structure',
            'Suitable for Vercel deployment with a modern UI',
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
