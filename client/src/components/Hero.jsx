
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { site } from '../content/siteContent';
import useReducedMotion from '../hooks/useReducedMotion';
import useScrollToSection from '../hooks/useScrollToSection';
import HeroCrystal from './crystal/HeroCrystal';
import './Hero.css';

const EASE_OUT = [0.22, 1, 0.36, 1];

export default function Hero() {
    const prefersReducedMotion = useReducedMotion();
    const scrollToSection = useScrollToSection();

    const isNamePrimary = site.hero.primary === 'name';
    const eyebrowText = isNamePrimary ? site.hero.headline.join(' ') : site.name;
    const headingLines = isNamePrimary ? [site.name] : site.hero.headline;

    const anim = (delay = 0) =>
        prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 18 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.7, delay, ease: EASE_OUT },
            };

    const handleScrollCue = (event) => {
        event.preventDefault();
        scrollToSection('statement');
    };

    return (
        <section id="home" className="hero-section" aria-labelledby="hero-heading">

            {/* Original background grid */}
            <div className="hero__grid-lines" aria-hidden="true">
                <div className="hero__grid-col" />
                <div className="hero__grid-col" />
                <div className="hero__grid-col" />
                <div className="hero__grid-col" />
            </div>

            {/* New two-column hero layout */}
            <div className="hero-split">

                {/* Original portfolio content */}
                <div className="hero__copy">

                    <motion.p className="hero__eyebrow" {...anim(0)}>
                        {eyebrowText}
                    </motion.p>

                    <h1 id="hero-heading" className="hero__title">
                        {headingLines.map((line, index) => (
                            <motion.span
                                key={line}
                                className="hero__title-line"
                                {...anim(0.08 * (index + 1))}
                            >
                                {line}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p className="hero__intro" {...anim(0.24)}>
                        {site.hero.intro}
                    </motion.p>

                    <motion.div className="hero__threads" {...anim(0.32)}>
                        <ul
                            className="hero__threads-list"
                            aria-label="Core disciplines"
                        >
                            {site.hero.threads.map((thread) => (
                                <li key={thread.num} className="hero__thread-item">
                                    <span className="hero__thread-num">
                                        {thread.num}
                                    </span>

                                    <span
                                        className="hero__thread-sep"
                                        aria-hidden="true"
                                    >
                                        /
                                    </span>

                                    <span>{thread.label}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div {...anim(0.4)}>
                        <a
                            href="#statement"
                            onClick={handleScrollCue}
                            className="glass-pill hero__scroll-cue"
                        >
                            <span>Scroll</span>
                            <ArrowDown
                                size={14}
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                        </a>
                    </motion.div>

                </div>

                {/* New emerald 3D crystal */}
                <motion.div className="hero__visual" {...anim(0.16)}>
                    <HeroCrystal />
                </motion.div>

            </div>
        </section>
    );
}
