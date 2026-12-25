import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MoodFace, type EmotionName, type FaceStyle } from './moodface';
import { Phone, Widget, type Shot } from './shots';
import { androidPreview, supportEmail } from './site';
import { FAQ } from './content';

/**
 * The moods that can light the page. The hue and strength of each light live in
 * styles.css under `[data-mood]`, so the page is lit before JavaScript runs.
 */
const MOODS: { id: string; label: string; emotion: EmotionName; shot: Shot }[] = [
  { id: 'calm', label: 'Calm', emotion: 'calm', shot: 'today-calm' },
  { id: 'happy', label: 'Happy', emotion: 'happy', shot: 'today-happy' },
  { id: 'love', label: 'In love', emotion: 'inLove', shot: 'today-love' },
  { id: 'sleepy', label: 'Sleepy', emotion: 'sleepy', shot: 'today-sleepy' },
  { id: 'anxious', label: 'Anxious', emotion: 'anxious', shot: 'today-anxious' },
  { id: 'sad', label: 'Sad', emotion: 'sad', shot: 'today-sad' },
];

const WORLDS: { name: string; style: FaceStyle }[] = [
  { name: 'Arcade', style: 'pixel' },
  { name: 'Paper', style: 'origami' },
  { name: 'Garden', style: 'bloom' },
  { name: 'Sketchbook', style: 'doodle' },
  { name: 'Robot', style: 'bot' },
];
const WORLD_FACES: EmotionName[] = ['happy', 'calm', 'sad'];

function JoinButton() {
  return (
    <a className="button" href={androidPreview} target="_blank" rel="noreferrer">
      Join the Android preview
    </a>
  );
}

function Hero({ mood, onMood }: { mood: (typeof MOODS)[number]; onMood: (id: string) => void }) {
  return (
    <section className="hero">
      <div className="shell hero-inner">
        <div className="hero-copy">
          <h1>How was today?</h1>
          <div className="moods" role="group" aria-label="Pick a mood">
            {MOODS.map((m) => (
              <button key={m.id} type="button" aria-pressed={m.id === mood.id} onClick={() => onMood(m.id)}>
                <MoodFace emotion={m.emotion} size={56} />
                <span>{m.label}</span>
              </button>
            ))}
          </div>
          <p className="lede">
            MoodPixels is a private mood journal. Tap how you felt and the day takes that color. Do it for a
            year, and you can see the whole year at once.
          </p>
          <JoinButton />
          <p className="small">Free. No account. Works offline.</p>
        </div>
        <Phone shot={mood.shot} alt={`The Today screen in MoodPixels on a ${mood.label.toLowerCase()} day`} eager />
        <p className="sr-only" role="status">{`The page is now lit by ${mood.label}.`}</p>
      </div>
    </section>
  );
}

export function Home() {
  const [id, setId] = useState('calm');
  const mood = MOODS.find((m) => m.id === id) ?? MOODS[0];

  useEffect(() => {
    document.documentElement.dataset.mood = id;
    return () => {
      delete document.documentElement.dataset.mood;
    };
  }, [id]);

  return (
    <main id="main-content">
      <Hero mood={mood} onMood={setId} />

      <section id="features" className="section shell split">
        <div className="split-copy">
          <h2>Your year, one color a day</h2>
          <p>
            Every square is a day. Good weeks, hard months and the slow climb back all show up, without you
            having to write a word.
          </p>
          <p>A day can hold more than one feeling. The main one leads, and the others share the square.</p>
        </div>
        <Phone shot="year" alt="A full year of moods in the MoodPixels calendar" />
      </section>

      <section className="section shell split flip">
        <div className="split-copy">
          <h2>See what your better days have in common</h2>
          <p>
            Insights shows how your weeks lean and how often each mood visits. Tag a day with whatever was in
            it, and with MoodPixels Plus, coming soon, you can see which tags turn up on your better days.
          </p>
          <p>It only describes what you logged. It never tells you how to feel.</p>
        </div>
        <Phone shot="insights" alt="The Insights screen showing mood patterns and tags" />
      </section>

      <section className="section shell split">
        <div className="split-copy">
          <h2>Write to yourself on a hard day</h2>
          <p>
            Seal a letter now and choose when it opens: in a few months, on a good day, or when a hard day
            comes. The app keeps it closed until then.
          </p>
        </div>
        <Phone shot="letters" alt="A sealed letter waiting in MoodPixels" />
      </section>

      <section className="section shell split flip">
        <div className="split-copy">
          <h2>Keep it on your home screen</h2>
          <p>
            See your year each time you unlock your phone, or tap a face to open today’s check-in with that
            mood picked. Nothing is saved until you say so.
          </p>
          <p>With app lock on, widgets hide your moods unless you allow them.</p>
        </div>
        <div className="widgets">
          <Widget name="quicklog" alt="The quick log widget, with five faces to tap" />
          <Widget name="year" alt="The year widget, showing 341 colored days" />
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2>Pick a different world</h2>
          <p className="band-lede">
            Each world redraws the faces, the days and the scenery. Your colors stay yours. Worlds are coming
            with MoodPixels Plus.
          </p>
          <ul className="worlds">
            {WORLDS.map((w) => (
              <li key={w.name}>
                <div aria-hidden="true">
                  {WORLD_FACES.map((e) => (
                    <MoodFace key={e} emotion={e} size={64} faceStyle={w.style} />
                  ))}
                </div>
                <h3>{w.name}</h3>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="privacy" className="section shell privacy">
        <h2>Nobody else can read it. Not even us.</h2>
        <dl>
          <div>
            <dt>It stays on your phone</dt>
            <dd>There is no account and no server holding your journal. It works in airplane mode.</dd>
          </div>
          <div>
            <dt>Nothing is watching</dt>
            <dd>No ads, no analytics and no trackers, in the app or on this page.</dd>
          </div>
          <div>
            <dt>You can lock it</dt>
            <dd>Use your fingerprint, face or phone screen lock, handled by Android itself.</dd>
          </div>
          <div>
            <dt>Backups are yours</dt>
            <dd>Save a copy wherever you like, and add a passphrase to encrypt it first.</dd>
          </div>
        </dl>
        <a className="text-link" href="/privacy/">
          Read the privacy policy <ArrowRight size={17} aria-hidden="true" />
        </a>
      </section>

      <section id="faq" className="section shell faq-section">
        <div className="faq-intro">
          <h2>Questions</h2>
          <p>
            Something else? <a className="inline-link" href="/support/">Ask us</a>
          </p>
        </div>
        <div className="faq-list">
          {FAQ.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <span aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="shell">
          <h2>Start with today</h2>
          <JoinButton />
          <p className="small">
            Android only, for adults 18 and over. Questions? <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          </p>
        </div>
        {/* The app icon's face, rising from the bottom of the page. */}
        <svg className="cta-face" viewBox="0 0 100 62" aria-hidden="true">
          <circle className="cta-halo" cx="50" cy="62" r="60" />
          <circle className="cta-sun" cx="50" cy="62" r="48" />
          <g fill="none" stroke="#33203A" strokeLinecap="round" transform="translate(50 45)">
            <path d="M-18.5 -6Q-13 0 -7.5 -6M7.5 -6Q13 0 18.5 -6" strokeWidth="4.2" />
            <path d="M-8 9Q0 16.5 8 9" strokeWidth="4.8" />
          </g>
        </svg>
      </section>
    </main>
  );
}
