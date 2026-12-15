import React from 'react';

/**
 * Vector crystal used when WebGL is unavailable (or while the 3D chunk loads).
 * Drawn as faceted SVG geometry – not the reference photo.
 */
export default function CrystalFallback() {
    return (
        <svg
            className="crystal-fallback"
            viewBox="0 0 200 410"
            xmlns="http://www.w3.org/2000/svg"
            focusable="false"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="cf-l" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#5fe06a" />
                    <stop offset="1" stopColor="#0b8a2c" />
                </linearGradient>
                <linearGradient id="cf-r" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2fc24a" />
                    <stop offset="1" stopColor="#065a1d" />
                </linearGradient>
                <linearGradient id="cf-bl" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#2aa83f" />
                    <stop offset="1" stopColor="#0a6a24" />
                </linearGradient>
                <linearGradient id="cf-br" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#1c8a33" />
                    <stop offset="1" stopColor="#043f14" />
                </linearGradient>
                <linearGradient id="cf-core" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#e9ff58" />
                    <stop offset="1" stopColor="#8fd11a" />
                </linearGradient>
            </defs>

            {/* outer shell: 4 facets */}
            <polygon points="100,8 22,205 100,205" fill="url(#cf-l)" />
            <polygon points="100,8 178,205 100,205" fill="url(#cf-r)" />
            <polygon points="22,205 100,402 100,205" fill="url(#cf-bl)" />
            <polygon points="178,205 100,402 100,205" fill="url(#cf-br)" />

            {/* inner pyramids */}
            <polygon points="100,70 70,200 130,200" fill="url(#cf-core)" opacity="0.92" />
            <polygon points="100,340 72,212 128,212" fill="url(#cf-core)" opacity="0.8" />
            {/* central belt */}
            <polygon points="62,186 138,186 146,224 54,224" fill="#d7f43a" opacity="0.95" />
            <rect x="58" y="176" width="84" height="7" fill="#27c447" opacity="0.9" />
            <rect x="58" y="227" width="84" height="7" fill="#27c447" opacity="0.9" />

            {/* glass highlights */}
            <polygon points="100,8 92,40 40,175 22,205" fill="#ffffff" opacity="0.14" />
            <polygon points="100,8 106,60 150,170 178,205" fill="#ffffff" opacity="0.07" />
            <polyline points="100,8 22,205 100,402 178,205 100,8" fill="none" stroke="#d9ffb0" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
    );
}