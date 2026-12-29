import { BookButton } from "./shared";

// Wistia media ID of the sales video: the last part of its share link, e.g. "abc123xyz9"
// from https://acquirely.wistia.com/medias/abc123xyz9. While this is empty, a blank frame holds the space.
const WISTIA_ID = "q3vv9qkj73";

export default function VideoSlot() {
  return (
    <section className="vsl" data-position="video">
      <div className="wrap vsl-head">
        <h2><span className="grad">60% of this school's ad budget</span> was going to people who already knew it.</h2>
        <p className="lead">See how we found it, and the three changes we made.</p>
      </div>
      <div className="vsl-stage">
        <div className="wrap">
          <div className="vsl-frame">
            {WISTIA_ID ? (
              <iframe
                src={`https://fast.wistia.net/embed/iframe/${WISTIA_ID}?playerColor=4F46E5`}
                title="Acquirely video for private online schools"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <svg aria-hidden="true" width="92" height="92" viewBox="0 0 92 92">
                <circle cx="46" cy="46" r="46" fill="#fff" />
                <path d="M37 29v34l28-17z" fill="#4F46E5" />
              </svg>
            )}
          </div>
        </div>
      </div>
      <div className="vsl-cta">
        <BookButton className="large" />
      </div>
    </section>
  );
}
