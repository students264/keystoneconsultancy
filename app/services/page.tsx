import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Web Development Services in Kolkata | Keystone Consultancy",
  description:
    "Explore web development services in Kolkata, including business, custom, WordPress and ecommerce website development from Keystone Consultancy.",
};

const serviceCards = [
  {
    slug: "website-development",
    mark: "WEB",
    title: "Website Development & Maintenance",
    description:
      "Business website development gives your company, services and contact details one reliable place. We plan clear, useful websites around what your customers need to understand and do.",
    items: [
      "Business Website Development",
      "Custom Website Development",
      "WordPress Website Development",
      "Ecommerce Website Development",
      "Responsive Website Design",
      "Website Redesign and Maintenance",
    ],
  },
  {
    slug: "app-development",
    mark: "APP",
    title: "App Development",
    description:
      "Custom mobile app development solutions designed to deliver seamless user experiences, improve business efficiency, and support digital growth. From planning and UI/UX design to development, API integration, and deployment, we build scalable applications tailored to your business needs.",
    items: [
      "Android & iOS App Development",
      "Cross-Platform Mobile Applications",
      "Enterprise Mobile App Development",
      "API Integration & Backend Development",
    ],
  },
  {
    slug: "custom-software",
    mark: "SYS",
    title: "Custom Software Development",
    description:
      "Tailored platforms and automation that remove bottlenecks, connect systems, and simplify operations.",
    items: ["Business platforms", "Workflow automation", "Dashboards", "Integrations"],
  },
  {
    slug: "digital-marketing",
    mark: "GROW",
    title: "Digital Marketing",
    description:
      "Search-led and performance-driven campaigns that turn attention into qualified enquiries and sales.",
    items: ["SEO", "Paid search", "Social media", "Lead generation"],
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M4.167 10h11.666m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Keystone Consultancy home">
            <Image src="/keystone-logo.jpeg" alt="Keystone Consultancy logo" width={1024} height={768} className="brand-logo" />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <div className="nav-dropdown">
              <Link href="/services" className="nav-dropdown-trigger nav-active">
                Services
                <svg aria-hidden="true" viewBox="0 0 12 12" fill="none"><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <div className="nav-dropdown-menu">
                {serviceCards.map((service) => (
                  <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>
                ))}
              </div>
            </div>
            <Link href="/technology">Technology</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="header-cta" href="/contact">Start a project <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="about-hero services-page-hero">
          <div className="content-width about-hero-inner services-hero-inner">
            <h1>Web development services in Kolkata, built around your goals.</h1>
            <p className="about-hero-description">
              Strategy, design, engineering, and growth working together to create dependable digital experiences,{" "}
              <strong>scalable web solutions, and result-driven business growth.</strong>
            </p>
            <Link className="button button-primary" href="/contact">Discuss a project <ArrowIcon /></Link>
          </div>
        </section>

        <section className="services-directory section-band">
          <div className="content-width">
            <div className="section-heading services-directory-heading">
              <p className="section-kicker">WHAT WE DO</p>
              <h2>Web Development Services in Kolkata</h2>
              <p>
                Website development, app development, custom software and digital
                marketing services shaped around your business goals.
              </p>
            </div>
            <div className="services-directory-grid">
              {serviceCards.map((service) => (
                <article className="services-directory-card" key={service.slug}>
                  {service.slug !== "website-development" && service.slug !== "app-development" && (
                    <div className="services-directory-card-head">
                      <span className="service-card-mark">{service.mark}</span>
                    </div>
                  )}
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  {service.slug === "website-development" && (
                    <div className="website-service-links">
                      <Link href="/business-websitedevelopment">Business website development</Link>
                      <Link href="/custom-websitedevelopment">Custom website development</Link>
                      <Link href="/ecommerce-websitedevelopment">Ecommerce website development</Link>
                      <Link href="/responsive-websitedesign">Responsive website design</Link>
                    </div>
                  )}
                  <Link href={`/services/${service.slug}`}>
                    Explore service <ArrowIcon />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="content-width technology-cta-inner">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">NOT SURE WHERE TO START?</p>
              <h2>Let&apos;s identify the right solution.</h2>
              <p className="roadmap-intro">Share your goals and challenges. We will map a practical scope for the next step.</p>
            </div>
            <Link className="button button-white" href="/contact">Talk to our team <ArrowIcon /></Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-grid">
          <div className="footer-column footer-brand-column">
            <h2>About</h2>
            <Link className="footer-brand" href="/" aria-label="Keystone Consultancy home"><Image src="/keystone-logo.jpeg" alt="" width={1024} height={768} className="footer-logo" /></Link>
            <p>IT &amp; digital solutions from Dum Dum, Kolkata. Thoughtful technology, built for growth.</p>
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <Link href="/about">About Keystone</Link><Link href="/#faq">Frequently asked questions</Link><Link href="/pricing">Website pricing</Link><Link href="/contact">Contact &amp; consultation</Link><Link href="/blog">Blog</Link>
          </div>
          <div className="footer-column">
            <h2>Short Services</h2>
            {serviceCards.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>)}
          </div>
          <div className="footer-bottom"><span>© 2026 Keystone Consultancy</span><span>Dum Dum, Kolkata, West Bengal, India</span></div>
        </div>
      </footer>
    </>
  );
}