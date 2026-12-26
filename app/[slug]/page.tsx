import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const websitePages = {
  "business-websitedevelopment": {
    title: "Business Website Development Service",
    pageTitle: "Business websites designed around your goals",
    description:
      "A business website gives customers a clear place to learn about your company, understand your services and contact you.",
    detail:
      "We plan useful pages, responsive layouts and enquiry paths around your customers and the actions you want them to take.",
    faqs: [],
  },
  "custom-websitedevelopment": {
    title: "Custom Website Development Service",
    pageTitle: "Custom websites for your business workflows",
    description:
      "Custom website development is useful when your business needs features that a standard website cannot provide.",
    detail:
      "We can plan booking requests, user accounts, integrations and other features around your workflow and project scope.",
    faqs: [],
  },
  "ecommerce-websitedevelopment": {
    title: "Ecommerce Website Development Service",
    pageTitle: "An online store built around your products",
    description:
      "An ecommerce website lets customers browse products, add items to a cart and place orders online.",
    detail:
      "We plan product listings, categories, checkout and payment integration around your catalogue and order process.",
    faqs: [
      {
        question: "Can customers buy products directly from my website?",
        answer:
          "Yes. An Ecommerce Website Development Service can include product pages, a cart, checkout and payment integration. The required features are agreed before we provide a quote.",
      },
    ],
  },
  "responsive-websitedesign": {
    title: "Responsive Website Design Service",
    pageTitle: "Website design that works across screen sizes",
    description:
      "Responsive website design adapts your pages to phones, tablets and desktop screens.",
    detail:
      "We focus on readable content, easy-to-use navigation and buttons that work well across common screen sizes.",
    faqs: [],
  },
} as const;

type WebsitePageSlug = keyof typeof websitePages;

function isWebsitePageSlug(slug: string): slug is WebsitePageSlug {
  return Object.prototype.hasOwnProperty.call(websitePages, slug);
}

export function generateStaticParams() {
  return (Object.keys(websitePages) as WebsitePageSlug[]).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isWebsitePageSlug(slug)) return {};

  const page = websitePages[slug];
  return {
    title: `${page.title} | Keystone Consultancy`,
    description: page.description,
  };
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M4.167 10h11.666m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function WebsiteServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isWebsitePageSlug(slug)) notFound();

  const page = websitePages[slug];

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
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="header-cta" href="/contact">Discuss a project <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="about-hero service-detail-hero">
          <div className="content-width about-hero-inner service-detail-hero-inner">
            <p className="about-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span>{page.title}</span></p>
            <h1>{page.pageTitle}</h1>
            <p className="about-hero-description">{page.description}</p>
            <Link className="button button-primary" href="/contact">Discuss your project <ArrowIcon /></Link>
          </div>
        </section>

        <section className="service-solutions section-band">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">WEBSITE DEVELOPMENT</p>
              <h2>Website solutions shaped around your needs</h2>
            </div>
            <article>
              <h3>{page.title}</h3>
              <p>{page.detail}</p>
              <Link href="/services/website-development">Explore all website development services <ArrowIcon /></Link>
            </article>
          </div>
        </section>

        {page.faqs.length > 0 && (
          <section className="faq-section section-band">
            <div className="content-width faq-content">
              <div className="section-heading">
                <p className="section-kicker">FREQUENTLY ASKED QUESTIONS</p>
                <h2>Questions about this service</h2>
              </div>
              <div className="faq-list">
                {page.faqs.map((faq) => (
                  <details key={faq.question}>
                    <summary><span className="faq-question">{faq.question}</span><span className="faq-toggle" aria-hidden="true">+</span></summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="roadmap-section">
          <div className="content-width technology-cta-inner">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">START A CONVERSATION</p>
              <h2>Let&apos;s plan your website.</h2>
              <p className="roadmap-intro">Tell us what you need, and we&apos;ll discuss a practical scope and next steps.</p>
            </div>
            <Link className="button button-white" href="/contact">Contact our team <ArrowIcon /></Link>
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
            <Link href="/pricing">Website pricing</Link>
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
