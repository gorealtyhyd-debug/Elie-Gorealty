import { seo, site } from '@/data/site';
import EnquiryForm from '@/components/forms/EnquiryForm';

/** Contact details and the enquiry form (which opens WhatsApp with the details filled in). */
export default function Enquire() {
  return (
    <section className="sec px enquire" id="enquire">
      <div className="enq-grid">
        <div>
          <div className="label r">Enquire</div>
          <h2 className="display h2 r d1">
            Let’s find your
            <br />
            <em>perfect</em> property.
          </h2>
          <dl className="contact-list r d2">
            <div>
              <dt>Head office</dt>
              <dd>
                <a href={`tel:${site.phone}`}>{site.phoneLabel}</a> ·{' '}
                <a href={`tel:${site.phone2}`}>{site.phone2Label}</a>
              </dd>
            </div>
            {site.email && (
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>Visit</dt>
              <dd>
                <a href={seo.mapUrl} target="_blank" rel="noopener" title="Open our office on Google Maps">
                  {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
                </a>
              </dd>
            </div>
            <div>
              <dt>Hours</dt>
              <dd>{site.hours}</dd>
            </div>
          </dl>
        </div>
        <EnquiryForm />
      </div>
    </section>
  );
}
