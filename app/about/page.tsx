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
      title: "Technical excellence",
      description:
        "We build clean, scalable, secure, and maintainable software using modern technologies and best practices.",
    },
    {
      title: "Transparency",
      description:
        "We believe in honest communication, clear processes, and delivering solutions without hidden limitations.",
    },
    {
      title: "User-focused design",
      description:
        "We prioritize accessibility, responsive design, and seamless user experiences across all devices.",
    },
    {
      title: "Sustainable innovation",
      description:
        "We focus on SEO, performance optimization, AI-powered solutions, and long-term digital growth.",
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
            <h1>A foundation for growth.</h1>
            <p className="about-hero-description">
              We combine software development, AI, and SEO strategies to build
              secure, scalable digital solutions that drive business growth.
            </p>
          </div>
        </section>

        <section className="mission-section">
          <div className="content-width mission-grid">
            <article>
              <p className="section-kicker">Our mission</p>
              <h2>Building smart digital solutions that drive growth.</h2>
              <p className="mission-card-description">
                To help businesses grow through scalable web development, custom
                software, AI-powered automation, and effective digital strategies.
              </p>
            </article>
            <article>
              <p className="section-kicker">Our vision</p>
              <h2>Delivering global technology from Kolkata.</h2>
              <p className="mission-card-description">
                To become a trusted technology partner, providing innovative
                software solutions, modern UI/UX design, and intelligent digital
                transformation for businesses worldwide.
              </p>
            </article>
          </div>
        </section>

        <section className="values-section">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">Our core values</p>
              <h2>Why choose our professional web designers in Kolkata?</h2>
              <p>
                We focus on SEO-friendly website development, clear page
                structure, helpful content and a good experience across devices.
              </p>
            </div>
            <div className="values-grid">
              {values.map((value) => (
                <article className="value-card" key={value.title}>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="leadership-section">
          <div className="content-width leadership-grid">
            <article className="founder-card">
              <p className="section-kicker">Our commitment</p>
              <h2>Building technology that delivers real value.</h2>
              <p>
                We combine strategy, design, software development, and AI to
                create reliable, scalable digital solutions that solve business
                challenges and drive long-term growth.
              </p>
            </article>

            <article className="approach-card">
              <p className="section-kicker">Our approach &amp; capabilities</p>
              <h2>From strategy to scalable digital solutions.</h2>
              <p className="approach-lead">
                We combine design, software development, AI, and SEO to deliver
                integrated, high-performance digital solutions that drive
                business growth.
              </p>
              <div className="capability-grid">
                <div>
                  <h3>Core services</h3>
                  <p>Web and mobile development, digital marketing, UI/UX design, e-commerce, recruitment, and business solutions.</p>
                </div>
                <div>
                  <h3>Modern technology</h3>
                  <p>We use TypeScript, Next.js, Python, and modern frameworks to build secure, scalable, and maintainable digital solutions.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="about-cta">
          <div className="content-width about-cta-inner">
            <div>
              <p className="section-kicker">Start a conversation</p>
              <h2>Let&apos;s build something impactful together.</h2>
              <p>
                Connect with our Kolkata-based team to discuss your business goals,
                software development needs, and digital transformation projects.
              </p>
            </div>
            <Link className="button button-light" href="/contact">
              Start your project <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className="audience-section">
          <div className="content-width">
            <div className="section-heading audience-heading">
              <p className="section-kicker">Who we work with</p>
              <h2>Digital solutions for businesses and individuals.</h2>
            </div>
            <div className="audience-grid">
              <article className="audience-card">
                <p className="audience-label">B2B · For businesses</p>
                <h3>Technology that helps your business scale.</h3>
                <p>
                  From custom software and web platforms to AI automation and
                  SEO, we help organizations build reliable digital foundations
                  for growth.
                </p>
              </article>
              <article className="audience-card">
                <p className="audience-label">B2C · For individuals</p>
                <h3>Bring your idea to life online.</h3>
                <p>
                  Launch a polished website, portfolio, or online store designed
                  to present your work, reach customers, and support your next
                  step.
                </p>
              </article>
            </div>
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
