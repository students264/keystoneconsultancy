"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const technology = {
  Frontend: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"],
  Backend: ["Node.js", "Python", "FastAPI", "PHP", "Laravel"],
  Mobile: ["Flutter", "React Native", "Android", "iOS"],
  Database: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
} as const;

type TechnologyCategory = keyof typeof technology;

const technologyMarks: Record<string, string> = {
  HTML: "5",
  CSS: "3",
  JavaScript: "JS",
  "React.js": "R",
  "Next.js": "N",
  "Node.js": "N",
  Python: "Py",
  FastAPI: "API",
  PHP: "PHP",
  Laravel: "L",
  Flutter: "F",
  "React Native": "RN",
  Android: "A",
  iOS: "iOS",
  MySQL: "SQL",
  PostgreSQL: "Pg",
  MongoDB: "M",
  Firebase: "F",
};

const principles = [
  {
    mark: "01",
    title: "Fit for your goals",
    description:
      "We choose tools around your users, requirements, budget, and roadmap—not trends for their own sake.",
  },
  {
    mark: "02",
    title: "Built to grow",
    description:
      "We create a clear technical foundation that can adapt as your product, team, and customer needs evolve.",
  },
  {
    mark: "03",
    title: "Reliable by design",
    description:
      "We prioritize maintainable code, sensible integrations, and quality checks throughout delivery.",
  },
];

const technologyFaqs = [
  {
    question: "What technologies do you work with?",
    answer:
      "Our stack includes frontend technologies such as React and Next.js, backend options such as Node.js, Python, and PHP, mobile frameworks such as Flutter and React Native, and databases including MySQL, PostgreSQL, MongoDB, and Firebase.",
  },
  {
    question: "How do you choose the right technology for a project?",
    answer:
      "We start with your project goals, users, requirements, budget, and plans for growth. Then we recommend a practical combination of tools that fits the work and can be maintained over time.",
  },
  {
    question: "Can you work with an existing website or technology stack?",
    answer:
      "Yes. We can review your existing setup, understand its constraints, and discuss improvements or integrations. A complete rebuild is not assumed to be necessary.",
  },
  {
    question: "Can you build both web and mobile applications?",
    answer:
      "Yes. We work on websites and web applications as well as mobile apps, selecting the implementation approach based on the product requirements and target platforms.",
  },
  {
    question: "Can you support the product after it launches?",
    answer:
      "We can discuss ongoing maintenance and technical support as part of your project scope, including updates and improvements as your product evolves.",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path
        d="M4.167 10h11.666m0 0-5-5m5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CategoryIcon({ category }: { category: TechnologyCategory }) {
  if (category === "Frontend") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="m3 12 9 5 9-5M3 16l9 5 9-5" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (category === "Backend") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" stroke="currentColor" strokeWidth="1.8" />
        <path d="m19.4 15 .1.1 1.2.9-1.6 2.8-1.4-.6a8 8 0 0 1-1.6.9l-.2 1.5h-3.2l-.2-1.5a8 8 0 0 1-1.6-.9l-1.4.6-1.6-2.8 1.2-.9a7 7 0 0 1 0-1.9l-1.2-.9 1.6-2.8 1.4.6a8 8 0 0 1 1.6-.9l.2-1.5h3.2l.2 1.5a8 8 0 0 1 1.6.9l1.4-.6 1.6 2.8-1.2.9a7 7 0 0 1-.1 2.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (category === "Mobile") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <rect x="6.5" y="2.5" width="11" height="19" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 5h4m-2 13.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="5" rx="8" ry="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function TechnologyPage() {
  const [activeTechnology, setActiveTechnology] =
    useState<TechnologyCategory>("Frontend");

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
          <Link className="brand" href="/" aria-label="Keystone Consultancy home">
            <Image
              src="/keystone-logo.jpeg"
              alt="Keystone Consultancy logo"
              width={1024}
              height={768}
              className="brand-logo"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) =>
              item.label === "Services" ? (
                <div className="nav-dropdown" key={item.label}>
                  <Link href={item.href} className="nav-dropdown-trigger">
                    {item.label}
                    <svg aria-hidden="true" viewBox="0 0 12 12" fill="none">
                      <path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  <div className="nav-dropdown-menu">
                    <Link href="/services/website-development">Website Development &amp; Maintenance</Link>
                    <Link href="/services/app-development">App Development</Link>
                    <Link href="/services/custom-software">Custom Software Development</Link>
                    <Link href="/services/digital-marketing">Digital Marketing</Link>
                  </div>
                </div>
              ) : (
                <Link
                  href={item.href}
                  key={item.label}
                  className={item.label === "Technology" ? "nav-active" : ""}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>
          <Link className="header-cta" href="/contact">
            Start a project <ArrowIcon />
          </Link>
        </div>
      </header>

      <main>
        <section className="about-hero technology-page-hero">
          <div className="content-width about-hero-inner technology-hero-inner">
            <h1>Modern foundations. Reliable delivery.</h1>
            <p className="about-hero-description">
              We select practical, proven technologies to create websites,
              applications, and software that are ready for what comes next.
            </p>
            <Link className="button button-primary" href="#technology-stack">
              Explore our stack <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className="technology-section technology-page-stack section-band" id="technology-stack">
          <div className="content-width">
            <div className="section-heading technology-page-stack-heading">
              <p className="section-kicker technology-stack-kicker">
                <span className="technology-stack-kicker-icon" aria-hidden="true">
                  &lt;/&gt;
                </span>
                OUR TECHNOLOGY STACK
              </p>
              <h2>
                Tools behind dependable
                {" "}
                <span className="technology-heading-accent">digital products.</span>
              </h2>
              <p className="technology-intro">
                Our stack covers the core layers of modern digital products.
                The right combination depends on your project requirements,
                users, and plans for growth.
              </p>
            </div>
            <div
              className="technology-tabs"
              role="tablist"
              aria-label="Technology categories"
            >
              {(Object.keys(technology) as TechnologyCategory[]).map(
                (category) => (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTechnology === category}
                    aria-controls="technology-panel"
                    id={`technology-tab-${category.toLowerCase()}`}
                    key={category}
                    onClick={() => setActiveTechnology(category)}
                  >
                    <CategoryIcon category={category} />
                    {category}
                  </button>
                ),
              )}
            </div>
            <div
              className="technology-panel"
              id="technology-panel"
              role="tabpanel"
              aria-labelledby={`technology-tab-${activeTechnology.toLowerCase()}`}
              aria-live="polite"
            >
              {technology[activeTechnology].map((item) => (
                <div className="technology-card" key={item}>
                  <span
                    className="technology-card-icon"
                    data-technology={item}
                    aria-hidden="true"
                  >
                    {technologyMarks[item]}
                  </span>
                  <span className="technology-card-name">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-band technology-principles-section">
          <div className="content-width">
            <div className="section-heading technology-principles-heading">
              <p className="section-kicker">HOW WE MAKE THE CHOICE</p>
              <h2>Technology should serve the work.</h2>
              <p className="why-intro">
                Every project is different. We balance business needs and
                technical requirements to recommend a stack that is useful
                today and manageable over time.
              </p>
            </div>
            <div className="why-grid">
              {principles.map((principle) => (
                <article className="why-card technology-principle-card" key={principle.mark}>
                  <span className="technology-principle-mark">{principle.mark}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="content-width technology-cta-inner">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">BUILD WITH CONFIDENCE</p>
              <h2>Have a technology decision to make?</h2>
              <p className="roadmap-intro">
                Tell us what you are building. We can help you map the
                requirements to a practical technology plan.
              </p>
            </div>
            <Link className="button button-white technology-cta-link" href="/contact">
              Talk to our team <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className="faq-section section-band" id="technology-faq">
          <div className="content-width faq-content">
            <div className="section-heading">
              <p className="section-kicker">TECHNOLOGY FAQ</p>
              <h2>Questions about our technology stack?</h2>
              <p className="faq-intro">
                Learn more about how we select technologies and support the
                digital products we build.
              </p>
            </div>
            <div className="faq-list">
              {technologyFaqs.map((faq, index) => (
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
            <Link
              className="footer-brand"
              href="/"
              aria-label="Keystone Consultancy home"
            >
              <Image
                src="/keystone-logo.jpeg"
                alt=""
                width={1024}
                height={768}
                className="footer-logo"
              />
            </Link>
            <p>
              IT &amp; digital solutions from Dum Dum, Kolkata. Thoughtful
              technology, built for growth.
            </p>
            <span className="footer-motto">A foundation for growth.</span>
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <Link href="/about">About Keystone</Link>
            <Link href="/#faq">Frequently asked questions</Link>
            <Link href="/contact">Contact &amp; consultation</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <div className="footer-column">
            <h2>Short Services</h2>
            <Link href="/services/website-development">Website Development &amp; Maintenance</Link>
            <Link href="/services/app-development">App Development</Link>
            <Link href="/services/custom-software">Custom Software Development</Link>
            <Link href="/services/digital-marketing">Digital Marketing</Link>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Keystone Consultancy</span>
            <span>Dum Dum, Kolkata, West Bengal, India</span>
          </div>
        </div>
      </footer>
    </>
  );
}
