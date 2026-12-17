import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GALLERY_IMAGES, MEDIA, ROOMS } from '../data/content';
import { ParallaxImage, Reveal } from './MotionPrimitives';

export function HouseSection() {
  return (
    <section className="section-house">
      <div className="house-left">
        <Reveal>
          <p className="eyebrow-dark">The retreat</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="lead-editorial">
            Carved into Varkala’s red laterite cliff, rebuilt stone by stone.
            Nine rooms available to book, each with the Arabian Sea in its
            window and nothing to do but watch the tide shift.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="body-dark house-body">
            Mornings start with spiced chai, ripe mango, and warm appams on your
            veranda. Afternoons belong to the quiet cove below the cliff.
            Evenings end at one long table under the coconut palms, with
            whatever the vallam boats brought in at dusk.
          </p>
        </Reveal>
      </div>

      <div className="house-right">
        <ParallaxImage
          src={MEDIA.housePortrait}
          alt="Laterite stone veranda and coconut palms at Sama Varkala Retreat"
          className="house-img-frame"
        />
      </div>
    </section>
  );
}

export function RoomsSection({ onBookRoom, bookedRooms = {} }) {
  return (
    <section id="rooms" className="section-rooms">
      <div className="rooms-header">
        <Reveal className="rooms-heading">
          <h2 className="display-h2 display-h2--dark">
            Nine rooms that open onto the water
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="rooms-subcopy">
          <p className="body-dark">
            Nine rooms available to book. Every stay includes breakfast on your
            veranda and a seat at the evening table.
          </p>
        </Reveal>
      </div>

      <div className="rooms-grid">
        {ROOMS.map((room, index) => {
          const bookingRef = bookedRooms[room.id];
          return (
            <article
              key={room.id}
              className={`room-card ${room.cardClass}`}
            >
              <div
                className="room-img-trigger"
                onClick={() => onBookRoom(room.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onBookRoom(room.id);
                  }
                }}
                aria-label={`Book ${room.title}`}
              >
                <ParallaxImage
                  src={room.image}
                  alt={room.title}
                  className={room.imgClass}
                  delay={(index % 3) * 0.08}
                />
              </div>
              <Reveal delay={(index % 3) * 0.08 + 0.08} className="room-meta">
                <div className="room-title-row">
                  <h3 className="room-title">
                    <span className="room-num">{room.number}</span> {room.title}
                  </h3>
                  <span className="italic-accent">{room.price}</span>
                </div>
                <p className="eyebrow-dark">{room.specs}</p>
                <p className="room-desc">{room.description}</p>
                <div className="room-footer-row">
                  <button
                    type="button"
                    className="room-book-link"
                    onClick={() => onBookRoom(room.id)}
                  >
                    {bookingRef ? `Requested (${bookingRef})` : 'Book this room →'}
                  </button>
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function PoolBanner() {
  return (
    <section className="section-pool">
      <div className="pool-bg-wrap">
        <ParallaxImage
          src={MEDIA.poolBanner}
          alt="The cliff pool carved into red laterite rock at blue hour in Varkala"
          style={{ height: '100%', borderRadius: 0 }}
          offset={28}
        />
      </div>
      <div className="pool-overlay" />
      <div className="pool-content">
        <Reveal>
          <p className="eyebrow-light">The cliff pool, at blue hour</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display-h2 display-h2--light">
            Carved into the red rock, it holds the last light over the Arabian
            Sea.
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

export function EveningTableSection() {
  return (
    <section id="table" className="section-table">
      <div className="table-left">
        <ParallaxImage
          src={MEDIA.eveningTable}
          alt="One long table under the coconut palms at Sama Varkala Retreat"
          className="table-img-frame"
        />
      </div>

      <div className="table-right">
        <Reveal>
          <p className="eyebrow-dark">The evening table</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="display-h2 display-h2--dark">
            One long table, under the palms
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="body-dark">
            No menu, no rush. Our cook walks down to Papanasham beach at five
            and comes back with the evening catch. Guests gather as the brass
            lamps are lit one by one, and nobody checks the time.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="table-tonight">
          <p className="eyebrow-dark">Tonight</p>
          <p className="italic-accent">
            Charred pearl spot, curry leaf, coconut &amp; tamarind
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function SeaSection() {
  return (
    <section id="sea" className="section-sea">
      <div className="sea-header">
        <Reveal className="sea-heading">
          <h2 className="display-h2 display-h2--light">
            The sea, by vallam or by steam
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="sea-subcopy">
          <p className="body-light">
            Two ways to spend a Varkala afternoon. Both end with a swim.
          </p>
        </Reveal>
      </div>

      <div className="sea-grid">
        <div className="sea-col-left">
          <ParallaxImage
            src={MEDIA.coveBoat}
            alt="Traditional wooden Kerala vallam boat in a quiet Varkala cove"
            className="sea-img-left"
          />
          <Reveal delay={0.08}>
            <h3 className="sea-card-title">The cove boat</h3>
          </Reveal>
          <Reveal delay={0.14} className="sea-body-left">
            <p className="body-light">
              A wooden vallam leaves the shore after breakfast and brings you to
              a quiet cove beneath the cliffs. Lunch comes wrapped in banana
              leaf.
            </p>
          </Reveal>
        </div>

        <div className="sea-col-right">
          <ParallaxImage
            src={MEDIA.steamRoom}
            alt="Ayurvedic lime-plaster steam room with copper uruli bowl"
            className="sea-img-right"
            delay={0.08}
          />
          <Reveal delay={0.12}>
            <h3 className="sea-card-title">The steam room</h3>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="body-light">
              A dome of lime plaster, warm herbal steam, jasmine in a copper
              uruli, and monsoon-cooled stone underfoot.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="section-gallery">
      <Reveal className="gallery-heading">
        <h2 className="display-h2 display-h2--dark">Small things, slow days</h2>
      </Reveal>

      <div className="gallery-triptych">
        {GALLERY_IMAGES.map((item, idx) => (
          <div key={item.id} className={item.colClass}>
            <ParallaxImage
              src={item.src}
              alt={item.alt}
              className={item.imgClass}
              delay={idx * 0.08}
              offset={22}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export function BottomCtaSection({ onReserveClick }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section id="reserve" ref={ref} className="section-cta">
      <motion.div className="cta-bg-wrap" style={{ y, scale: 1.08 }}>
        <img
          src={MEDIA.ctaPoster}
          alt="Sama Varkala Retreat illuminated at night above the Arabian Sea"
          loading="lazy"
          decoding="async"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </motion.div>
      <div className="cta-overlay" />

      <div className="cta-content">
        <Reveal>
          <p className="eyebrow-light">
            Open October to May · nine rooms available to book
          </p>
        </Reveal>
        <Reveal delay={0.08} className="cta-heading">
          <h2 className="display-h2 display-h2--light">
            Come for three nights. Stay for the monsoon light.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <button
            type="button"
            className="pill-cta pill-cta--lg"
            onClick={onReserveClick}
          >
            Check availability
          </button>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="section-footer">
      <div className="footer-left">
        <Reveal>
          <p className="footer-wordmark">Sama Varkala Retreat</p>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow-dark">
            North Cliff Road, above Papanasham Beach · Varkala, Kerala
          </p>
        </Reveal>
      </div>

      <div className="footer-right">
        <Reveal delay={0.08}>
          <a
            href="mailto:hello@samavarkala.com"
            className="eyebrow-dark footer-link"
          >
            hello@samavarkala.com
          </a>
        </Reveal>
        <Reveal delay={0.16}>
          <a
            href="https://www.instagram.com/samavarkalaretreat/"
            target="_blank"
            rel="noopener noreferrer"
            className="eyebrow-dark footer-link"
          >
            Instagram
          </a>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="eyebrow-dark">Nine rooms · Varkala</p>
        </Reveal>
      </div>
    </footer>
  );
}
