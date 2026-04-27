import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: "Contact Sams — Free Quote | Barry Electrician",
  description:
    "Get a free quote from Sams in Barry. Call (555) 123-4567 or fill out our contact form. 24/7 emergency electrician available. 24 Windsor Road, Barry.",
  alternates: { canonical: '/contact' },
  openGraph: {
    title: "Contact Sams — Free Quote",
    description:
      "Get a free quote from Sams in Barry. Call (555) 123-4567 or fill out our contact form. 24/7 emergency service available.",
    url: '/contact',
  },
  twitter: {
    title: "Contact Sams — Free Quote",
    description:
      "Get a free quote from Sams in Barry. Call (555) 123-4567. 24/7 emergency electrician available.",
  },
};

const businessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Electrician',
  name: "Sams",
  url: 'https://www.samselectrical.com',
  telephone: '+15551234567',
  email: 'info@samselectrical.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '24 Windsor Road',
    addressLocality: 'Barry',
    addressCountry: 'GB',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 51.405, longitude: -3.2835 },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '18:00',
    },
  ],
  priceRange: '$$',
  image: 'https://www.samselectrical.com/images/pexels_33531830.jpeg',
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.samselectrical.com/' },
    { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://www.samselectrical.com/contact' },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Get In Touch</span>
          <h1>Contact Us</h1>
          <p>We&apos;d love to hear from you — reach out anytime</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <ContactForm />

            {/* Contact Info */}
            <div className="contact-info">
              <div className="info-card">
                <div className="info-icon">&#128205;</div>
                <div>
                  <h4>Our Office</h4>
                  <p>
                    24 Windsor Road
                    <br />
                    Barry
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">&#128222;</div>
                <div>
                  <h4>Phone</h4>
                  <p>
                    (555) 123-4567
                    <br />
                    Mon&ndash;Fri: 7am &ndash; 6pm
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">&#9993;</div>
                <div>
                  <h4>Email</h4>
                  <p>
                    info@samselectrical.com
                    <br />
                    We reply within 24 hours
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-icon">&#9888;&#65039;</div>
                <div>
                  <h4>Emergency Service</h4>
                  <p>
                    (555) 999-0000
                    <br />
                    Available 24/7
                  </p>
                </div>
              </div>

              {/* Map */}
              <div className="map-container">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2448.5!2d-3.2835!3d51.4050!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjQgV2luZHNvciBSb2FkLCBCYXJyeQ!5e0!3m2!1sen!2suk!4v1"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Sams - 24 Windsor Road, Barry"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
