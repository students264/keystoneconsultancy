import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affordable Website Development Pricing | Keystone Consultancy",
  description:
    "Learn what affects website development pricing and request a quote based on your pages, features and project requirements.",
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M4.167 10h11.666m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const faqs = [
  {
    question: "How is affordable website development pricing calculated?",
    answer:
      "Pricing depends on the number of pages, design, content, and features such as forms, ecommerce or integrations. We learn about your requirements and provide a quote for the agreed scope rather than guessing a one-size-fits-all price.",
  },
  {
    question: "Can I start with a smaller website and add features later?",
    answer:
      "Yes. We can discuss an initial set of essential pages and features, then plan future additions around your budget and business needs.",
  },
  {
    question: "How do I get a quote for my website?",
    answer:
      "Contact us with your goals, preferred pages and any required features. We will discuss the scope and next steps with you.",
  },
];

export default function PricingPage() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="Keystone Consultancy home">
            <Image src="/keystone-logo.jpeg" alt="Keystone Consultancy logo" width={1024} height={768} className="brand-logo" />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="header-cta" href="/contact">Request a quote <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="about-hero">
          <div className="content-width about-hero-inner">
            <p className="about-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Pricing</span></p>
            <h1>Website development pricing</h1>
            <p className="about-hero-description">
              Website costs depend on what you need. We&apos;ll discuss the scope,
              explain what affects the quote and help you prioritize essential work.
            </p>
            <Link className="button button-primary" href="/contact">Request a quote <ArrowIcon /></Link>
          </div>
        </section>

        <section className="faq-section section-band" id="faq">
          <div className="content-width faq-content">
            <div className="section-heading">
              <p className="section-kicker">PRICING FAQ</p>
              <h2>Affordable Website Development Pricing</h2>
              <p className="faq-intro">
                Find out what affects a website quote and how to plan a scope that fits your needs.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    <span className="faq-question">{faq.question}</span>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-grid">
          <div className="footer-column footer-brand-column">
            <h2>About</h2>
            <Link className="footer-brand" href="/" aria-label="Keystone Consultancy home">
              <Image src="/keystone-logo.jpeg" alt="" width={1024} height={768} className="footer-logo" />
            </Link>
            <p>IT &amp; digital solutions from Dum Dum, Kolkata. Thoughtful technology, built for growth.</p>
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <Link href="/about">About Keystone</Link>
            <Link href="/services">Services</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div className="footer-column">
            <h2>Website services</h2>
            <Link href="/business-websitedevelopment">Business websites</Link>
            <Link href="/custom-websitedevelopment">Custom websites</Link>
            <Link href="/ecommerce-websitedevelopment">Ecommerce websites</Link>
            <Link href="/responsive-websitedesign">Responsive design</Link>
          </div>
          <div className="footer-bottom"><span>© 2026 Keystone Consultancy</span><span>Dum Dum, Kolkata, West Bengal, India</span></div>
        </div>
      </footer>
    </>
  );
}
