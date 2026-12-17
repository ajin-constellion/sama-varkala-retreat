import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE_OUT_EDITORIAL = [0.2, 0.7, 0.1, 1];

export function Reveal({ children, delay = 0, y = 24, className = '', ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 1.1,
        ease: EASE_OUT_EDITORIAL,
        delay,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({
  src,
  alt = '',
  className = '',
  style = {},
  offset = 24,
  delay = 0,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 1.1,
        ease: EASE_OUT_EDITORIAL,
        delay,
      }}
      className={`parallax-frame ${className}`}
      style={style}
    >
      <motion.div
        className="parallax-inner"
        style={{ y, scale: 1.08 }}
      >
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </motion.div>
    </motion.div>
  );
}
