import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/*  Proportions measured from the reference: ~1 : 2.05 (width : height) */
/* ------------------------------------------------------------------ */
const HALF_H = 1.5; // apex-to-centre
const HALF_W = 0.72; // centre-to-equator-corner
const QUARTER = Math.PI / 4;

const EMERALD = '#12b53c';
const EMERALD_DEEP = '#046b22';
const LIME = '#c4f01a';
const LIME_HOT = '#e6ff4d';

/* Fresnel rim glow: glassy facets glow where they turn away from the camera */
const rimVertex = /* glsl */ `
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormalV = normalize(normalMatrix * normal);
    vViewDir = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;
const rimFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uPower;
  uniform float uIntensity;
  varying vec3 vNormalV;
  varying vec3 vViewDir;
  void main() {
    float f = 1.0 - abs(dot(normalize(vNormalV), normalize(vViewDir)));
    float a = pow(f, uPower) * uIntensity;
    gl_FragColor = vec4(uColor * a, a);
  }
`;

function usePointerTarget() {
    // Page-wide normalised pointer (-1..1). Works over text, so the crystal
    // reacts wherever the cursor is, while the canvas itself never blocks clicks.
    const target = useRef({ x: 0, y: 0 });
    useEffect(() => {
        const move = (e) => {
            target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
            target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
        };
        const reset = () => {
            target.current.x = 0;
            target.current.y = 0;
        };
        window.addEventListener('pointermove', move, { passive: true });
        window.addEventListener('pointercancel', reset);
        const up = (e) => e.pointerType !== 'mouse' && reset();
        window.addEventListener('pointerup', up);
        document.addEventListener('pointerleave', reset);
        window.addEventListener('blur', reset);
        return () => {
            window.removeEventListener('pointermove', move);
            window.removeEventListener('pointercancel', reset);
            window.removeEventListener('pointerup', up);
            document.removeEventListener('pointerleave', reset);
            window.removeEventListener('blur', reset);
        };
    }, []);
    return target;
}

function Crystal({ quality, reducedMotion, onReady }) {
    const root = useRef(); // float + parallax tilt
    const spin = useRef(); // vertical-axis rotation
    const inner = useRef(); // counter-parallax for depth
    const glowLight = useRef();
    const pointer = usePointerTarget();
    const smooth = useRef({ x: 0, y: 0 });
    const angle = useRef(0.6);
    const readySent = useRef(false);
    const low = quality === 'low';

    const rimUniforms = useMemo(
        () => ({
            uColor: { value: new THREE.Color(LIME) },
            uPower: { value: 2.4 },
            uIntensity: { value: 1.1 },
        }),
        []
    );

    useFrame((state, delta) => {
        const dt = Math.min(delta, 0.05);
        const t = state.clock.elapsedTime;

        // eased pointer (frame-rate independent)
        const k = 1 - Math.exp(-dt * 3.2);
        smooth.current.x += (pointer.current.x - smooth.current.x) * k;
        smooth.current.y += (pointer.current.y - smooth.current.y) * k;
        const px = reducedMotion ? 0 : smooth.current.x;
        const py = reducedMotion ? 0 : smooth.current.y;

        if (!reducedMotion) angle.current += dt * 0.32; // ~20 s per revolution
        if (spin.current) spin.current.rotation.y = angle.current + px * 0.55;

        if (root.current) {
            const floatY = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.13;
            root.current.position.set(px * 0.22, floatY - py * 0.1, 0);
            root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, py * 0.22, k);
            root.current.rotation.z = THREE.MathUtils.lerp(
                root.current.rotation.z,
                -px * 0.1 + (reducedMotion ? 0 : Math.sin(t * 0.6) * 0.025),
                k
            );
        }
        // inner core drifts a touch against the shell → real parallax depth
        if (inner.current) inner.current.position.set(-px * 0.07, py * 0.05, 0);

        if (glowLight.current && !reducedMotion) {
            glowLight.current.intensity = (low ? 3.2 : 4.2) + Math.sin(t * 1.3) * 0.6;
        }

        if (!readySent.current) {
            readySent.current = true;
            onReady?.();
        }
    });

    return (
        <group ref={root}>
            <group ref={spin}>
                {/* ---------- INNER STRUCTURE (opaque, emissive, seen through the glass) ---------- */}
                <group ref={inner}>
                    {/* upper inner pyramid */}
                    <mesh position={[0, 0.66, 0]} rotation={[0, QUARTER, 0]}>
                        <coneGeometry args={[0.46, 1.15, 4]} />
                        <meshPhysicalMaterial
                            color={LIME}
                            emissive={LIME}
                            emissiveIntensity={0.55}
                            roughness={0.03}
                            clearcoat={1}
                            clearcoatRoughness={0}
                            envMapIntensity={2}
                            flatShading
                        />
                    </mesh>
                    {/* lower inner pyramid (inverted) */}
                    <mesh position={[0, -0.66, 0]} rotation={[Math.PI, QUARTER, 0]}>
                        <coneGeometry args={[0.46, 1.15, 4]} />
                        <meshPhysicalMaterial
                            color={LIME}
                            emissive={'#7fd01a'}
                            emissiveIntensity={0.45}
                            roughness={0.03}
                            clearcoat={1}
                            clearcoatRoughness={0}
                            envMapIntensity={2}
                            flatShading
                        />
                    </mesh>
                    {/* smaller nested facets for internal depth */}
                    <mesh position={[0, 0.5, 0]} rotation={[0, 0, 0]}>
                        <coneGeometry args={[0.24, 0.7, 4]} />
                        <meshPhysicalMaterial
                            color={EMERALD_DEEP}
                            emissive={EMERALD}
                            emissiveIntensity={0.5}
                            roughness={0.08}
                            flatShading
                        />
                    </mesh>
                    <mesh position={[0, -0.5, 0]} rotation={[Math.PI, 0, 0]}>
                        <coneGeometry args={[0.24, 0.7, 4]} />
                        <meshPhysicalMaterial
                            color={EMERALD_DEEP}
                            emissive={EMERALD}
                            emissiveIntensity={0.5}
                            roughness={0.08}
                            flatShading
                        />
                    </mesh>
                    {/* central square slab = the wide geometric "belt" */}
                    <mesh rotation={[0, QUARTER, 0]}>
                        <cylinderGeometry args={[0.56, 0.56, 0.34, 4, 1]} />
                        <meshPhysicalMaterial
                            color={LIME_HOT}
                            emissive={LIME_HOT}
                            emissiveIntensity={0.7}
                            roughness={0.03}
                            clearcoat={1}
                            clearcoatRoughness={0}
                            envMapIntensity={2}
                            flatShading
                        />
                    </mesh>
                    {/* two thin bright rails above/below the slab */}
                    {[0.27, -0.27].map((y) => (
                        <mesh key={y} position={[0, y, 0]} rotation={[0, QUARTER, 0]}>
                            <cylinderGeometry args={[0.62, 0.62, 0.07, 4, 1]} />
                            <meshPhysicalMaterial
                                color={EMERALD}
                                emissive={EMERALD}
                                emissiveIntensity={0.6}
                                roughness={0.1}
                                flatShading
                            />
                        </mesh>
                    ))}
                    <pointLight ref={glowLight} color="#cfff3a" intensity={4} distance={4.5} decay={2} />
                </group>

                {/* ---------- OUTER GLASS SHELL ---------- */}
                {/* back faces first: deep emerald body seen through the front */}
                <mesh scale={[HALF_W, HALF_H, HALF_W]} rotation={[0, QUARTER, 0]} renderOrder={1}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshPhysicalMaterial
                        color={EMERALD_DEEP}
                        side={THREE.BackSide}
                        transparent
                        opacity={0.62}
                        roughness={0.02}
                        metalness={0.15}
                        clearcoat={1}
                        clearcoatRoughness={0}
                        envMapIntensity={2.2}
                        flatShading
                        depthWrite={false}
                    />
                </mesh>
                {/* front faces: polished, reflective, translucent emerald */}
                <mesh scale={[HALF_W, HALF_H, HALF_W]} rotation={[0, QUARTER, 0]} renderOrder={2}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshPhysicalMaterial
                        color={EMERALD}
                        side={THREE.FrontSide}
                        transparent
                        opacity={0.46}
                        roughness={0.0}
                        metalness={0.1}
                        clearcoat={1}
                        clearcoatRoughness={0}
                        reflectivity={1}
                        ior={1.7}
                        specularIntensity={1}
                        specularColor="#ffffff"
                        envMapIntensity={3.4}
                        flatShading
                        depthWrite={false}
                    />
                </mesh>
                {/* pure-reflection gloss layer: black mirror, added on top so streaks stay bright */}
                <mesh scale={[HALF_W * 1.006, HALF_H * 1.004, HALF_W * 1.006]} rotation={[0, QUARTER, 0]} renderOrder={4}>
                    <octahedronGeometry args={[1, 0]} />
                    <meshPhysicalMaterial
                        color="#ffffff"
                        metalness={1}
                        roughness={0.015}
                        envMapIntensity={1.7}
                        transparent
                        opacity={0.6}
                        blending={THREE.AdditiveBlending}
                        depthWrite={false}
                        flatShading
                    />
                </mesh>
                {/* fresnel rim glow, slightly oversized */}
                <mesh scale={[HALF_W * 1.035, HALF_H * 1.02, HALF_W * 1.035]} rotation={[0, QUARTER, 0]} renderOrder={5}>
                    <octahedronGeometry args={[1, 0]} />
                    <shaderMaterial
                        vertexShader={rimVertex}
                        fragmentShader={rimFragment}
                        uniforms={rimUniforms}
                        transparent
                        depthWrite={false}
                        blending={THREE.AdditiveBlending}
                    />
                </mesh>
            </group>
        </group>
    );
}

export default function CrystalScene({ quality = 'high', reducedMotion = false, active = true, onReady, onFail }) {
    const low = quality === 'low';

    return (
        <Canvas
            className="crystal-canvas"
            frameloop={active ? 'always' : 'never'}
            dpr={low ? [1, 1.25] : [1, 2]}
            camera={{ position: [0, 0, 9], fov: 30 }}
            gl={{
                alpha: true,
                antialias: !low,
                powerPreference: low ? 'default' : 'high-performance',
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.2,
            }}
            onCreated={({ gl }) => {
                gl.setClearColor(0x000000, 0);
                gl.domElement.addEventListener('webglcontextlost', (e) => {
                    e.preventDefault();
                    onFail?.();
                });
            }}
        >
            <ambientLight intensity={0.35} color="#e8ffe0" />
            <directionalLight position={[4, 6, 5]} intensity={2.4} color="#ffffff" />
            <pointLight position={[3.2, 2.2, 5]} intensity={26} distance={14} color="#ffffff" />
            <pointLight position={[-3.4, -1.2, 5]} intensity={16} distance={14} color="#eaffd0" />
            <directionalLight position={[-5, 2, -3]} intensity={0.9} color="#9dff7a" />
            {!low && <pointLight position={[-3, -2, 4]} intensity={18} distance={12} color="#ffb3cf" />}

            {/* Procedural studio lighting: no network request, rendered once */}
            <Environment resolution={low ? 192 : 512} frames={1}>
                <Lightformer form="rect" intensity={6} position={[0, 5, 3]} scale={[9, 2, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={5} position={[-5, 0.5, 2]} scale={[1.2, 8, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={4.5} position={[5, 1, 1]} scale={[1, 7, 1]} color="#eaffcf" />
                <Lightformer form="rect" intensity={3.2} position={[2.5, -1, 4]} scale={[0.8, 5, 1]} color="#ffffff" />
                <Lightformer form="rect" intensity={3} position={[-2.5, 2, -4]} scale={[6, 1.2, 1]} color="#9dff7a" />
                <Lightformer form="circle" intensity={2.4} position={[0, -4, 3]} scale={4} color="#f6c9da" />
            </Environment>

            <Crystal quality={quality} reducedMotion={reducedMotion} onReady={onReady} />
        </Canvas>
    );
}