import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const services = {
  "website-development": {
    mark: "WEB",
    title: "Website Development & Maintenance",
    shortTitle: "Website Development",
    intro: "We build clear, fast, and secure websites around your business, your customers, and the actions they need to take.",
    overview: "From focused business sites to custom platforms and ecommerce stores, every build starts with a practical understanding of your audience and goals.",
    solutions: [
      ["Business Website Development Service", "Business website development gives your company, services and contact details one reliable place. It typically includes a homepage, about page, service pages and an enquiry form. It suits businesses that want customers to find and contact them online.", "/business-websitedevelopment"],
      ["Custom Website Development Service", "Custom website development builds features around your own workflow, such as booking requests, enquiry management, user accounts or integrations. It suits businesses whose needs a ready-made theme cannot meet.", "/custom-websitedevelopment"],
      ["WordPress Website Development", "WordPress website development gives you a site you can update yourself. You can edit text, add images and publish blog posts without writing code. It suits content-led sites and owners who want day-to-day control."],
      ["Ecommerce Website Development Service", "An ecommerce website lets customers browse products, add them to a cart and order online. We plan product categories, checkout, payment gateway integration and order management around your catalogue.", "/ecommerce-websitedevelopment"],
      ["Responsive Website Design Service", "Responsive website design makes your pages adjust to phones, tablets and computers. Text stays readable, buttons stay easy to tap and visitors do not need to zoom.", "/responsive-websitedesign"],
      ["Website Redesign and Maintenance", "Website redesign improves an outdated or ineffective site through clearer content, stronger usability and modern design. Ongoing maintenance keeps the website secure, updated and working reliably."],
    ],
    outcomes: ["Clearer customer journeys", "Faster, mobile-first experiences", "Reliable technical foundations", "Long-term support"],
  },
  "app-development": {
    mark: "APP",
    title: "App Development",
    shortTitle: "App Development",
    intro: "We turn app ideas into polished mobile products that are useful for customers and practical for the teams behind them.",
    overview: "Whether you need an Android, iOS, or cross-platform experience, we align product strategy, interface design, engineering, and release planning.",
    solutions: [
      ["Customer apps", "Simple, engaging experiences that make everyday services easier to access and use."],
      ["Business apps", "Purpose-built tools for field teams, internal operations, appointments, and reporting."],
      ["Cross-platform products", "Shared codebases that can reduce delivery effort while supporting mobile platforms."],
      ["Integrations and support", "Secure APIs, third-party connections, updates, testing, and post-launch care."],
    ],
    outcomes: ["Native-quality experiences", "Consistent cross-platform UI", "Scalable app architecture", "Maintainable delivery"],
  },
  "custom-software": {
    mark: "SYS",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    intro: "We create focused software that automates work, connects business systems, and gives teams a clearer way to operate.",
    overview: "When an off-the-shelf product is too limited or too complicated, we design a tailored system around real workflows and measurable business needs.",
    solutions: [
      ["Business platforms", "Web-based systems that bring people, data, workflows, and decisions into one place."],
      ["Workflow automation", "Automation for approvals, notifications, reporting, records, and repetitive administrative work."],
      ["Management dashboards", "Accessible reporting and operational views tailored to your team and key metrics."],
      ["System integrations", "Reliable connections between databases, internal tools, CRMs, ERPs, payment services, and APIs."],
    ],
    outcomes: ["Less manual administration", "Connected business data", "Workflow visibility", "A system designed to scale"],
  },
  "digital-marketing": {
    mark: "GROW",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    intro: "We connect search strategy, paid media, content, and analytics to build sustainable demand and measurable growth.",
    overview: "We turn business goals into a practical marketing plan, then improve the channels that are bringing qualified traffic and real commercial results.",
    solutions: [
      ["Search engine optimization", "Technical, local, and content SEO built to improve visibility and organic demand."],
      ["Search and social ads", "Focused campaigns across search and social platforms with clear targeting and tracking."],
      ["Content marketing", "Useful, search-led content that explains your offer and supports customer decisions."],
      ["Lead generation", "Measurement, landing pages, conversion improvements, and reporting tied to enquiries or sales."],
    ],
    outcomes: ["More qualified visibility", "Better conversion journeys", "Clearer campaign reporting", "Continuous optimization"],
  },
} as const;

type ServiceSlug = keyof typeof services;

export function generateStaticParams() {
  return (Object.keys(services) as ServiceSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!(slug in services)) return {};

  const service = services[slug as ServiceSlug];
  if (slug === "website-development") {
    return {
      title: "Business Website Development in Kolkata | Keystone",
      description:
        "Business website development service in Kolkata for clear, responsive company websites, ecommerce stores and custom business needs.",
    };
  }

  return {
    title: `${service.title} | Keystone Consultancy`,
    description: service.intro,
  };
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M4.167 10h11.666m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: slugParam } = await params;
  const slug = slugParam as ServiceSlug;
  if (!(slug in services)) notFound();
  const service = services[slug];

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Technology", href: "/technology" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Keystone Consultancy home"><Image src="/keystone-logo.jpeg" alt="Keystone Consultancy logo" width={1024} height={768} className="brand-logo" /></Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => item.label === "Services" ? (
              <div className="nav-dropdown" key={item.label}>
                <Link href="/services" className="nav-dropdown-trigger nav-active">Services<svg aria-hidden="true" viewBox="0 0 12 12" fill="none"><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
                <div className="nav-dropdown-menu">
                  {(Object.entries(services) as [ServiceSlug, (typeof services)[ServiceSlug]][]).map(([key, item]) => (
                    <Link href={`/services/${key}`} key={key}>{item.title}</Link>
                  ))}
                </div>
              </div>
            ) : <Link href={item.href} key={item.label}>{item.label}</Link>)}
          </nav>
          <Link className="header-cta" href="/contact">Start a project <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="about-hero service-detail-hero">
          <div className="content-width about-hero-inner service-detail-hero-inner">
            <p className="about-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{service.shortTitle}</span></p>
            <div className="service-detail-hero-copy">
              <span className="service-detail-mark">{service.mark}</span>
              <h1>{service.title}</h1>
              <p className="about-hero-description">{service.intro}</p>
            </div>
            <Link className="button button-primary" href="/contact">Discuss your project <ArrowIcon /></Link>
          </div>
        </section>

        <section className="service-detail-overview section-band">
          <div className="content-width service-detail-overview-grid">
            <div className="section-heading">
              <p className="section-kicker">THE SERVICE</p>
              <h2>A practical solution for the real work.</h2>
            </div>
            <p>{service.overview}</p>
          </div>
        </section>

        <section className="service-solutions section-band">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">WHAT WE BUILD</p>
              <h2>Core capabilities, shaped for your goals.</h2>
            </div>
            <div className="service-solutions-grid">
              {service.solutions.map(([title, description, href], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  {href && <Link href={href}>Explore this service <ArrowIcon /></Link>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {slug === "website-development" && (
          <section className="faq-section section-band" id="website-service-faq">
            <div className="content-width faq-content">
              <div className="section-heading">
                <p className="section-kicker">WEBSITE DEVELOPMENT FAQ</p>
                <h2>Questions about ecommerce websites</h2>
              </div>
              <div className="faq-list">
                <details>
                  <summary><span className="faq-question">Can you build an ecommerce website for my products?</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
                  <p>Yes. An ecommerce website can include product listings, a shopping cart, checkout and payment integration. We agree the required features before providing a quote.</p>
                </details>
              </div>
            </div>
          </section>
        )}

        <section className="service-outcomes section-band">
          <div className="content-width service-outcomes-grid">
            <div className="section-heading">
              <p className="section-kicker">THE VALUE</p>
              <h2>Designed to support sustainable growth.</h2>
            </div>
            <div className="service-outcomes-list">
              {service.outcomes.map((outcome) => <p key={outcome}><span aria-hidden="true">✓</span>{outcome}</p>)}
            </div>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="content-width technology-cta-inner">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">START A CONVERSATION</p>
              <h2>Ready to build what comes next?</h2>
              <p className="roadmap-intro">Tell us what you want to achieve. We will help define the most useful next step.</p>
            </div>
            <Link className="button button-white" href="/contact">Talk to our team <ArrowIcon /></Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-grid">
          <div className="footer-column footer-brand-column"><h2>About</h2><Link className="footer-brand" href="/"><Image src="/keystone-logo.jpeg" alt="" width={1024} height={768} className="footer-logo" /></Link><p>IT &amp; digital solutions from Dum Dum, Kolkata. Thoughtful technology, built for growth.</p></div>
          <div className="footer-column"><h2>Company</h2><Link href="/about">About Keystone</Link><Link href="/#faq">Frequently asked questions</Link><Link href="/contact">Contact &amp; consultation</Link><Link href="/blog">Blog</Link></div>
          <div className="footer-column"><h2>Short Services</h2>{(Object.entries(services) as [ServiceSlug, (typeof services)[ServiceSlug]][]).map(([key, item]) => <Link href={`/services/${key}`} key={key}>{item.title}</Link>)}</div>
          <div className="footer-bottom"><span>© 2026 Keystone Consultancy</span><span>Dum Dum, Kolkata, West Bengal, India</span></div>
        </div>
      </footer>
    </>
  );
}
