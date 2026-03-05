import './App.css';

const stats = [
  { label: 'Years elevating Tauranga dancers', value: '12' },
  { label: 'Nationals medals since 2021', value: '48' },
  { label: 'Studio films produced per year', value: '6' },
];

const classes = [
  {
    title: 'Mini & Junior Company',
    subtitle: 'Ages 3-12',
    copy: 'Play-based ballet, jazz foundations, and musicality labs tailored for curious movers.',
    vibe: 'Nurturing · Whānau friendly · Story-led',
  },
  {
    title: 'KB Company',
    subtitle: 'Ages 13-18',
    copy: 'Hybrid curriculum across contemporary, commercial, and heels with performance coaching every term.',
    vibe: 'Cinematic · Competitive · Empowering',
  },
  {
    title: 'The AfterDark Collective',
    subtitle: 'Adults',
    copy: 'Night classes with live DJ edits, guided improv, and monthly rooftop showcases.',
    vibe: 'Neon · Sweat · Zero ego',
  },
];

const experiences = [
  {
    title: 'Film Lab Weeks',
    copy: 'Quarterly shoots with cinema lighting + on-set coaching so every dancer leaves with reel-ready footage.',
  },
  {
    title: 'Wellness Syndicate',
    copy: 'Onsite physio, nutrition consults, and mindset sessions bundled into Company Prep memberships.',
  },
  {
    title: 'Guest Creator Residencies',
    copy: 'International choreographers take over the studio for 5-day intensives and private mentorship blocks.',
  },
];

const showcases = [
  { image: '/media/showcase1.jpg', caption: 'KB Motion Showcase · 2025' },
  { image: '/media/showcase2.jpg', caption: 'AfterDark rooftop set' },
  { image: '/media/showcase3.jpg', caption: 'Company Prep dress rehearsal' },
];

const events = [
  { season: 'Autumn', focus: 'Company auditions + Film Lab Vol. 07' },
  { season: 'Winter', focus: 'Guest creator week · Paris “Glow” Intensive' },
  { season: 'Spring', focus: 'Competition season + KB street festival' },
  { season: 'Summer', focus: 'Adult intensive + coastal sunset performance' },
];

const testimonials = [
  {
    quote:
      'No other studio balances elite work ethic with such radical encouragement. My daughter gained artistry and a second family.',
    author: 'Tessa · Company parent',
  },
  {
    quote: 'The AfterDark Collective reignited my love for dancing. Every class feels like an immersive show rehearsal.',
    author: 'Luke · Adult dancer',
  },
];

function App() {
  return (
    <div className="page">
      <header className="hero">
        <video autoPlay muted loop playsInline poster="/media/hero.jpg">
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-gradient" />
        <div className="hero-content">
          <p className="eyebrow">KB Studios · Dance Architecture</p>
          <h1>We design stages, films, and futures for dancers who want more than recital nights.</h1>
          <p>
            Tauranga’s waterfront movement house blending world-class coaching, cinematic production, and a fierce, kind
            community. No login. No clutter. Just pure inspiration and a clear path to the spotlight.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#classes">See signature programs</a>
            <a className="button ghost" href="#visit">Book a studio tour</a>
          </div>
          <div className="stats">
            {stats.map((stat) => (
              <article key={stat.label}>
                <span>{stat.value}</span>
                <p>{stat.label}</p>
              </article>
            ))}
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <span>Film labs · Guest choreographers · Wellness syndicate · Competition wins · AfterDark Collective · </span>
        <span>Film labs · Guest choreographers · Wellness syndicate · Competition wins · AfterDark Collective · </span>
      </div>

      <section className="section" id="classes">
        <div>
          <p className="eyebrow">Programmes</p>
          <h2>Curriculums engineered for every stage of the journey.</h2>
        </div>
        <div className="class-grid">
          {classes.map((track) => (
            <article key={track.title}>
              <div className="tag">{track.subtitle}</div>
              <h3>{track.title}</h3>
              <p>{track.copy}</p>
              <small>{track.vibe}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="experiences">
        <div>
          <p className="eyebrow">Immersive extras</p>
          <h2>The KB Studios layer cake.</h2>
        </div>
        <div className="experience-grid">
          {experiences.map((exp) => (
            <article key={exp.title}>
              <h3>{exp.title}</h3>
              <p>{exp.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="showcase">
        <div className="collage">
          {showcases.map((shot) => (
            <figure key={shot.caption}>
              <img src={shot.image} alt={shot.caption} />
              <figcaption>{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="showcase-copy">
          <p className="eyebrow">Recent energy</p>
          <h2>Stagecraft, rooftop films, neon nights.</h2>
          <p>
            We obsess over framing, palettes, and lighting so our dancers look like the main characters they are. Every
            season culminates in a bespoke show or shoot with creative direction by Kara Bloom and her all-star team.
          </p>
        </div>
      </section>

      <section className="events" id="events">
        <p className="eyebrow">Seasonal flow</p>
        <h2>Anchored experiences all year long.</h2>
        <div className="event-row">
          {events.map((event) => (
            <article key={event.season}>
              <span>{event.season}</span>
              <p>{event.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonials">
        <div>
          <p className="eyebrow">What people say</p>
          <h2>Love letters from the floor.</h2>
        </div>
        <div className="quote-grid">
          {testimonials.map((quote) => (
            <article key={quote.author}>
              <p>“{quote.quote}”</p>
              <span>{quote.author}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="cta" id="visit">
        <div>
          <p className="eyebrow">Visit us</p>
          <h2>Tour the waterfront studio or drop into a complimentary class.</h2>
          <p>Bayfair precinct · 24 The Strand · Tauranga</p>
        </div>
        <div className="cta-card">
          <a className="button primary" href="mailto:hello@kbstudios.co.nz?subject=KB%20Studios%20Tour">Book a tour</a>
          <p>Call: <a href="tel:+6475550199">+64 7 555 0199</a></p>
          <p>Instagram: <a href="https://instagram.com/kbstudiosnz">@kbstudiosnz</a></p>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} KB Studios — Tauranga.</p>
        <small>Images: Pexels (1820139, 1565982, 3328049, 3585098). Video crafted in-house from studio imagery.</small>
      </footer>
    </div>
  );
}

export default App;
