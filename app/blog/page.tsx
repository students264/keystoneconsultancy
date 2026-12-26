import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Blog — Keystone Consultancy" };

const categories = ["All", "Web Development", "App Development", "Digital Marketing", "Technology"];

const posts = [
  {
    category: "Web Development",
    title: "What makes a website convert?",
    excerpt: "A practical look at trust, structure, speed, and the decisions that guide visitors toward action.",
    date: "Dec 18, 2026",
    readTime: "6 min read",
  },
  {
    category: "Digital Marketing",
    title: "Building an SEO strategy around real intent",
    excerpt: "How to connect search demand, useful content, and business goals without chasing keywords.",
    date: "Dec 12, 2026",
    readTime: "7 min read",
  },
  {
    category: "Technology",
    title: "How to choose the right technology stack",
    excerpt: "A clear framework for balancing your users, team capabilities, timeline, and plans for growth.",
    date: "Dec 05, 2026",
    readTime: "5 min read",
  },
  {
    category: "App Development",
    title: "Native or cross-platform: where to start",
    excerpt: "The key product and business factors to consider before choosing a mobile development approach.",
    date: "Nov 28, 2026",
    readTime: "8 min read",
  },
  {
    category: "Web Development",
    title: "A better foundation for long-term maintenance",
    excerpt: "Five technical and process habits that keep a website secure, maintainable, and easy to improve.",
    date: "Nov 21, 2026",
    readTime: "6 min read",
  },
  {
    category: "Digital Marketing",
    title: "Turning website traffic into useful enquiries",
    excerpt: "Improve the path from first visit to enquiry with clearer offers, better pages, and focused calls to action.",
    date: "Nov 14, 2026",
    readTime: "5 min read",
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="arrow-icon">
      <path d="M4.167 10h11.666m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BlogPage() {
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
              <Link href="/services" className="nav-dropdown-trigger">
                Services
                <svg aria-hidden="true" viewBox="0 0 12 12" fill="none"><path d="m3 4.5 3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <div className="nav-dropdown-menu">
                <Link href="/services/website-development">Website Development &amp; Maintenance</Link>
                <Link href="/services/app-development">App Development</Link>
                <Link href="/services/custom-software">Custom Software Development</Link>
                <Link href="/services/digital-marketing">Digital Marketing</Link>
              </div>
            </div>
            <Link href="/technology">Technology</Link>
            <Link href="/blog" className="nav-active">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <Link className="header-cta" href="/contact">Start a project <ArrowIcon /></Link>
        </div>
      </header>

      <main>
        <section className="about-hero blog-page-hero">
          <div className="content-width about-hero-inner blog-hero-inner">
            <p className="about-breadcrumb"><Link href="/">Home</Link><span>/</span><span>Blog</span></p>
            <h1>Ideas for thoughtful digital growth.</h1>
            <p className="about-hero-description">
              Practical perspectives on websites, software, marketing, technology, and the decisions behind better digital products.
            </p>
          </div>
        </section>

        <section className="blog-featured-section section-band">
          <div className="content-width">
            <article className="blog-featured-card">
              <div className="blog-featured-copy">
                <p className="blog-post-category">Featured · Web Development</p>
                <h2>SEO-Friendly Website Development: a practical guide.</h2>
                <p>Learn how clear site structure, useful content, accessibility and performance can give a business website a stronger foundation for search.</p>
                <div className="blog-post-meta"><span>Dec 18, 2026</span><span>8 min read</span></div>
                <Link href="#seo-friendly-website-development" className="blog-read-link">Read article <ArrowIcon /></Link>
              </div>
              <div className="blog-featured-art" aria-hidden="true">
                <span>01</span>
                <div className="blog-featured-wireframe">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="blog-listing-section section-band" id="seo-friendly-website-development">
          <article className="content-width">
            <p className="section-kicker">WEB DEVELOPMENT GUIDE</p>
            <h2>SEO-Friendly Website Development</h2>
            <p>
              SEO-friendly website development starts with useful, original
              content, clear page headings, descriptive links and a structure
              visitors can navigate. Responsive layouts and fast-loading pages
              also help people use the site across devices.
            </p>
            <p>
              These practices provide a sound technical and content foundation;
              they do not guarantee search rankings. Results also depend on
              competition, the quality of the information and ongoing work.
            </p>
          </article>
        </section>

        <section className="blog-listing-section section-band">
          <div className="content-width">
            <div className="blog-listing-toolbar">
              <div>
                <p className="section-kicker">LATEST ARTICLES</p>
                <h2>From the Keystone journal.</h2>
              </div>
              <div className="blog-category-list" aria-label="Article categories">
                {categories.map((category) => (
                  <span className={category === "All" ? "active" : ""} key={category}>{category}</span>
                ))}
              </div>
            </div>

            <div className="blog-post-grid">
              {posts.map((post, index) => (
                <article className="blog-post-card" key={post.title}>
                  <Link className="blog-post-art" href="#" aria-label={`Read ${post.title}`}>
                    <span>{String(index + 2).padStart(2, "0")}</span>
                    <div aria-hidden="true" />
                  </Link>
                  <p className="blog-post-category">{post.category}</p>
                  <h3><Link href="#">{post.title}</Link></h3>
                  <p className="blog-post-excerpt">{post.excerpt}</p>
                  <div className="blog-post-meta"><span>{post.date}</span><span>{post.readTime}</span></div>
                </article>
              ))}
            </div>

            <div className="blog-load-more">
              <button type="button" className="button button-outline">Load more articles</button>
            </div>
          </div>
        </section>

        <section className="roadmap-section">
          <div className="content-width technology-cta-inner">
            <div className="section-heading section-heading-dark">
              <p className="section-kicker">HAVE A QUESTION?</p>
              <h2>Turn an idea into a practical next step.</h2>
              <p className="roadmap-intro">Talk with our team about your website, software, app, or marketing goals.</p>
            </div>
            <Link className="button button-white" href="/contact">Start a conversation <ArrowIcon /></Link>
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
            <Link href="/about">About Keystone</Link><Link href="/#faq">Frequently asked questions</Link><Link href="/contact">Contact &amp; consultation</Link><Link href="/blog">Blog</Link>
          </div>
          <div className="footer-column">
            <h2>Short Services</h2>
            <Link href="/services/website-development">Website Development &amp; Maintenance</Link>
            <Link href="/services/app-development">App Development</Link>
            <Link href="/services/custom-software">Custom Software Development</Link>
            <Link href="/services/digital-marketing">Digital Marketing</Link>
          </div>
          <div className="footer-bottom"><span>© 2026 Keystone Consultancy</span><span>Dum Dum, Kolkata, West Bengal, India</span></div>
        </div>
      </footer>
    </>
  );
}
