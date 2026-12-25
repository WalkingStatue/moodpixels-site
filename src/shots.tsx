export type Shot =
  | 'today-calm' | 'today-happy' | 'today-love' | 'today-sleepy' | 'today-anxious' | 'today-sad'
  | 'year' | 'insights' | 'letters';

/**
 * Real screenshots of the app, taken on a phone with a made-up journal.
 * Each one exists as `public/shots/<name>-light.webp` and `<name>-dark.webp`.
 */
/** The app's screen in a phone. CSS shows the light or the dark picture, like the icon in `Brand`. */
export function Phone({ shot, alt, eager = false }: { shot: Shot; alt: string; eager?: boolean }) {
  return (
    <div className="phone">
      <div className="phone-screen" role="img" aria-label={alt}>
        {(['light', 'dark'] as const).map((scheme) => (
          <img
            key={scheme}
            className={`only-${scheme}`}
            src={`/shots/${shot}-${scheme}.webp`}
            alt=""
            width={720}
            height={1600}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        ))}
      </div>
    </div>
  );
}

/** A home screen widget, cut out of a real screenshot. */
export function Widget({ name, alt }: { name: 'year' | 'quicklog'; alt: string }) {
  return (
    <div className="widget" role="img" aria-label={alt}>
      {(['light', 'dark'] as const).map((scheme) => (
        <img
          key={scheme}
          className={`only-${scheme}`}
          src={`/shots/widget-${name}-${scheme}.webp`}
          alt=""
          width={960}
          height={449}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}
