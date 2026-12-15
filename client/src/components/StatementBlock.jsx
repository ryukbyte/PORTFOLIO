import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { site } from '../content/siteContent';
import useReducedMotion from '../hooks/useReducedMotion';
import GlassPanel from './ui/GlassPanel';
import './StatementBlock.css';

function StatementWord({ word, index, total, progress }) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.28);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span className="statement-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  );
}

export default function StatementBlock() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const words = useMemo(() => site.hero.statement.split(' '), []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.55'],
  });

  return (
    <section
      id="statement"
      ref={containerRef}
      className="statement-section"
      aria-label="Design philosophy statement"
    >
      <GlassPanel className="statement-panel">
        <p className="eyebrow-label statement-eyebrow">00 / MANIFESTO</p>
        <p className="statement-copy">
          {prefersReducedMotion
            ? site.hero.statement
            : words.map((word, index) => (
                <StatementWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={words.length}
                  progress={scrollYProgress}
                />
              ))}
        </p>
      </GlassPanel>
    </section>
  );
}
