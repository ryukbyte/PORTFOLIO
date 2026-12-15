import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import CrystalFallback from './CrystalFallback';
import './crystal.css';

// The Three.js bundle is only downloaded when the crystal is actually needed.
const CrystalScene = lazy(() => import('./CrystalScene'));

function detectWebGL() {
    if (typeof window === 'undefined') return false;
    try {
        const c = document.createElement('canvas');
        const gl = c.getContext('webgl2') || c.getContext('webgl');
        const ok = Boolean(gl);
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
        return ok;
    } catch {
        return false;
    }
}

function pickQuality() {
    if (typeof window === 'undefined') return 'high';
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const small = window.innerWidth < 768;
    const weak = (navigator.hardwareConcurrency || 8) <= 4;
    const saveData = navigator.connection?.saveData;
    return coarse || small || weak || saveData ? 'low' : 'high';
}

function useReducedMotion() {
    const [reduced, setReduced] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const h = (e) => setReduced(e.matches);
        mq.addEventListener('change', h);
        return () => mq.removeEventListener('change', h);
    }, []);
    return reduced;
}

class CrystalErrorBoundary extends React.Component {
    state = { failed: false };
    static getDerivedStateFromError() {
        return { failed: true };
    }
    componentDidCatch(error) {
        console.warn('[HeroCrystal] 3D scene failed, using fallback:', error?.message);
        this.props.onFail?.();
    }
    render() {
        return this.state.failed ? null : this.props.children;
    }
}

export default function HeroCrystal({ className = '' }) {
    const wrapRef = useRef(null);
    const [webgl] = useState(detectWebGL);
    const [quality] = useState(pickQuality);
    const [failed, setFailed] = useState(false);
    const [ready, setReady] = useState(false);
    const [inView, setInView] = useState(true);
    const [tabVisible, setTabVisible] = useState(true);
    const reducedMotion = useReducedMotion();

    // Stop rendering when off-screen or when the tab is hidden
    useEffect(() => {
        const el = wrapRef.current;
        if (!el || !('IntersectionObserver' in window)) return undefined;
        const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.05 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        const h = () => setTabVisible(!document.hidden);
        document.addEventListener('visibilitychange', h);
        return () => document.removeEventListener('visibilitychange', h);
    }, []);

    const handleReady = useCallback(() => setReady(true), []);
    const handleFail = useCallback(() => setFailed(true), []);

    const use3D = webgl && !failed;

    return (
        <div
            ref={wrapRef}
            className={`hero-crystal ${reducedMotion ? 'is-reduced' : ''} ${className}`}
            aria-hidden="true"
        >
            <div className="hero-crystal__glow" />
            <div className="hero-crystal__floor" />

            {/* SVG shows if WebGL is unsupported, fails, or while the 3D chunk is loading */}
            {(!use3D || !ready) && (
                <div className={`hero-crystal__fallback ${use3D ? 'is-loading' : ''}`}>
                    <CrystalFallback />
                </div>
            )}

            {use3D && (
                <div className={`hero-crystal__stage ${ready ? 'is-ready' : ''}`}>
                    <CrystalErrorBoundary onFail={handleFail}>
                        <Suspense fallback={null}>
                            <CrystalScene
                                quality={quality}
                                reducedMotion={reducedMotion}
                                active={inView && tabVisible}
                                onReady={handleReady}
                                onFail={handleFail}
                            />
                        </Suspense>
                    </CrystalErrorBoundary>
                </div>
            )}
        </div>
    );
}