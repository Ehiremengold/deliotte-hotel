import Veil from "@/components/Veil";
import Nav from "@/components/Nav";
import Effects from "@/components/Effects";

const BRAND = "Deliotte";

export default function Home() {
  return (
    <>
      <Veil />
      <Nav />
      <Effects />

      {/* ============ HERO ============ */}
      <header className="hero" id="top">
        <div className="hero__media" data-parallax="0.35">
          <img
            src="/images/valeriia.jpg"
            alt="Deliotte pool courtyard at dusk, palms reflected in still water"
          />
        </div>
        <div className="hero__scrim" aria-hidden="true" />
        <p className="hero__intro" data-reveal data-reveal-delay="1800">
          A quiet address for loud lives. Rent grand event halls, dine with
          private chefs, and sleep above the city — every detail tuned to
          serenity.
        </p>
        <div className="hero__mark">
          <h1 className="hero__word" aria-label={BRAND}>
            {BRAND.split("").map((c, i) => (
              <span
                key={i}
                className="w-char"
                aria-hidden="true"
                style={{ ["--i" as string]: i }}
              >
                {c}
              </span>
            ))}
          </h1>
          <p className="hero__tag" data-reveal data-reveal-delay="2000">
            Hotel &amp; Suites
          </p>
        </div>
        <a className="hero__scroll" href="#welcome" aria-label="Scroll to welcome section">
          <span>Scroll</span>
          <i aria-hidden="true"></i>
        </a>
      </header>

      <main>
        {/* ============ WELCOME ============ */}
        <section className="welcome" id="welcome">
          <div className="container">
            <p className="label" data-reveal>
              Welcome
            </p>
            <h2 className="heading-lg" data-reveal>
              Arrive. Exhale.
              <br />
              Belong.
            </h2>
            <p className="serif" data-reveal>
              Deliotte Hotel &amp; Suites was built on a simple conviction —
              that luxury is not noise, but stillness done beautifully. From
              the marble hush of the lobby to the last course of a
              chef&rsquo;s tasting menu, everything here moves at the pace of
              your breath.
            </p>
            <ul className="numlist" data-reveal>
              <li>
                <span className="numlist__no">01</span>
                <span className="numlist__t">Stay</span>
                <span className="numlist__d">Rooms &amp; signature suites</span>
              </li>
              <li>
                <span className="numlist__no">02</span>
                <span className="numlist__t">Dine</span>
                <span className="numlist__d">Fine dining &amp; private chefs</span>
              </li>
              <li>
                <span className="numlist__no">03</span>
                <span className="numlist__t">Celebrate</span>
                <span className="numlist__d">Event halls for hire</span>
              </li>
              <li>
                <span className="numlist__no">04</span>
                <span className="numlist__t">Unwind</span>
                <span className="numlist__d">Pools, spa &amp; serene gardens</span>
              </li>
            </ul>
            <div className="stats" data-reveal>
              <div className="stat">
                <span className="stat__n" data-count="212">
                  0
                </span>
                <span className="stat__l">Rooms &amp; suites</span>
              </div>
              <div className="stat">
                <span className="stat__n" data-count="6">
                  0
                </span>
                <span className="stat__l">Event halls</span>
              </div>
              <div className="stat">
                <span className="stat__n" data-count="14">
                  0
                </span>
                <span className="stat__l">Resident chefs</span>
              </div>
              <div className="stat">
                <span className="stat__n" data-count="24">
                  0
                </span>
                <span className="stat__l">Hour concierge</span>
              </div>
            </div>
          </div>
        </section>

        {/* ============ ROOMS BAND ============ */}
        <section className="band" id="rooms">
          <div className="band__media" data-parallax="0.25">
            <img
              src="/images/andraes.jpg"
              alt="King bed facing floor-to-ceiling windows over the evening city"
              loading="lazy"
            />
          </div>
          <div className="band__content">
            <p className="label label--light" data-reveal>
              Rooms &amp; Suites
            </p>
            <h2 className="band__heading" data-reveal>
              Rooms that hold
              <br />
              the horizon
            </h2>
          </div>
        </section>

        <section className="rooms">
          <div className="container">
            <p className="serif" data-reveal>
              Every room faces light. Choose a deluxe king above the
              boulevard, an executive suite wrapped in warm timber, or the
              ocean panorama — where the sea sets your evening table.
            </p>
            <div className="room-grid">
              <article className="room-card" data-reveal>
                <div className="room-card__img">
                  <img
                    src="/images/point3d.jpg"
                    alt="Deluxe king room with grey headboard and city view"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__body">
                  <h3>Deluxe King</h3>
                  <p>45 m&sup2; &middot; city view &middot; rainfall bath</p>
                  <span className="price">
                    From &#8358;350,000 <em>/ night</em>
                  </span>
                  <a className="btn-text" href="#reserve">
                    Reserve <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
              <article className="room-card" data-reveal data-reveal-delay="120">
                <div className="room-card__img">
                  <img
                    src="/images/dynamic.jpg"
                    alt="Executive suite lounge with amber lighting and skyline windows"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__body">
                  <h3>Executive Suite</h3>
                  <p>82 m&sup2; &middot; lounge &amp; study &middot; butler service</p>
                  <span className="price">
                    From &#8358;750,000 <em>/ night</em>
                  </span>
                  <a className="btn-text" href="#reserve">
                    Reserve <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
              <article className="room-card" data-reveal data-reveal-delay="240">
                <div className="room-card__img">
                  <img
                    src="/images/antonio.jpg"
                    alt="Ocean panorama suite with wine served by the balcony"
                    loading="lazy"
                  />
                </div>
                <div className="room-card__body">
                  <h3>Ocean Panorama</h3>
                  <p>96 m&sup2; &middot; private balcony &middot; infinity-edge view</p>
                  <span className="price">
                    From &#8358;1,200,000 <em>/ night</em>
                  </span>
                  <a className="btn-text" href="#reserve">
                    Reserve <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ DINING BAND ============ */}
        <section className="band" id="dining">
          <div className="band__media" data-parallax="0.25">
            <img
              src="/images/louis.jpg"
              alt="Waiter setting tables in the glass-walled harbour restaurant"
              loading="lazy"
            />
          </div>
          <div className="band__content">
            <p className="label label--light" data-reveal>
              Fine Dining
            </p>
            <h2 className="band__heading" data-reveal>
              Dinner is
              <br />a destination
            </h2>
          </div>
        </section>

        <section className="dining">
          <div className="container">
            <p className="serif" data-reveal>
              Harbourlight, our glass-walled restaurant, seats sixty beneath
              hand-turned timber lamps. Beyond it: premium meals delivered to
              your suite, and private chefs who cook at your table — for two,
              or for two hundred.
            </p>
            <div className="feature-grid">
              <article className="feature-card feature-card--mist" data-reveal>
                <div>
                  <p className="label">Private Chef</p>
                  <h3>
                    Your table,
                    <br />
                    your chef
                  </h3>
                  <p className="feature-card__copy">
                    Fourteen resident chefs. One is yours for the evening —
                    menu designed around you, cooked in front of you, plated
                    at your pace.
                  </p>
                </div>
                <a className="btn-text" href="#reserve">
                  Book a chef <span aria-hidden="true">&rarr;</span>
                </a>
                <span className="feature-card__mark" aria-hidden="true">
                  D
                </span>
              </article>
              <article
                className="feature-card feature-card--photo"
                data-reveal
                data-reveal-delay="140"
              >
                <img
                  src="/images/anna.jpg"
                  alt="Guest in a robe enjoying a slow in-suite morning"
                  loading="lazy"
                />
                <div className="feature-card__overlay">
                  <p className="label label--light">In-Suite Dining</p>
                  <h3>
                    Premium meals,
                    <br />
                    door to duvet
                  </h3>
                  <a className="btn-text btn-text--light" href="#reserve">
                    See the menu <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ============ EVENTS ============ */}
        <section className="events" id="events">
          <div className="container">
            <div className="events__grid">
              <div className="events__text">
                <p className="label" data-reveal>
                  Event Halls
                </p>
                <h2 className="heading-lg" data-reveal>
                  Six halls.
                  <br />
                  Every occasion.
                </h2>
                <p className="serif" data-reveal>
                  From an intimate signing ceremony to a nine-hundred-guest
                  gala, our halls are rented with everything included —
                  catering brigades, staging, light, and a dedicated events
                  director who answers on the first ring.
                </p>
                <ul className="numlist" data-reveal>
                  <li>
                    <span className="numlist__no">01</span>
                    <span className="numlist__t">The Grand Ballroom</span>
                    <span className="numlist__d">900 guests</span>
                  </li>
                  <li>
                    <span className="numlist__no">02</span>
                    <span className="numlist__t">Garden Pavilion</span>
                    <span className="numlist__d">350 guests</span>
                  </li>
                  <li>
                    <span className="numlist__no">03</span>
                    <span className="numlist__t">Harbour Hall</span>
                    <span className="numlist__d">220 guests</span>
                  </li>
                  <li>
                    <span className="numlist__no">04</span>
                    <span className="numlist__t">Boardroom Suites</span>
                    <span className="numlist__d">12&ndash;60 guests</span>
                  </li>
                </ul>
                <a className="btn-dark" href="#reserve" data-reveal>
                  Request a proposal <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
              <figure className="events__photo" data-reveal>
                <img
                  src="/images/saile.jpg"
                  alt="Silver chafing dishes and white florals on a banquet line"
                  loading="lazy"
                />
                <figcaption>Banquet service, The Grand Ballroom</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ============ SERENITY ============ */}
        <section className="serenity" id="serenity">
          <div className="container">
            <p className="label label--light" data-reveal>
              Serenity
            </p>
            <h2 className="heading-lg heading-lg--light" data-reveal>
              The quietest
              <br />
              hour of your year
            </h2>
            <p className="serif serif--light" data-reveal>
              Steam rooms scented with cedar. Robes warmed before you ask. A
              pool that holds the sunset a little longer than the sky does.
              This is the part of Deliotte guests describe last — because they
              never quite find the words.
            </p>
            <div className="serenity__grid">
              <figure className="serenity__card" data-reveal>
                <img
                  src="/images/grace.jpg"
                  alt="Two warm robes hanging beside an arched spa light"
                  loading="lazy"
                />
                <figcaption>The Spa &middot; Level 3</figcaption>
              </figure>
              <figure className="serenity__card" data-reveal data-reveal-delay="140">
                <img
                  src="/images/bilderboken.jpg"
                  alt="Poolside loungers at golden hour by the beach house"
                  loading="lazy"
                />
                <figcaption>Sunset Pool &amp; Deck</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ============ RESERVE BAND ============ */}
        <section className="band band--tall" id="reserve">
          <div className="band__media" data-parallax="0.2">
            <img
              src="/images/ayadi.jpg"
              alt="Resort villas nestled in green hills above the bay"
              loading="lazy"
            />
          </div>
          <div className="band__content band__content--center">
            <p className="label label--light" data-reveal>
              Reserve
            </p>
            <h2 className="band__heading" data-reveal>
              Your escape
              <br />
              begins here
            </h2>
            <div className="band__actions" data-reveal>
              <a className="btn-pill" href="mailto:stay@deliottehotel.com">
                Book your stay <span aria-hidden="true">&rarr;</span>
              </a>
              <a className="btn-text btn-text--light" href="tel:+2340000000000">
                Call the concierge <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <div className="container">
          <p className="footer__word">Deliotte</p>
          <div className="footer__cols">
            <div>
              <p className="footer__h">Visit</p>
              <p>
                1 Deliotte Boulevard
                <br />
                Victoria Island, Lagos
              </p>
            </div>
            <div>
              <p className="footer__h">Talk</p>
              <p>
                <a href="mailto:stay@deliottehotel.com">stay@deliottehotel.com</a>
                <br />
                <a href="tel:+2340000000000">+234 000 000 0000</a>
              </p>
            </div>
            <div>
              <p className="footer__h">Explore</p>
              <p>
                <a href="#rooms">Rooms</a> &middot; <a href="#dining">Dining</a>{" "}
                &middot; <a href="#events">Events</a> &middot;{" "}
                <a href="#serenity">Serenity</a>
              </p>
            </div>
          </div>
          <p className="footer__fine">
            &copy; 2026 Deliotte Hotel &amp; Suites. A demonstration experience.
          </p>
        </div>
      </footer>
    </>
  );
}
