import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import useMediaQuery from '../hooks/useMediaQuery';
import HeroFallback from './HeroFallback';

const BotanicalHeroScene = lazy(() => import('./BotanicalHeroScene'));

function checkWebGLSupport() {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
    );
  } catch {
    return false;
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroSceneWrapper() {
  const wrapperRef = useRef(null);
  const [hasWebGL] = useState(checkWebGLSupport);
  const [inView, setInView] = useState(true);
  const [docHidden, setDocHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  const isSmallViewport = useMediaQuery('(max-width: 768px)');
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;

  const quality = isSmallViewport || lowCores ? 'low' : 'high';

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setDocHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const paused = !inView || docHidden;

  return (
    <div
      ref={wrapperRef}
      role="img"
      aria-label="Interactive 3D botanical and rose quartz sculpture"
      className="hero__scene-stage"
    >
      {hasWebGL ? (
        <SceneErrorBoundary fallback={<HeroFallback />}>
          <Suspense fallback={<HeroFallback />}>
            <BotanicalHeroScene quality={quality} paused={paused} />
          </Suspense>
        </SceneErrorBoundary>
      ) : (
        <HeroFallback />
      )}
    </div>
  );
}
