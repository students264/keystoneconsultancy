"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    slug: "website-development",
    mark: "WEB",
    title: "Website Development & Maintenance",
    bullets: [
      "Business & corporate websites",
      "E-commerce stores",
      "Custom CRM & ERP systems",
      "Admin panels & dashboards",
      "Booking & management platforms",
      "API integrations",
      "Security, updates & optimization",
    ],
  },
  {
    slug: "app-development",
    mark: "APP",
    title: "App Development",
    bullets: [
      "Android & iOS apps",
      "Cross-platform mobile apps",
      "Business & enterprise apps",
      "E-commerce & shopping apps",
      "API & third-party integrations",
      "Maintenance, updates & support",
    ],
  },
  {
    slug: "custom-software",
    mark: "SYS",
    title: "Custom Software Development",
    bullets: [
      "Tailor-made business software",
      "CRM, ERP & enterprise applications",
      "Workflow & process automation",
      "System & third-party integrations",
      "Custom dashboards & management tools",
      "Scalable maintenance & support",
    ],
  },
  {
    slug: "digital-marketing",
    mark: "GROW",
    title: "Digital Marketing",
    bullets: [
      "Search engine optimization (SEO)",
      "Search engine marketing (SEM)",
      "Social media marketing (SMM)",
      "Meta Ads: Facebook & Instagram",
      "Content marketing",
      "Website traffic & lead generation",
    ],
  },
];
const technology = {
  Frontend: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"],
  Backend: ["Node.js", "Python", "FastAPI", "PHP", "Laravel"],
  Mobile: ["Flutter", "React Native", "Android", "iOS"],
  Database: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
  // Cloud: ["AWS", "Google Cloud", "Azure", "Docker"],
  // AI: ["OpenAI API", "Python AI ecosystem", "Workflow automation"],
  // Analytics: ["Google Analytics 4", "Google Tag Manager", "Looker Studio"],
};

type TechnologyCategory = keyof typeof technology;

const roadmap = [
  {
    title: "Understanding needs",
    heading: "A clear understanding of your goals",
    description:
      "We discuss your ideas, business goals and requirements to define what the project needs to achieve.",
  },
  {
    title: "Planning & strategy",
    heading: "A practical plan for delivery",
    description:
      "We define the scope, choose suitable technologies and set clear project milestones.",
  },
  {
    title: "Design & experience",
    heading: "An intuitive experience for your audience",
    description:
      "We design a modern, accessible and easy-to-use experience for your website or application.",
  },
  {
    title: "Development",
    heading: "Built with care and technical clarity",
    description:
      "We turn approved designs into a working website, application or software solution.",
  },
  {
    title: "Testing & improvements",
    heading: "Quality checks before launch",
    description:
      "We test across devices, resolve issues and refine the experience for a smooth launch.",
  },
  {
    title: "Launch & support",
    heading: "Ongoing support after launch",
    description:
      "We launch your project and provide ongoing maintenance, updates and technical support.",
  },
];

const faqs = [
  {
    question: "What digital services does Keystone Consultancy offer in Kolkata?",
    answer:
      "Keystone Consultancy provides website development, mobile app development, custom software development, and digital marketing services in Kolkata. We help businesses build their online presence and grow through reliable digital solutions.",
  },
  {
    question: "How much does website development cost in Kolkata?",
    answer:
      "Every business has different needs, and so does every website. We offer flexible, budget-friendly pricing based on the features and functionality you need. Whether you're starting small or building something advanced, we'll help you find the right solution within your budget, without compromising on quality. Contact us for a free consultation and a personalized quote.",
  },
  {
    question: "Do you develop custom websites, e-commerce stores, and business applications?",
    answer:
      "Yes! We develop business websites, e-commerce stores, CRM systems, ERP solutions, admin panels, booking systems, and custom web applications based on your business needs.",
  },
  {
    question: "Do you provide SEO and digital marketing services?",
    answer:
      "Yes. We offer Search Engine Optimization (SEO), Search Engine Marketing (SEM), Social Media Marketing (SMM), Meta Ads, content marketing, and website traffic and lead generation services.",
  },
  {
    question: "Do you provide website maintenance and technical support after launch?",
    answer:
      "Yes. We provide ongoing website maintenance, security updates, bug fixing, performance optimization, backups, and technical support to keep your website running smoothly.",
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

function KeystoneGraphic() {
  return (
    <svg
      className="keystone-graphic"
      viewBox="0 0 440 380"
      role="img"
      aria-label="Keystone architecture motif with connected digital network nodes"
    >
      <defs>
        <linearGradient id="stone-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2677f5" />
          <stop offset="1" stopColor="#164a9b" />
        </linearGradient>
        <radialGradient id="stone-glow">
          <stop stopColor="#2677f5" stopOpacity=".32" />
          <stop offset="1" stopColor="#2677f5" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="190" r="165" fill="url(#stone-glow)" />
      <path
        d="M56 265a164 164 0 0 1 328 0"
        fill="none"
        stroke="#2677f5"
        strokeDasharray="5 9"
        strokeOpacity=".7"
      />
      <path
        d="M89 265a131 131 0 0 1 262 0"
        fill="none"
        stroke="#aec6ff"
        strokeOpacity=".45"
      />
      <path d="M187 89h66l-13 72h-40z" fill="url(#stone-gradient)" stroke="#aec6ff" />
      <g stroke="#2677f5" strokeOpacity=".8">
        <path d="m220 124-112 83m112-83 112 83m-112-83-72 160m72-160 72 160" />
      </g>
      <g fill="#2677f5">
        <circle cx="108" cy="207" r="7" />
        <circle cx="332" cy="207" r="7" />
      </g>
      <g fill="#aec6ff">
        <circle cx="148" cy="284" r="6" />
        <circle cx="292" cy="284" r="6" />
      </g>
      <circle cx="220" cy="124" r="9" fill="#fff" />
      <text x="220" y="338" textAnchor="middle" fill="#aec6ff" className="graphic-caption">
        KEYSTONE // DIGITAL FOUNDATION
      </text>
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTechnology, setActiveTechnology] =
    useState<TechnologyCategory>("Frontend");
  const [activePhase, setActivePhase] = useState(0);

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
              alt="Keystone Consultancy — A foundation for growth"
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
                <Link href={item.href} key={item.label}>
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

      <main id="homepage-content">
        <section className="hero-section" id="hero">
          <div className="content-width hero-layout">
            <div className="hero-copy">
              <h1>
                Building Digital Experiences That Drive Business Growth.
              </h1>
              <p className="hero-description">
                Keystone Consultancy combines technology, creativity and
                strategic thinking to help businesses build powerful digital
                experiences, automate operations and accelerate sustainable
                growth.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">
                  Start your project <ArrowIcon />
                </a>
                <a className="button button-dark" href="#services">
                  Explore our services
                </a>
              </div>
            </div>
            <div className="hero-art">
              <KeystoneGraphic />
              <span className="art-label">A considered digital foundation</span>
            </div>
          </div>
        </section>

        <section className="intro-section content-width" id="introduction">
          <div className="intro-heading">
            <p className="section-kicker">ABOUT US</p>
            <h2>Rooted in Kolkata. Building Digital Futures.</h2>
          </div>
          <div className="intro-content">
            <p>
              At Keystone Consultancy, we turn business ideas into practical
              digital solutions. From designing modern websites and mobile
              applications to developing custom business software and creating
              effective digital marketing strategies, we help businesses
              establish their digital presence, connect with more customers,
              and grow with confidence. Proudly based in Kolkata, serving
              businesses everywhere.
            </p>
            <div className="fact-grid">
              <div className="fact-card">
                <span>OUR APPROACH</span>
                <strong>Strategy shaped around your goals</strong>
              </div>
              <div className="fact-card">
                <span>BASED IN</span>
                <strong>Kolkata, India</strong>
              </div>
              <div className="fact-card">
                <span>PHILOSOPHY</span>
                <strong>A foundation for growth</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="content-width">
            <div className="section-heading">
              <div>
                <h2>Complete Digital Solutions. One Trusted Partner.</h2>
                <p className="services-overview-copy">
                  From website and app development to software solutions and
                  digital marketing, we deliver everything your business needs
                  to establish, grow, and succeed online.
                </p>
              </div>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article className="service-card" key={service.title}>
                  <div className="service-card-top">
                    <span className="service-card-mark" aria-hidden="true">
                      {service.mark}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <ul>
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <Link href={`/services/${service.slug}`}>
                    Explore service <ArrowIcon />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section section-band" id="why-keystone">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">WHY CHOOSE US</p>
              <h2>Built on Trust. Driven by Innovation. Focused on Your Growth.</h2>
              <p className="why-intro">
                We combine technical expertise, creative thinking, and a
                commitment to quality to deliver reliable digital solutions
                that help businesses grow and succeed.
              </p>
            </div>
            <div className="why-grid">
              <article className="why-card">
                <h3>SEO &amp; AI-Search Friendly</h3>
                <p>
                  We build websites with clean code, proper structure, and clear
                  content to help search engines and AI tools understand your
                  website and make it easier for people to find you online.
                </p>
              </article>
              <article className="why-card">
                <h3>Fast &amp; User-Friendly Websites</h3>
                <p>
                  We create fast, mobile-friendly websites that are easy to use,
                  accessible to everyone, and provide a smooth experience
                  across all devices.
                </p>
              </article>
              <article className="why-card">
                <h3>Transparent &amp; Reliable Service</h3>
                <p>
                  We keep you informed at every step, work closely with you,
                  and deliver practical solutions with clear communication,
                  honest commitments, and no hidden surprises.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="technology-section section-band" id="tech-stack">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">OUR TECHNOLOGY STACK</p>
              <h2>Modern Technologies Powering Digital Solutions.</h2>
              <p className="technology-intro">
                We use reliable, modern technologies and development tools to
                build secure, fast, scalable websites, mobile applications,
                and custom software solutions.
              </p>
            </div>
            <div className="technology-tabs" role="tablist" aria-label="Technology categories">
              {(Object.keys(technology) as TechnologyCategory[]).map((category) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTechnology === category}
                  aria-controls="technology-panel"
                  key={category}
                  onClick={() => setActiveTechnology(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div
              className="technology-panel"
              id="technology-panel"
              role="tabpanel"
              aria-live="polite"
            >
              {technology[activeTechnology].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="roadmap-section" id="roadmap">
          <div className="content-width">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">OUR DEVELOPMENT PROCESS</p>
              <h2>Our Website, App &amp; Software Development Process.</h2>
              <p className="roadmap-intro">
                From initial planning and creative design to development,
                testing, and launch, we follow a clear step-by-step process to
                turn your ideas into reliable digital solutions.
              </p>
            </div>
            <div className="roadmap-tabs" role="group" aria-label="Development phases">
              {roadmap.map((phase, index) => (
                <button
                  type="button"
                  aria-pressed={activePhase === index}
                  key={phase.title}
                  onClick={() => setActivePhase(index)}
                >
                  {phase.title}
                </button>
              ))}
            </div>
            <article className="roadmap-detail" aria-live="polite">
              <div>
                <h3>{roadmap[activePhase].heading}</h3>
                <p>{roadmap[activePhase].description}</p>
              </div>
            </article>
          </div>
        </section>

        <section className="client-section">
          <div className="content-width">
            <div className="section-heading">
              <p className="section-kicker">OUR CLIENTS</p>
              <h2>A digital partner for every stage of growth.</h2>
              <p className="client-intro">
                We work with teams to turn business goals into useful digital
                experiences, systems and growth strategies.
              </p>
            </div>
            <div className="client-grid">
              <article className="client-card">
                <h3>Startups &amp; new ventures</h3>
                <p>Build a clear digital presence and bring a new idea to market.</p>
              </article>
              <article className="client-card">
                <h3>Growing businesses</h3>
                <p>Reach new audiences and improve day-to-day operations.</p>
              </article>
              <article className="client-card">
                <h3>Established organizations</h3>
                <p>Modernize platforms and workflows with scalable technology.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="consultation-section">
          <div className="content-width consultation-inner">
            <div>
              <p className="section-kicker">FREE CONSULTATION</p>
              <h2>Let&apos;s Bring Your Digital Ideas to Life.</h2>
              <p className="consultation-copy">
                Looking to build a website, mobile app, or custom software? Tell
                us about your business goals, and let&apos;s discuss the right
                digital solution to help you grow.
              </p>
              <span className="consultation-note">
                No obligation. Just a conversation about your ideas.
              </span>
            </div>
            <a className="button button-white" href="#contact">
              Get Your Free Consultation <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="faq-section">
          <div className="content-width faq-content">
            <div className="section-heading">
              <p className="section-kicker">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Everything You Need to Know About Our Digital Services.</h2>
              <p className="faq-intro">
                Find answers to common questions about our website development,
                app development, custom software solutions, digital marketing,
                project process, and ongoing support.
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

        <section className="contact-section section-band" id="contact">
          <div className="content-width contact-layout">
            <div className="contact-intro home-contact-intro">
              <img
                className="contact-intro-image"
                src="https://t3.ftcdn.net/jpg/05/47/40/44/360_F_547404496_ZV5aB55KPrKJ90qzD2zhoPhNbjn07wX3.jpg"
                alt="Digital solutions and technology team"
              />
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
            <span>© Keystone Consultancy</span>
            <span>Dum Dum, Kolkata, West Bengal, India</span>
          </div>
        </div>
      </footer>
    </>
  );
}
