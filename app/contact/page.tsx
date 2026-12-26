"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const consultationFaqs = [
  {
    question: "Is the initial project consultation free?",
    answer:
      "Yes. Our initial discovery call is complimentary and focused on understanding your goals, technical constraints, and the most practical path forward.",
  },
  {
    question: "Can we combine multiple services such as Web Development and SEO/AEO/GEO?",
    answer:
      "Yes. We can combine website development with SEO, AEO, GEO, digital marketing, and related services to create an integrated strategy for your business.",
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

export default function ContactPage() {
  const [menuOpen, setMenuOpen] = useState(false);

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
                <Link
                  href={item.href}
                  key={item.label}
                  className={item.label === "Contact" ? "nav-active" : ""}
                >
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
        <section className="about-hero">
          <div className="content-width about-hero-inner contact-hero-inner">
            <h1 className="contact-hero-title">Let&apos;s build your next digital solution.</h1>
            <p className="about-hero-description">
              Have a project in mind? Contact our Kolkata-based team for expert web
              development, custom software, AI solutions, and digital transformation
              services. Let&apos;s turn your ideas into scalable business solutions.
            </p>
          </div>
        </section>

        <section className="contact-section section-band" id="contact">
          <div className="content-width contact-layout">
            <div className="contact-intro">
              <span className="section-kicker">LET&apos;S WORK TOGETHER</span>
              <h3>Start Your Digital Project With Us.</h3>
              <p className="contact-copy">
                Have an idea or business goal in mind? Tell us what you&apos;re
                looking to build. We&apos;ll understand your requirements, discuss
                the possibilities, and help you find the right solution within
                your budget.
              </p>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">@</span>
                  <div>
                    <span className="contact-detail-label">Email</span>
                    <a href="mailto:hello@keystoneconsultancy.com">
                      hello@keystoneconsultancy.com
                    </a>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">☎</span>
                  <div>
                    <span className="contact-detail-label">Phone</span>
                    <a href="tel:9875651645">9875651645</a>
                  </div>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-icon" aria-hidden="true">⌖</span>
                  <div>
                    <span className="contact-detail-label">Location</span>
                    <span className="contact-detail-value">Dum Dum, Kolkata</span>
                  </div>
                </div>
              </div>
            </div>

            <form className="enquiry-form" id="project-enquiry-form">
              <div className="enquiry-form-heading">
                <div className="enquiry-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M3 12.2 21 3l-7.1 18-3.2-7.1L3 12.2Z" fill="currentColor"/>
                    <path d="m10.7 13.9 4.1-4.1" stroke="#fff" strokeWidth="1.4" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <h3>Start a <span>Project</span> Enquiry</h3>
                  <p>Tell us about your idea, challenge, or business goal. Our team will help you explore the right digital solution.</p>
                </div>
              </div>
              <div className="form-grid">
                <label className="form-field">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="7" r="3.5" fill="currentColor"/>
                    <path d="M5 20c.7-4.2 3-6 7-6s6.3 1.8 7 6" fill="currentColor"/>
                  </svg>
                  <input name="name" type="text" autoComplete="name" placeholder="Your Name *" required />
                </label>
                <label className="form-field">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="5" width="18" height="14" rx="2" fill="currentColor"/>
                    <path d="m5 7 7 6 7-6" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <input name="email" type="email" autoComplete="email" placeholder="Your Email *" required />
                </label>
                <label className="form-field">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <path d="M7.2 3.5 10 7l-2 2.5c1.4 3 3.5 5.1 6.5 6.5l2.5-2 3.5 2.8-.8 3.1c-.3 1.1-1.3 1.8-2.4 1.6C10 20.2 3.8 14 2.5 6.7c-.2-1.1.5-2.1 1.6-2.4l3.1-.8Z" fill="currentColor"/>
                  </svg>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Phone Number" />
                </label>
                <label className="form-field">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="7" width="18" height="13" rx="2" fill="currentColor"/>
                    <path d="M9 7V5h6v2M3 12h18" stroke="#fff" strokeWidth="1.5"/>
                  </svg>
                  <select name="projectType" defaultValue="">
                    <option value="" disabled>Project Type</option>
                    <option>Website Development</option>
                    <option>App Development</option>
                    <option>Custom Software</option>
                    <option>Digital Marketing</option>
                    <option>AI Solution</option>
                  </select>
                </label>
                <label className="form-field form-field-message">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="16" rx="3" fill="currentColor"/>
                    <path d="M7 9h10M7 13h7M7 17h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <textarea name="message" rows={3} placeholder="Your Message *" required />
                </label>
              </div>
              <button type="button" className="button enquiry-submit">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M3 11.2 21 3l-6.7 18-3.2-7.1L3 11.2Z" fill="currentColor"/>
                  <path d="m11.1 13.9 4.2-4.2" stroke="#0e55bc" strokeWidth="1.3" strokeLinecap="round"/>
                </svg>
                Send Enquiry
                <span aria-hidden="true">→</span>
              </button>
              <p className="form-privacy">
                <span aria-hidden="true">✓</span>
                Your information is safe with us.
              </p>
            </form>
          </div>
        </section>

        <section className="faq-section section-band" id="faq">
          <div className="content-width faq-content">
            <div className="section-heading">
              <p className="section-kicker">CONSULTATION FAQ</p>
              <h2>Before You Reach Out</h2>
            </div>
            <div className="faq-list">
              {consultationFaqs.map((faq, index) => (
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