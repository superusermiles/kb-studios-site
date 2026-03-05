import './App.css';

const classes = [
  {
    title: 'Mini Movers (Ages 3-5)',
    styles: 'Creative ballet · rhythm · confidence',
    blurb: 'Story-driven movement classes that introduce musicality and coordination through imaginative play.',
  },
  {
    title: 'Youth Fusion (Ages 6-12)',
    styles: 'Jazz · hip hop · lyrical',
    blurb: 'Technique foundations plus performance polish. Students rotate styles weekly to stay inspired.',
  },
  {
    title: 'Company Prep (Ages 13+)',
    styles: 'Contemporary · heels · conditioning',
    blurb: 'Advanced training for dancers who want to compete, audition, or accelerate toward pre-professional work.',
  },
  {
    title: 'Adult Groove Lab',
    styles: 'Commercial · hip hop · stretch',
    blurb: 'Feel-good evening sessions with choreography cycles, zero pressure, and live DJ mixes every month.',
  },
];

const instructors = [
  {
    name: 'Kara Bloom',
    role: 'Creative Director · Ballet / Contemporary',
    blurb: 'Former NZSD grad + Royal NZ Ballet artist who specialises in storytelling through contemporary lines.',
    image: '/media/instructor1.jpg',
  },
  {
    name: 'Ben Tan',
    role: 'Hip Hop Program Lead',
    blurb: 'Credits include Parris Goebel projects + World of Dance finalist. Champions musicality and individuality.',
    image: '/media/instructor2.jpg',
  },
];

const testimonials = [
  {
    quote:
      'KB Studios rebuilt my confidence. The classes mix technical coaching with such a supportive community that I actually look forward to training again.',
    author: 'Sophie · Adult Groove Lab',
  },
  {
    quote:
      'Our daughter went from her first plié to winning regionals within two seasons. Kara’s team is unmatched.',
    author: 'Hayley · Youth Fusion parent',
  },
];

const schedule = [
  { day: 'Monday', focus: 'Mini Movers · Youth Fusion · Company Conditioning' },
  { day: 'Wednesday', focus: 'Adult Groove Lab · Teen Contemporary' },
  { day: 'Friday', focus: 'Company Prep intensives + private coaching' },
  { day: 'Saturday', focus: 'Open masterclasses + guest choreographers' },
];

function App() {
  return (
    <div className="page">
      <header className="hero">
        <video autoPlay muted loop playsInline poster="/media/hero.jpg">
          <source src="/media/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-content">
          <p className="eyebrow">KB Studios · Tauranga</p>
          <h1>Movement school for dancers who crave cinematic energy without the ego.</h1>
          <p>
            Personalised training pathways, award-winning choreographers, and a waterfront studio that feels like home.
            From preschoolers to adult pros, KB Studios crafts unforgettable stage moments.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#classes">Explore classes</a>
            <a className="button ghost" href="#visit">Book a studio tour</a>
          </div>
        </div>
      </header>

      <section className="section" id="classes">
        <div>
          <p className="eyebrow">Classes</p>
          <h2>Programmes designed for every age + intention.</h2>
        </div>
        <div className="card-grid">
          {classes.map((danceClass) => (
            <article key={danceClass.title}>
              <h3>{danceClass.title}</h3>
              <p className="styles">{danceClass.styles}</p>
              <p>{danceClass.blurb}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="highlight">
        <div className="highlight-media">
          <img src="/media/studio.jpg" alt="KB Studios stage" />
        </div>
        <div className="highlight-copy">
          <p className="eyebrow">The KB difference</p>
          <h2>Layered training, boutique class sizes, and cinematic showcases.</h2>
          <ul>
            <li>Quarterly film projects so every dancer leaves with professional footage.</li>
            <li>Custom sound design + lighting for all studio shows.</li>
            <li>Wellness partnerships (physio, nutrition, Pilates) built into Company Prep packages.</li>
          </ul>
        </div>
      </section>

      <section className="section" id="faculty">
        <div>
          <p className="eyebrow">Faculty</p>
          <h2>Led by choreographers still working on set + stage.</h2>
        </div>
        <div className="instructor-grid">
          {instructors.map((coach) => (
            <article key={coach.name}>
              <img src={coach.image} alt={coach.name} />
              <div>
                <h3>{coach.name}</h3>
                <p className="role">{coach.role}</p>
                <p>{coach.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="schedule">
        <div>
          <p className="eyebrow">Weekly rhythm</p>
          <h2>Studios humming six days a week.</h2>
        </div>
        <div className="schedule">
          {schedule.map((slot) => (
            <article key={slot.day}>
              <h3>{slot.day}</h3>
              <p>{slot.focus}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section soft" id="testimonials">
        <div>
          <p className="eyebrow">Voices</p>
          <h2>Parents and dancers talk about the KB glow-up.</h2>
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
          <h2>Come see the studio, meet the team, and try a class on us.</h2>
          <p>Bayfair precinct · 24 The Strand · Tauranga</p>
        </div>
        <div className="cta-card">
          <a className="button primary" href="mailto:hello@kbstudios.co.nz?subject=KB%20Studios%20Tour">
            Book a studio tour
          </a>
          <p>Call: <a href="tel:+6475550199">+64 7 555 0199</a></p>
          <p>Instagram: <a href="https://instagram.com/kbstudiosnz">@kbstudiosnz</a></p>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} KB Studios — Tauranga.</p>
        <small>Imagery: Pexels (1820139, 1565982, 3329723, 3585046). Video: generated in-house.</small>
      </footer>
    </div>
  );
}

export default App;
