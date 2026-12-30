"use client";

import { useState } from "react";
import type { CSSProperties } from "react";

const LINKEDIN = "https://www.linkedin.com/in/jeel-modiya-a5070b304/";
const GITHUB = "https://github.com/Jeelmodiya/";
const EMAIL = "jeelmodiya@gmail.com";
const WHATSAPP = "https://wa.me/971501134522?text=Hi%20Jeel%2C%20I%20saw%20your%20portfolio";

const THEMES = {
  cyan: { acc: "#2dd4bf", acc2: "#a78bfa" },
  violet: { acc: "#a78bfa", acc2: "#38bdf8" },
  pink: { acc: "#ff5c8a", acc2: "#f2d06b" },
} as const;
type ThemeName = keyof typeof THEMES;

type Work = {
  category: string;
  title: string;
  text: string;
  tools: string[];
  visual: string;
  label: string;
  mock: string;
  image?: string;
  imageAlt?: string;
  imageCover?: boolean;
  links?: { label: string; href: string }[];
};

const FILTERS = ["All work", "Social Media Design", "Reels & Video", "WordPress", "Web Projects"];

const WORK: Work[] = [
  {
    category: "Social Media Design",
    title: "Akshar Real Estate — property launch campaigns",
    text: "Designed property launch posts and Instagram carousels for a UAE real-estate brand, covering amenities, pricing and payment plans in a clean, premium layout buyers can scan quickly.",
    tools: ["Photoshop", "Canva", "Instagram carousels"],
    visual: "v1",
    label: "Akshar Launch Campaign",
    mock: "CAROUSEL · 01/06",
    image: "/akshar-logo-white.png",
    imageAlt: "Akshar Real Estate logo",
  },
  {
    category: "Reels & Video",
    title: "Property reels and AI-generated video",
    text: "Turned property renders into promotional reels, coordinated video shoots, edited footage and produced AI-generated reels and motion graphics for social media.",
    tools: ["Video editing", "Motion graphics", "AI reels"],
    visual: "v2",
    label: "Reels & AI Video",
    mock: "9:16 · REEL",
    image: "/reels-preview-dubai.png",
    imageAlt: "Dubai reels preview: Burj Khalifa, Dubai Marina and Downtown in Instagram Reels layout",
    imageCover: true,
    links: [{ label: "See reel previews", href: "#reels" }],
  },
  {
    category: "Social Media Design",
    title: "Gujarati Samaj UAE — festival and event artwork",
    text: "Designed a festival poster series, event passes and social media artwork for a UAE community organisation, keeping one clear look across posters and phone-first posts.",
    tools: ["Poster design", "Event artwork", "Photoshop", "Canva"],
    visual: "v3",
    label: "Gujarati Samaj UAE",
    mock: "POSTER SERIES",
    image: "/gujarati-samaj-logo-white.png",
    imageAlt: "Gujarati Samaj UAE logo",
  },
  {
    category: "Social Media Design",
    title: "Instagram carousels that explain the offer",
    text: "Carousel design that breaks amenities, pricing and payment plans into simple slides, so a follower understands the property without reading a brochure.",
    tools: ["Carousel design", "Social content", "Brand layout"],
    visual: "v6",
    label: "Instagram Carousels",
    mock: "SWIPE →",
    image: "/carousel-preview.png",
    imageAlt: "Three Instagram carousel cover designs by Jeel Modiya",
    imageCover: true,
    links: [{ label: "See all carousels", href: "#carousels" }],
  },
  {
    category: "WordPress",
    title: "Three WordPress websites for US clients",
    text: "Built three responsive WordPress websites with Elementor at Web Dev Center. Customised layouts, headers and footers to match each client's brand, prepared content and carried out on-page SEO.",
    tools: ["WordPress", "Elementor", "Responsive design", "On-page SEO"],
    visual: "v4",
    label: "Elementor Websites",
    mock: "WORDPRESS · LIVE",
    image: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fdullestaxi.com%2F?w=1200",
    imageAlt: "Dulles Taxi website homepage preview",
    imageCover: true,
    links: [{ label: "Visit Dulles Taxi", href: "https://dullestaxi.com/" }],
  },
  {
    category: "WordPress",
    title: "Landing pages, content and SEO basics",
    text: "Landing page layouts and website customisation with headings, metadata, image alt text and internal links, checked with Google Search Console and Google Analytics basics.",
    tools: ["Landing pages", "Meta tags", "Search Console", "Analytics"],
    visual: "v5",
    label: "Landing Pages & SEO",
    mock: "SEO · ON-PAGE",
    image: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fchantillycab.com%2F?w=1200",
    imageAlt: "Chantilly Cab website homepage preview",
    imageCover: true,
    links: [{ label: "Visit Chantilly Cab", href: "https://chantillycab.com/" }],
  },
  {
    category: "Web Projects",
    title: "Track — task management system",
    text: "A working task board to add tasks, move them from To Do to Done, search projects and follow progress. Try it live, no sign-up needed.",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    visual: "v4",
    label: "Track",
    mock: "WEB APP",
    image: "/track-preview.png",
    imageAlt: "Track project preview showing a task board with To Do, In Progress and Done columns",
    links: [
      { label: "Live app", href: "https://track-jeel.vercel.app" },
      { label: "GitHub", href: "https://github.com/Jeelmodiya/Track" },
    ],
  },
  {
    category: "Web Projects",
    title: "Ride Share Flow — carpooling website",
    text: "A carpooling website with ride posting, nearby search, user management and route-based matching.",
    tools: ["Web design", "HTML", "CSS"],
    visual: "v1",
    label: "Ride Share Flow",
    mock: "WEBSITE",
    image: "/assets/projects-screenshots/rideshareflow/Screenshot%202026-05-24%20161704.png",
    imageAlt: "Ride Share Flow website homepage",
    links: [{ label: "Visit website", href: "https://rideshareflow.com/" }],
  },
  {
    category: "Web Projects",
    title: "My Medical Shop — pharmacy billing app",
    text: "A billing application that automates invoicing to reduce manual entry, with a medicine catalogue, customer billing and notifications.",
    tools: ["SQL", "MySQL", "Web app"],
    visual: "v3",
    label: "My Medical Shop",
    mock: "BILLING APP",
    image: "https://s0.wp.com/mshots/v1/https%3A%2F%2Fjeelmodiya.github.io%2Fmy-medical-shop%2F%3Fv%3Ddashboard3?w=1200",
    imageAlt: "My Medical Shop pharmacy billing app homepage preview",
    imageCover: true,
    links: [
      { label: "Live app", href: "https://jeelmodiya.github.io/my-medical-shop/" },
      { label: "GitHub", href: "https://github.com/Jeelmodiya/my-medical-shop" },
    ],
  },
];

const REELS = [
  {
    visual: "v2",
    small: "CONCEPT REEL PREVIEW",
    title: "Property Launch Reel",
    text: "Render to reel: hook frame, amenities, price and payment plan in one vertical flow.",
  },
  {
    visual: "v1",
    small: "CONCEPT REEL PREVIEW",
    title: "AI Video Reel",
    text: "AI-generated visuals edited with motion graphics, captions and a clear call to action.",
  },
  {
    visual: "v3",
    small: "CONCEPT REEL PREVIEW",
    title: "Event Highlights Reel",
    text: "Festival and event footage cut into a fast, shareable highlights reel.",
  },
];

const CAROUSELS = [
  {
    title: "Dubai Real Estate Launch",
    text: "Premium teal and gold launch carousel: hook, amenities, payment plan, location and call to action. Concept design, 5 slides.",
    slides: [1, 2, 3, 4, 5].map((n) => `/carousels/real-estate-0${n}.png`),
  },
  {
    title: "Jeel Modiya — Designer Intro",
    text: "Bold violet and pink personal-brand carousel: what I do, my process, my tools and hire-me call to action. Concept design, 5 slides.",
    slides: [1, 2, 3, 4, 5].map((n) => `/carousels/designer-0${n}.png`),
  },
  {
    title: "Festival Event",
    text: "Warm gold community-event carousel: invitation, highlights, family welcome, event pass and save-and-share. Concept design, 5 slides.",
    slides: [1, 2, 3, 4, 5].map((n) => `/carousels/festival-0${n}.png`),
  },
];

const SERVICES = [
  {
    title: "Social media design",
    text: "Instagram posts and carousels, launch campaigns, posters and event artwork that stay on-brand and easy to read on a phone.",
  },
  {
    title: "Reels and video",
    text: "Promotional reels, motion graphics, AI-generated video and event video editing for real estate and community brands.",
  },
  {
    title: "WordPress websites",
    text: "Responsive WordPress and Elementor websites, landing pages, headers, footers and content updates matched to your brand.",
  },
  {
    title: "SEO and web basics",
    text: "On-page SEO with headings, metadata, alt text and internal links, plus HTML, CSS, SQL and basic Python when a page needs more.",
  },
];

const SKILLS: { title: string; items: string[] }[] = [
  {
    title: "Design and content",
    items: ["Adobe Photoshop", "Canva", "Graphic design", "Social media content", "Instagram carousels", "Poster design", "Event artwork"],
  },
  {
    title: "Video and AI content",
    items: ["Video editing", "Motion graphics", "AI-generated reels", "AI images", "Promotional reels", "Event videos"],
  },
  {
    title: "WordPress and web",
    items: ["WordPress", "Elementor", "Responsive design", "Landing pages", "UI/UX layout", "Content management"],
  },
  {
    title: "Technical and SEO",
    items: ["HTML5", "CSS3", "SQL", "MySQL", "PHP (basic)", "Python (basic)", "GitHub", "On-page SEO", "Google Analytics (basic)", "Search Console (basic)", "Microsoft Excel"],
  },
];

function Skyline() {
  return (
    <>
      <svg className="skyline" viewBox="0 0 900 140" preserveAspectRatio="none" aria-label="Futuristic Dubai skyline">
        <path
          d="M0 140 L0 105 L45 105 L45 72 L82 72 L82 112 L128 112 L128 48 L158 48 L158 118 L205 118 L205 82 L248 82 L248 30 L262 8 L276 30 L276 118 L330 118 L330 62 L378 62 L378 108 L430 108 L430 40 L470 40 L470 116 L525 116 L525 76 L575 76 L575 122 L625 122 L625 54 L668 54 L668 110 L725 110 L725 84 L775 84 L775 124 L825 124 L825 68 L900 68 L900 140 Z"
          fill="rgba(3,10,18,.92)"
          stroke="rgba(45,212,191,.85)"
          strokeWidth="2"
        />
        <path d="M248 30 L262 8 L276 30" fill="none" stroke="#f2d06b" strokeWidth="3" />
      </svg>
      <div className="floor" aria-hidden="true" />
    </>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("All work");
  const [theme, setTheme] = useState<ThemeName>("cyan");
  const shown = WORK.filter((w) => filter === "All work" || w.category === filter);
  const style = {
    "--acc": THEMES[theme].acc,
    "--acc2": THEMES[theme].acc2,
  } as CSSProperties;

  return (
    <div className="site" style={style}>
      <div className="stars" aria-hidden="true" />
      <header className="sitebar">
        <div className="wrap">
          <a className="logo" href="#top">
            Jeel Modiya<span>.</span>
          </a>
          <nav className="main" aria-label="Main">
            <a href="#work">Work</a>
            <a href="#carousels">Carousels</a>
            <a href="#reels">Reels</a>
            <a href="#data">Data</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="themes" aria-label="Choose neon colour">
            {(Object.keys(THEMES) as ThemeName[]).map((name) => (
              <button
                key={name}
                type="button"
                className={theme === name ? "on" : ""}
                onClick={() => setTheme(name)}
              >
                {name.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap">
            <div className="portal" aria-hidden="true">
              <div className="warp" />
              <div className="warp" />
              <div className="warp" />
              <div className="cube-wrap">
                <div className="cube">
                  <div className="face f1">JM</div>
                  <div className="face f2">AI</div>
                  <div className="face f3">DXB</div>
                  <div className="face f4">JM</div>
                </div>
              </div>
            </div>
            <p className="sys">Dubai, UAE · Available immediately</p>
            <h1>
              Jeel <span className="gold">Modiya</span>
            </h1>
            <div className="name-rule" aria-hidden="true" />
            <p className="role">
              Graphic Designer | Social Media Content Creator | Video Editor | WordPress Web Designer
            </p>
            <p className="lede">
              Premium Dubai campaigns, bold creator reels and clean WordPress websites — one
              futuristic portfolio that matches my CV.
            </p>
            <div className="cta">
              <a className="btn primary" href="#work">Enter portfolio →</a>
              <a className="btn gold" href="/Jeel-Modiya-CV.pdf" target="_blank" rel="noreferrer">
                Show my CV
              </a>
              <a className="btn glass" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn glass" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn glass" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            </div>
            <div className="terminal" aria-label="Profile summary">
              &gt; role: Graphic Designer | Social Media | Video | WordPress
              <br />
              &gt; location: Dubai, UAE · status: available immediately
              <br />
              &gt; loading selected work <span className="cursor" aria-hidden="true" />
            </div>
            <Skyline />
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="track">
            <span>AI VIDEO ✦ REELS ✦ MOTION GRAPHICS ✦ SOCIAL DESIGN ✦ WORDPRESS ✦ ELEMENTOR ✦ PHOTOSHOP ✦ CANVA ✦ SEO ✦ DUBAI ✦&nbsp;</span>
            <span>AI VIDEO ✦ REELS ✦ MOTION GRAPHICS ✦ SOCIAL DESIGN ✦ WORDPRESS ✦ ELEMENTOR ✦ PHOTOSHOP ✦ CANVA ✦ SEO ✦ DUBAI ✦&nbsp;</span>
          </div>
        </div>

        <section className="block" id="work">
          <div className="wrap">
            <h2>Selected Work</h2>
            <p className="sub">
              Design and social media first, then WordPress, then web projects — the same order
              as my CV.
            </p>
            <div className="filters" role="tablist" aria-label="Filter work">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={filter === f ? "on" : ""}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="grid">
              {shown.map((w) => (
                <article className="card" key={w.title}>
                  {w.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={w.imageCover ? "shot shot-cover" : "shot"} src={w.image} alt={w.imageAlt || w.title} loading="lazy" />
                  ) : (
                    <div className={`visual ${w.visual}`}>
                      <span className="mock">{w.mock}</span>
                      <small>{w.category}</small>
                      <b>{w.label}</b>
                    </div>
                  )}
                  <div className="body">
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                    {w.links && (
                      <div className="links">
                        {w.links.map((l) => (
                          <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                            {l.label} →
                          </a>
                        ))}
                      </div>
                    )}
                    <div className="tags">
                      {w.tools.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="fineprint">
              Cover visuals are original concept artwork created for this portfolio. Company
              names describe the role and type of work from my CV; real client files can replace
              these covers when available.
            </p>
          </div>
        </section>

        <section className="block" id="carousels">
          <div className="wrap">
            <h2>Carousels</h2>
            <p className="sub">
              Custom Instagram carousels I designed for this portfolio — swipe each row sideways
              to see all 5 slides. Real estate, personal brand and festival event styles.
            </p>
            {CAROUSELS.map((c) => (
              <article className="carousel" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="carousel-row" aria-label={`${c.title} slides`}>
                  {c.slides.map((src, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={src}
                      src={src}
                      alt={`${c.title} concept carousel slide ${i + 1} of 5`}
                      loading="lazy"
                      width={1080}
                      height={1350}
                    />
                  ))}
                </div>
              </article>
            ))}
            <p className="fineprint">
              These carousels are original concept designs created for this portfolio, labelled
              as concept work on every slide. Real client carousels can replace them when files
              are available.
            </p>
          </div>
        </section>

        <section className="block" id="reels">
          <div className="wrap">
            <h2>Reels</h2>
            <p className="sub">
              Vertical reel formats I create: property launches, AI video and event highlights.
              These are animated concept previews of the style and flow.
            </p>
            <div className="reels">
              {REELS.map((r) => (
                <article className="reel" key={r.title}>
                  <div className={`phone ${r.visual}`}>
                    <div className="play" aria-hidden="true">▶</div>
                    <small>{r.small}</small>
                    <b>{r.title}</b>
                    <div className="progress" aria-hidden="true"><i /></div>
                  </div>
                  <div className="body">
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="block" id="data">
          <div className="wrap">
            <h2>Data Project</h2>
            <p className="sub">
              I also check the numbers behind the content. In my Dubai Social Media Analytics
              project I used SQL and Python on sample campaign data to compare carousels, reels
              and static posts. Carousels had the best engagement rate, and reels brought the
              most leads per post.
            </p>
            <div className="charts">
              <figure className="chart">
                <img
                  src="/charts/engagement-rate-by-content-type.png"
                  alt="Chart showing engagement rate by content type: Carousel 11.71 percent, Reel 10.32 percent, Static post 10.56 percent"
                  loading="lazy"
                />
                <figcaption>Engagement rate by content type</figcaption>
              </figure>
              <figure className="chart">
                <img
                  src="/charts/leads-per-post-by-content-type.png"
                  alt="Chart showing leads per post by content type: Carousel 22.2, Reel 27.2, Static post 11.3"
                  loading="lazy"
                />
                <figcaption>Leads per post by content type</figcaption>
              </figure>
            </div>
            <p className="fineprint">
              Sample data created for learning, not real client data. See the full project,
              SQL queries and Python code on{" "}
              <a href="https://github.com/Jeelmodiya/dubai-social-media-analytics" target="_blank" rel="noreferrer">
                GitHub
              </a>
              .
            </p>
          </div>
        </section>

        <section className="block" id="services">
          <div className="wrap">
            <h2>What I Do</h2>
            <p className="sub">One person for design, social content, video and the website it all points to.</p>
            <div className="services">
              {SERVICES.map((s) => (
                <div className="service" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="block" id="experience">
          <div className="wrap">
            <div className="clean">
              <h2>Experience</h2>
              <p className="sub">Clean and simple — the same roles and dates as my CV.</p>
              <article className="job">
                <div className="when">4 July 2026 – 19 November 2026</div>
                <h3>Graphic Designer</h3>
                <p className="where">Akshar Holdings, Dubai, UAE</p>
                <ul>
                  <li>Designed property launch posts and Instagram carousels for Akshar Real Estate covering amenities, pricing and payment plans.</li>
                  <li>Created property renders and edited them into promotional reels for social media.</li>
                  <li>Designed festival posters, event passes and social artwork for Gujarati Samaj UAE.</li>
                  <li>Produced motion graphics, AI images and AI-generated reels, edited event videos and coordinated video shoots.</li>
                </ul>
              </article>
              <article className="job">
                <div className="when">February 2025 – February 2026</div>
                <h3>WordPress Assistant</h3>
                <p className="where">Web Dev Center</p>
                <ul>
                  <li>Built three responsive WordPress websites for US clients using Elementor.</li>
                  <li>Customised layouts, headers and footers to match each client&apos;s brand.</li>
                  <li>Prepared web content and carried out on-page SEO with headings, metadata, image alt text and internal links.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="block" id="skills">
          <div className="wrap">
            <h2>Skills</h2>
            <p className="sub">Grouped the same way as my CV, with basic skills marked as basic.</p>
            <div className="skills">
              {SKILLS.map((g) => (
                <div className="skillgroup" key={g.title}>
                  <h3>{g.title}</h3>
                  <div className="chips">
                    {g.items.map((i) => (
                      <span key={i}>{i}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="block" id="about">
          <div className="wrap">
            <h2>About</h2>
            <div className="two">
              <div className="panel">
                <h3>Education</h3>
                <ul>
                  <li><strong>MSc in Big Data and Artificial Intelligence</strong> — Britts Imperial University, Sharjah, with ESTIAM Institute, France. March 2026 – present, expected September 2027.</li>
                  <li><strong>Bachelor of Computer Application (BCA)</strong> — Uka Tarsadia University, India, 2022 – 2025.</li>
                  <li><strong>Graphic Design Essentials</strong> — Canva School, January 2026.</li>
                </ul>
              </div>
              <div className="panel">
                <h3>A little more</h3>
                <p>
                  I&apos;m based in Al Nahda 2, Dubai, and available immediately. I speak
                  Gujarati (native), Hindi (professional) and English (intermediate).
                  Alongside design and WordPress work, I&apos;m building my data skills
                  through my MSc, SQL and Python.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="block" id="contact">
          <div className="wrap">
            <div className="contact">
              <h2>Contact</h2>
              <p>
                Looking for a graphic designer who can also handle social media, reels and your
                WordPress website? I&apos;m in Dubai and available immediately.
              </p>
              <div className="cta">
                <a className="btn gold" href="/Jeel-Modiya-CV.pdf" target="_blank" rel="noreferrer">Show my CV</a>
                <a className="btn glass" href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp me</a>
                <a className="btn glass" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a className="btn glass" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
                <a className="btn glass" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
              </div>
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  const subject = encodeURIComponent("Portfolio enquiry from " + String(f.get("name") || ""));
                  const body = encodeURIComponent(String(f.get("message") || "") + "\n\nFrom: " + String(f.get("name") || "") + " (" + String(f.get("email") || "") + ")");
                  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
                }}
              >
                <input name="name" required placeholder="Your name" aria-label="Your name" />
                <input name="email" type="email" required placeholder="Your email" aria-label="Your email" />
                <textarea name="message" required rows={4} placeholder="Tell me about the role or project" aria-label="Your message" />
                <button className="btn primary" type="submit">Send message</button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="sitefoot">
        <div className="wrap">
          <span>© Jeel Modiya · Dubai, UAE</span>
          <span>
            <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
            {"  ·  "}
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
            {"  ·  "}
            <a href={`mailto:${EMAIL}`}>Email</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
