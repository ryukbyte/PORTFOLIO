import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import './FloatingBotanicals.css';

const BOTANICAL_BG_PATH = '/media/site/background/botanical-bg.webp';

export default function FloatingBotanicals() {
  const [hasPhoto, setHasPhoto] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const parallaxSoft = useTransform(scrollY, [0, 2400], [0, prefersReducedMotion ? 0 : -28]);
  const parallaxMedium = useTransform(scrollY, [0, 2400], [0, prefersReducedMotion ? 0 : -40]);
  const parallaxCounter = useTransform(scrollY, [0, 2400], [0, prefersReducedMotion ? 0 : 24]);

  useEffect(() => {
    let active = true;

    fetch(BOTANICAL_BG_PATH, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (!res.ok || !type.startsWith('image/')) return;
        const probe = new Image();
        probe.onload = () => {
          if (active && probe.naturalWidth > 0) {
            setHasPhoto(true);
          }
        };
        probe.src = BOTANICAL_BG_PATH;
      })
      .catch(() => {
        // Optional background photo absent — procedural botanical layers remain active
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bio-backdrop" aria-hidden="true">
      {hasPhoto && (
        <img
          src={BOTANICAL_BG_PATH}
          alt=""
          className="bio-backdrop__photo"
        />
      )}

      {/* Soft-focus green calla-lily / botanical leaf clusters */}
      <motion.div
        className="botanical-layer botanical-layer--leaf-top"
        style={{ y: parallaxSoft }}
      >
        <svg viewBox="0 0 600 600" fill="none" className="botanical-svg">
          <path
            d="M110 490 C40 330, 85 130, 290 55 C450 -4, 555 125, 495 295 C435 465, 210 560, 110 490 Z"
            fill="var(--leaf-300)"
          />
        </svg>
      </motion.div>

      {/* Deeper stem rising from bottom centre (Reference 1) */}
      <motion.div
        className="botanical-layer botanical-layer--stem-center"
        style={{ y: parallaxMedium }}
      >
        <svg viewBox="0 0 520 720" fill="none" className="botanical-svg">
          <path
            d="M235 720 C215 560, 175 410, 220 245 C255 115, 345 45, 375 25 C395 150, 340 315, 315 470 C295 585, 310 660, 325 720 Z"
            fill="var(--leaf-600)"
          />
        </svg>
      </motion.div>

      {/* Diagonal motion-blurred leaf streaks (Reference 2) */}
      <motion.div
        className="botanical-layer botanical-layer--streak-1"
        style={{ y: parallaxCounter }}
      >
        <svg viewBox="0 0 800 320" fill="none" className="botanical-svg">
          <ellipse cx="400" cy="160" rx="360" ry="72" fill="var(--leaf-400)" />
        </svg>
      </motion.div>

      <motion.div
        className="botanical-layer botanical-layer--streak-2 botanical-layer--desktop"
        style={{ y: parallaxSoft }}
      >
        <svg viewBox="0 0 840 340" fill="none" className="botanical-svg">
          <ellipse cx="420" cy="170" rx="390" ry="86" fill="var(--leaf-500)" />
        </svg>
      </motion.div>

      <motion.div
        className="botanical-layer botanical-layer--leaf-right botanical-layer--desktop"
        style={{ y: parallaxMedium }}
      >
        <svg viewBox="0 0 540 540" fill="none" className="botanical-svg">
          <path
            d="M80 420 C20 265, 135 80, 315 55 C455 35, 515 190, 445 340 C375 490, 145 520, 80 420 Z"
            fill="var(--leaf-500)"
          />
        </svg>
      </motion.div>

      <motion.div
        className="botanical-layer botanical-layer--leaf-bottom-left botanical-layer--desktop"
        style={{ y: parallaxCounter }}
      >
        <svg viewBox="0 0 480 480" fill="none" className="botanical-svg">
          <path
            d="M65 385 C25 235, 120 75, 275 55 C405 40, 445 185, 375 315 C305 445, 115 470, 65 385 Z"
            fill="var(--leaf-300)"
          />
        </svg>
      </motion.div>

      {/* Soft rose atmospheric blooms */}
      <motion.div
        className="botanical-layer botanical-layer--rose-1"
        style={{ y: parallaxSoft }}
      >
        <div className="botanical-rose-orb" />
      </motion.div>

      <motion.div
        className="botanical-layer botanical-layer--rose-2 botanical-layer--desktop"
        style={{ y: parallaxCounter }}
      >
        <div className="botanical-rose-orb" />
      </motion.div>

      {/* Subtle tactile grain */}
      <div className="bio-backdrop__grain" />
    </div>
  );
}
