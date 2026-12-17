import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { HERO_SLIDES } from '../data/content';

function HeroSlide({ slide, index, totalSlides, scrollYProgress, isActive }) {
  const videoRef = useRef(null);

  // Each slide occupies a segment of the 550vh scroll range
  const step = 1 / totalSlides;
  const start = index * step;
  const revealEnd = start + step * 0.55;
  const exitStart = start + step * 0.85;
  const end = Math.min(1, (index + 1) * step + 0.08);

  // Circular clip-path reveal for slides 2..5
  const clipRadius = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.06), revealEnd],
    [0, 150]
  );
  const clipPath = useTransform(
    clipRadius,
    (r) => `circle(${r}% at ${slide.origin})`
  );

  // Subtle continuous zoom-in across the slide's active window
  const mediaScale = useTransform(
    scrollYProgress,
    [Math.max(0, start - 0.06), end],
    [1.04, 1.38]
  );

  // Caption fade & vertical float
  const captionOpacity =
    index === 0
      ? useTransform(scrollYProgress, [0, step * 0.65, step * 0.95], [1, 1, 0])
      : index === totalSlides - 1
        ? useTransform(
            scrollYProgress,
            [start - 0.02, revealEnd, 1],
            [0, 1, 1]
          )
        : useTransform(
            scrollYProgress,
            [start - 0.02, revealEnd, exitStart, end],
            [0, 1, 1, 0]
          );

  const captionY =
    index === 0
      ? useTransform(scrollYProgress, [0, step * 0.95], [0, -14])
      : useTransform(
          scrollYProgress,
          [start - 0.02, revealEnd, end],
          [24, 0, -14]
        );

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isActive) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isActive]);

  return (
    <motion.div
      className="hero-slide-layer"
      style={{
        zIndex: index + 1,
        clipPath: index === 0 ? 'none' : clipPath,
      }}
    >
      <motion.div
        className="hero-slide-media-wrap"
        style={{
          scale: mediaScale,
          transformOrigin: slide.origin,
        }}
      >
        <img
          src={slide.image}
          alt={slide.headline}
          className="hero-slide-img"
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          decoding="async"
        />
        {slide.video && (
          <video
            ref={videoRef}
            src={slide.video}
            muted
            loop
            playsInline
            autoPlay={index === 0}
            preload="auto"
            className="hero-slide-video"
            style={{ opacity: isActive ? 1 : 0 }}
          />
        )}
      </motion.div>

      <div className="hero-vignette" />

      <motion.div
        className="hero-caption"
        style={{
          opacity: captionOpacity,
          y: captionY,
        }}
      >
        <p className="hero-eyebrow">{slide.eyebrow}</p>
        <h1 className="hero-headline">{slide.headline}</h1>
      </motion.div>
    </motion.div>
  );
}

export function StickyHero() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [0.85, 0]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(
      HERO_SLIDES.length - 1,
      Math.max(0, Math.floor(latest * HERO_SLIDES.length))
    );
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  return (
    <section
      id="top"
      ref={containerRef}
      className="hero-scroll-container"
      aria-label="Sama Varkala Retreat arrival story"
    >
      <div className="hero-sticky-viewport">
        {HERO_SLIDES.map((slide, index) => (
          <HeroSlide
            key={slide.id}
            slide={slide}
            index={index}
            totalSlides={HERO_SLIDES.length}
            scrollYProgress={scrollYProgress}
            isActive={activeIndex === index}
          />
        ))}

        <motion.div
          className="hero-scroll-hint"
          style={{ opacity: hintOpacity }}
        >
          Scroll to arrive
        </motion.div>
      </div>
    </section>
  );
}
