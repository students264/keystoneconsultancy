"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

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

function ExpectationIcon({ type }: { type: string }) {
  const iconProps = {
    "aria-hidden": true,
    viewBox: "0 0 24 24",
    fill: "none",
  };

  if (type === "scope") {
    return (
      <svg {...iconProps}>
        <circle cx="10.5" cy="10.5" r="5.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="m14.5 14.5 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M8 10.5h5M10.5 8v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "language") {
    return (
      <svg {...iconProps}>
        <path d="M4 5.5h16v10H9l-4.5 3v-3H4v-10Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M8 9h8M8 12h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === "feedback") {
    return (
      <svg {...iconProps}>
        <path d="m5 18 1-4 9.5-9.5 3 3L9 17l-4 1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m13.5 6.5 3 3M5.8 14.2l3 3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (type === "mobile") {
    return (
      <svg {...iconProps}>
        <rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="M11 18h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg {...iconProps}>
      <path d="M8 11.5c1.2-3.8 3.2-5.5 4-5.5 1 0 3 1.7 4 5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M8 11.5 5.5 14l3 3.5 3.5-3 3.5 3 3-3.5-2.5-2.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.5 17.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Technology", href: "/technology" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const values = [
    {
      title: "Clear scope",
      description: "You know what is included before work starts.",
      icon: "scope",
      tone: "blue",
    },
    {
      title: "Plain language",
      description: "We explain choices without unnecessary jargon.",
      icon: "language",
      tone: "green",
    },
    {
      title: "Your feedback",
      description: "You review the design before development.",
      icon: "feedback",
      tone: "purple",
    },
    {
      title: "Mobile-first thinking",
      description: "Pages are planned for phone users too.",
      icon: "mobile",
      tone: "orange",
    },
    {
      title: "Honest advice",
      description: "We do not promise Google rankings.",
      icon: "honesty",
      tone: "cyan",
    },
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
            {navItems.map((item) => (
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
                <Link href={item.href} key={item.label} className={item.label === "About" ? "nav-active" : ""}>
                  {item.label}
                </Link>
              )
            ))}
          </nav>
          <Link className="header-cta" href="/contact">
            Start a project <ArrowIcon />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            <span />
            <span />
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="about-hero" id="company-intro">
          <div className="content-width about-hero-inner about-company-hero-inner">
            <h1 className="about-page-title">About Keystone Consultancy</h1>
            <p className="about-hero-description">
              Keystone Consultancy designs and develops websites for businesses
              in Kolkata that want to explain their work clearly and make it easy
              for customers to get in touch.
            </p>
          </div>
        </section>

        <section className="mission-section">
          <div className="content-width mission-grid">
            <article className="mission-card mission-card-do">
              <p className="section-kicker">What we do</p>
              <h2>Websites built around clear business needs.</h2>
              <p className="mission-card-description">
                We build business, custom and ecommerce websites. We also handle
                responsive design, redesign and maintenance.
              </p>
            </article>
            <article className="mission-card mission-card-think">
              <p className="section-kicker">How we think</p>
              <h2>We start with the right questions.</h2>
              <p className="mission-card-description">
                A good website starts with questions, not colours. Who is it
                for? What do they need to know? What should they do next? We
                settle these before design begins.
              </p>
            </article>
          </div>
        </section>

        <section className="values-section">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">Our process</p>
              <h2>What you can expect</h2>
              <p className="expectations-intro">
                We follow a simple, transparent process so you can make
                informed decisions from the first conversation to launch.
              </p>
            </div>
            <div className="values-grid">
              {values.map((value) => (
                <article className={`value-card value-card-${value.tone}`} key={value.title}>
                  <div className="value-card-top">
                    <span className="value-icon">
                      <ExpectationIcon type={value.icon} />
                    </span>
                    <ArrowIcon />
                  </div>
                  <div className="value-card-copy">
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="audience-section">
          <div className="content-width">
            <div className="section-heading audience-heading">
              <p className="section-kicker">Who we work for</p>
              <h2>Built for your stage of growth.</h2>
              <p>
                Our services are designed for startups, small and local
                businesses, professionals and growing enterprises.
              </p>
              <Link className="audience-main-link" href="/contact">
                Let&apos;s grow together <ArrowIcon />
              </Link>
            </div>
            <div className="audience-grid">
              <article className="audience-card">
                <div className="audience-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 9h16l-1.5-4h-13L4 9Zm2 0v9m12-9v9M3 18h18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 18v-5h6v5" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="audience-card-copy">
                  <p className="audience-label">B2B · For businesses</p>
                  <h3>Technology that helps your business scale.</h3>
                  <p>
                    From custom software and web platforms to AI automation and
                    SEO, we help organizations build reliable digital foundations
                    for growth.
                  </p>
                  <Link className="audience-card-link" href="/services">
                    Explore business solutions <ArrowIcon />
                  </Link>
                </div>
              </article>
              <article className="audience-card">
                <div className="audience-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.7" />
                    <circle cx="17" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M3.5 19c.5-3.3 2.4-5 5.5-5s5 1.7 5.5 5M14.5 14.5c.7-.6 1.5-.9 2.5-.9 2.2 0 3.5 1.3 3.5 3.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="audience-card-copy">
                  <p className="audience-label">B2C · For individuals</p>
                  <h3>Bring your idea to life online.</h3>
                  <p>
                    Launch a polished website, portfolio, or online store designed
                    to present your work, reach customers, and support your next
                    step.
                  </p>
                  <Link className="audience-card-link" href="/contact">
                    Start your project <ArrowIcon />
                  </Link>
                </div>
              </article>
            </div>
            <div className="audience-benefits" aria-label="Why choose Keystone Consultancy">
              <p className="audience-benefits-title">Why choose <span>Keystone Consultancy?</span></p>
              <div>
                <span>Clear process</span>
                <span>Reliable delivery</span>
                <span>Practical support</span>
              </div>
            </div>
          </div>
        </section>

        <section className="about-cta">
          <div className="content-width about-cta-inner">
            <div>
              <p className="section-kicker">Start a conversation</p>
              <h2>Have a website in mind?</h2>
              <p>
                Connect with our Kolkata-based team to discuss your business goals,
                software development needs, and digital transformation projects.
              </p>
            </div>
            <Link className="button button-light" href="/contact">
              Get a Free Consultation <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="content-width footer-grid">
          <div className="footer-column footer-brand-column">
            <h2>About</h2>
            <Link className="footer-brand" href="/" aria-label="Keystone Consultancy home">
              <Image
                src="/keystone-logo.jpeg"
                alt=""
                width={1024}
                height={768}
                className="footer-logo"
              />
            </Link>
            <p>IT &amp; digital solutions from Dum Dum, Kolkata. Thoughtful technology, built for growth.</p>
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
