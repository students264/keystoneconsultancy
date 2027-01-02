"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const services = [
  {
    slug: "website-development",
    mark: "WEB",
    title: "Web Development",
    description:
      "Business, custom, WordPress and ecommerce websites, designed to help customers understand your offer and get in touch.",
  },
  {
    slug: "app-development",
    mark: "APP",
    title: "App Development",
    description:
      "Mobile app planning and development for useful customer experiences and practical business workflows.",
  },
  {
    slug: "custom-software",
    mark: "SYS",
    title: "Custom Software Development",
    description:
      "Tailored platforms, workflow automation and integrations to simplify operations and connect business systems.",
  },
  {
    slug: "digital-marketing",
    mark: "GROW",
    title: "Digital Marketing",
    description:
      "SEO, paid campaigns and content strategies that support qualified visibility, enquiries and measurable growth.",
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
    question: "What does a website development company in Kolkata do?",
    answer:
      "A website development company plans, designs, builds, tests, and launches websites for businesses. It may also redesign or maintain existing sites. Keystone Consultancy works on business, custom, WordPress, and ecommerce websites, with each project’s scope shaped around the business goals and what its customers need to do.",
  },
  {
    question: "What is affordable website development pricing?",
    answer:
      "Affordable website development pricing depends on the project scope rather than one fixed amount. The number of pages, design requirements, content, features, ecommerce functions, and integrations can all affect a quote. Share your requirements and priorities, and we can discuss a practical scope before preparing a project quote.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A website’s delivery time depends on its scope and on when content and feedback are ready. A small informational site usually needs less work than a custom platform or online store. We agree on the project plan and expected timeline after discussing required pages, functionality, and responsibilities.",
  },
  {
    question: "Do you build WordPress websites?",
    answer:
      "Yes, we build WordPress websites for businesses that want to publish or update site content through a content management system. The project can include the pages and functionality agreed in the scope. We can discuss how you expect to manage content before choosing the right setup.",
  },
  {
    question: "Can you build an ecommerce website?",
    answer:
      "Yes, we can build an ecommerce website for businesses that want to sell products online. Depending on the agreed scope, it can include product pages, categories, a shopping cart, checkout, payment integration, and order management. We discuss your catalogue and sales process before deciding which features the store needs.",
  },
  {
    question: "Will my website work on mobile phones?",
    answer:
      "Yes, a responsive website adjusts its layout for phones, tablets, and computers. We test pages across screen sizes so visitors can read content and use navigation on mobile devices as well as desktops. The exact design approach depends on the site's content and functionality.",
  },
  {
    question: "Do you provide SEO and digital marketing services?",
    answer:
      "Yes, our digital marketing services can include SEO, search engine marketing, social media marketing, Meta Ads, content marketing, and lead generation. The channels selected depend on your business goals and audience. We can discuss which services fit your needs; no service can guarantee a particular search ranking or number of leads.",
  },
  {
    question: "Do you provide website maintenance and technical support after launch?",
    answer:
      "Yes, post-launch website maintenance can include security updates, bug fixes, performance improvements, backups, and technical support. The maintenance scope depends on the site and support arrangement. We discuss what needs ongoing attention so you know what is included and how to request help after launch.",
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
      aria-hidden="true"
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
                Website Development Company in Kolkata
                <br />
                for Growing Businesses
              </h1>
              <p className="hero-description">
                Keystone Consultancy is a website development company in Kolkata
                that plans, designs and builds websites around what your customers
                need to do: understand your offer, trust your business and get in
                touch.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/contact">
                  Get a Free Consultation <ArrowIcon />
                </Link>
                <Link className="button button-dark" href="/services">
                  Explore Our Services
                </Link>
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
            <h2>Website designing company in Kolkata for local businesses</h2>
          </div>
          <div className="intro-content">
            <p>
              Keystone Consultancy helps startups, local businesses and established
              firms turn an idea or an outdated site into a clear, working website.
            </p>
            <p>
              We start with your business, not a template. Who are your customers?
              What do they ask before buying? What should they do on your site?
              The answers shape the pages, the design and the features.
            </p>
            <p>
              Whether you serve one neighbourhood or sell across India, your
              website should explain what you do in seconds and make the next step
              easy.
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
                <h2>Digital services in Kolkata for growing businesses</h2>
                <p className="services-overview-copy">
                  Choose the support that fits your business, from website and app
                  development to custom software and digital marketing.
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
                  <p className="service-overview-description">{service.description}</p>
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
              <h2>Why choose Keystone Consultancy?</h2>
              <p className="why-intro">
                Clear, customer-focused websites with practical scope, responsive
                design and support built around your business goals.
              </p>
            </div>
            <div className="why-grid">
              <article className="why-card">
                <h3>Built around your goals</h3>
                <p>Every page has a purpose, from explaining a service to collecting an enquiry.</p>
              </article>
              <article className="why-card">
                <h3>Easy to use</h3>
                <p>Clear menus and simple forms help visitors find answers quickly.</p>
              </article>
              <article className="why-card">
                <h3>Mobile-ready</h3>
                <p>Layouts are designed for small screens as well as large ones.</p>
              </article>
              <article className="why-card">
                <h3>Performance-conscious</h3>
                <p>Compressed images and lean code help pages load faster.</p>
              </article>
              <article className="why-card">
                <h3>SEO-friendly</h3>
                <p>Clean headings, descriptive titles, readable URLs and crawlable pages give search engines a sound base.</p>
              </article>
              <article className="why-card">
                <h3>Clear scope</h3>
                <p>You know what is included before development begins.</p>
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
              <h2>Our website development process</h2>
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
            <div className="client-heading">
              <div className="client-heading-copy">
                <p className="client-eyebrow">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
                    <path d="M7.2 9.2a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 15.8v-1.2A3.6 3.6 0 0 1 6.1 11h2.2a3.6 3.6 0 0 1 3.6 3.6v1.2M13.5 9.1a2.5 2.5 0 1 0 0-5M14.8 10.8h.7a3.2 3.2 0 0 1 3.2 3.2v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Our Expertise
                </p>
                <h2>Who we help</h2>
                <p className="client-intro">
                  Practical websites for businesses at every stage, built around
                  the people they serve and the way they work.
                </p>
              </div>
            </div>
            <div className="client-grid">
              <article className="client-card">
                <span className="client-icon" aria-hidden="true">🚀</span>
                <div className="client-card-copy">
                  <h3>Startups</h3>
                  <p>Launch a focused site that explains a new idea and can grow with it.</p>
                </div>
                <span className="client-arrow" aria-hidden="true">→</span>
              </article>
              <article className="client-card">
                <span className="client-icon" aria-hidden="true">▦</span>
                <div className="client-card-copy">
                  <h3>Small businesses</h3>
                  <p>Show services, answer common questions and receive enquiries.</p>
                </div>
                <span className="client-arrow" aria-hidden="true">→</span>
              </article>
              <article className="client-card">
                <span className="client-icon" aria-hidden="true">●</span>
                <div className="client-card-copy">
                  <h3>Local businesses</h3>
                  <p>Help nearby customers check what you offer and how to reach you.</p>
                </div>
                <span className="client-arrow" aria-hidden="true">→</span>
              </article>
              <article className="client-card">
                <span className="client-icon" aria-hidden="true">▣</span>
                <div className="client-card-copy">
                  <h3>Professionals</h3>
                  <p>Present your expertise, services and appointment options clearly.</p>
                </div>
                <span className="client-arrow" aria-hidden="true">→</span>
              </article>
              <article className="client-card">
                <span className="client-icon" aria-hidden="true">▥</span>
                <div className="client-card-copy">
                  <h3>Growing enterprises</h3>
                  <p>Organise more services, content and integrations without confusing visitors.</p>
                </div>
                <span className="client-arrow" aria-hidden="true">→</span>
              </article>
            </div>
          </div>
        </section>

        <section className="website-value-section">
          <div className="content-width">
            <div className="website-value-heading">
              <div>
                <p className="section-kicker">YOUR BUSINESS ONLINE</p>
                <h2>Why does your business need a professional website?</h2>
              </div>
              <p>
                A professional website gives customers a dependable place to
                check your business before they contact you.
              </p>
            </div>
            <ul className="website-value-list">
              <li>
                <span className="website-value-number">01</span>
                <div>
                  <h3>Credibility</h3>
                  <p>Clear information and a consistent design help people judge whether you are a serious option.</p>
                </div>
              </li>
              <li>
                <span className="website-value-number">02</span>
                <div>
                  <h3>Online visibility</h3>
                  <p>Well-structured pages can appear for searches related to your services.</p>
                </div>
              </li>
              <li>
                <span className="website-value-number">03</span>
                <div>
                  <h3>Lead generation</h3>
                  <p>Forms, call buttons and enquiry links give interested visitors a direct next step.</p>
                </div>
              </li>
              <li>
                <span className="website-value-number">04</span>
                <div>
                  <h3>Business growth</h3>
                  <p>You can add services, products and content as your business expands.</p>
                </div>
              </li>
            </ul>
            <p className="website-value-note">
              Social media helps people discover you. Your website is the space
              whose content and layout you control.
            </p>
          </div>
        </section>

        <section className="choosing-section section-band">
          <div className="content-width">
            <article className="choosing-panel">
              <div className="choosing-panel-heading">
                <p className="section-kicker">CHOOSING THE RIGHT PARTNER</p>
                <h2>How to Choose a Website Development Company in Kolkata</h2>
              </div>
              <div className="choosing-copy">
                <p>
                  Choosing a website development company in Kolkata involves more
                  than comparing designs. Review each proposal&apos;s scope, confirm
                  who can update the site, and ask what support is included after
                  launch. Clear expectations help you compare options and choose
                  a partner aligned with your business goals.
                </p>
                <p>
                  SEO-friendly website development provides a strong technical
                  and content foundation for search visibility, but no provider
                  can guarantee rankings. Results also depend on content quality,
                  competition in your market and ongoing optimization.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="content-width faq-content">
            <div className="section-heading">
              <p className="section-kicker">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Frequently asked questions</h2>
              <p className="faq-intro">
                Answers to common questions about planning, building and
                maintaining your business website.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    <h3 className="faq-question">{faq.question}</h3>
                    <span className="faq-toggle" aria-hidden="true">+</span>
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="consultation-section">
          <div className="content-width consultation-inner">
            <div>
              <p className="section-kicker">FREE CONSULTATION</p>
              <h2>Tell us what your website needs to do</h2>
              <p className="consultation-copy">
                You do not need a technical brief. Tell us about your business,
                your customers and what is not working today, and we will help
                you work out the right website.
              </p>
              <span className="consultation-note">
                No obligation. Just a conversation about your ideas.
              </span>
            </div>
            <a className="button button-white" href="#contact">
              Get a Free Consultation <ArrowIcon />
            </a>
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
            <Link href="/pricing">Website pricing</Link>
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
