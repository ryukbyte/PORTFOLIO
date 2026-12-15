import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Float, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import useReducedMotion from '../hooks/useReducedMotion';

function QuartzCrystal({ position, rotation, scale, color = '#f7b6cc', lowQuality }) {
  return (
    <mesh position={position} rotation={rotation} scale={scale} castShadow={!lowQuality}>
      <cylinderGeometry args={[0.02, 0.24, 1.35, 6]} />
      {lowQuality ? (
        <meshStandardMaterial
          color={color}
          roughness={0.22}
          transparent
          opacity={0.7}
        />
      ) : (
        <meshPhysicalMaterial
          color={color}
          roughness={0.14}
          metalness={0.02}
          transmission={0.86}
          thickness={1.1}
          ior={1.54}
          attenuationColor="#ee5f96"
          attenuationDistance={1.6}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
        />
      )}
    </mesh>
  );
}

function BotanicalBloom({ position, rotation, scale = 1, reducedMotion, lowQuality }) {
  const bloomRef = useRef(null);
  const petalAngles = [0, 1, 2, 3, 4];

  useFrame(({ clock }) => {
    if (reducedMotion || !bloomRef.current) return;
    const t = clock.getElapsedTime();
    bloomRef.current.rotation.z = Math.sin(t * 0.7 + position[0]) * 0.06;
    bloomRef.current.position.y = position[1] + Math.sin(t * 0.9) * 0.025;
  });

  return (
    <group ref={bloomRef} position={position} rotation={rotation} scale={scale}>
      {petalAngles.map((idx) => {
        const angle = (idx / petalAngles.length) * Math.PI * 2;
        return (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0, 0.04, 0.2]} rotation={[0.45, 0, 0]} scale={[0.18, 0.03, 0.26]}>
              <sphereGeometry args={[1, 18, 14]} />
              {lowQuality ? (
                <meshStandardMaterial
                  color="#f7b6cc"
                  roughness={0.45}
                  transparent
                  opacity={0.7}
                />
              ) : (
                <meshPhysicalMaterial
                  color="#f7b6cc"
                  roughness={0.4}
                  sheen={0.8}
                  sheenRoughness={0.5}
                  sheenColor="#fbd3e1"
                  transmission={0.22}
                  thickness={0.2}
                />
              )}
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.05, 0]}>
        <sphereGeometry args={[0.065, 16, 16]} />
        <meshStandardMaterial color="#e4eed2" roughness={0.6} />
      </mesh>
    </group>
  );
}

function WaterDroplets({ reducedMotion, lowQuality }) {
  const groupRef = useRef(null);

  const droplets = useMemo(() => {
    const all = [
      { pos: [-0.95, 0.85, 0.55], size: 0.075 },
      { pos: [1.05, 1.05, 0.3], size: 0.09 },
      { pos: [0.35, 1.45, -0.35], size: 0.06 },
      { pos: [-0.45, 1.25, -0.45], size: 0.055 },
      { pos: [0.85, 0.25, 0.85], size: 0.068 },
      { pos: [-1.1, 0.15, -0.25], size: 0.05 },
      { pos: [0.15, 0.72, 0.72], size: 0.082 },
    ];
    return lowQuality ? all.slice(0, 3) : all;
  }, [lowQuality]);

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, index) => {
      if (droplets[index]) {
        child.position.y = droplets[index].pos[1] + Math.sin(t * 0.85 + index * 1.3) * 0.065;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {droplets.map((drop, index) => (
        <mesh key={index} position={drop.pos}>
          <sphereGeometry args={[drop.size, lowQuality ? 16 : 24, lowQuality ? 16 : 24]} />
          {lowQuality ? (
            <meshStandardMaterial
              color="#f4f9ec"
              roughness={0.12}
              transparent
              opacity={0.7}
            />
          ) : (
            <meshPhysicalMaterial
              color="#ffffff"
              roughness={0.04}
              metalness={0}
              transmission={0.94}
              ior={1.333}
              thickness={0.45}
              clearcoat={1}
            />
          )}
        </mesh>
      ))}
    </group>
  );
}

function LivingBotanicalSculpture({ reducedMotion, lowQuality }) {
  const rootRef = useRef(null);
  const shootsRef = useRef(null);

  const mossClusters = useMemo(
    () => [
      { pos: [0, 0.12, 0], scale: [1.18, 0.52, 1.05], color: '#4f8a45' },
      { pos: [-0.48, 0.18, 0.24], scale: [0.72, 0.42, 0.68], color: '#5c9c4e' },
      { pos: [0.52, 0.15, 0.2], scale: [0.68, 0.38, 0.65], color: '#3f8f3b' },
      { pos: [0.1, 0.28, -0.35], scale: [0.82, 0.48, 0.74], color: '#6aa85c' },
      { pos: [-0.22, 0.32, 0.08], scale: [0.58, 0.36, 0.55], color: '#7eb86f' },
    ],
    []
  );

  const shoots = useMemo(
    () => [
      { pos: [-0.32, 0.55, -0.1], rot: [0.12, 0, 0.18], h: 0.95 },
      { pos: [0.22, 0.62, -0.22], rot: [-0.1, 0, -0.15], h: 1.15 },
      { pos: [0.42, 0.48, 0.15], rot: [0.15, 0.2, -0.22], h: 0.8 },
    ],
    []
  );

  useFrame(({ clock, pointer }) => {
    if (!rootRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();

    const clampedX = THREE.MathUtils.clamp(pointer.x * 0.24, -0.24, 0.24);
    const clampedY = THREE.MathUtils.clamp(pointer.y * 0.14, -0.14, 0.14);
    const targetRotY = t * 0.14 + clampedX;
    const targetRotX = Math.sin(t * 0.35) * 0.045 - clampedY;

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      0.04
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      0.04
    );
    rootRef.current.position.y = Math.sin(t * 0.55) * 0.065;

    if (shootsRef.current) {
      shootsRef.current.rotation.z = Math.sin(t * 0.65) * 0.035;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.15, 0]}>
      {/* Pale green-glass pedestal disc */}
      <mesh position={[0, -0.62, 0]} receiveShadow={!lowQuality}>
        <cylinderGeometry args={[1.45, 1.5, 0.22, lowQuality ? 28 : 48]} />
        {lowQuality ? (
          <meshStandardMaterial
            color="#e4eed2"
            roughness={0.28}
            transparent
            opacity={0.7}
          />
        ) : (
          <meshPhysicalMaterial
            color="#e4eed2"
            roughness={0.22}
            transmission={0.78}
            thickness={0.6}
            ior={1.48}
          />
        )}
      </mesh>

      {/* Mineral stone base */}
      <mesh
        position={[0, -0.14, 0]}
        scale={[1.22, 0.48, 1.06]}
        castShadow={!lowQuality}
        receiveShadow={!lowQuality}
      >
        <dodecahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#3f5242" roughness={0.86} metalness={0.05} />
      </mesh>

      {/* Velvety green moss clusters */}
      {mossClusters.map((m, i) => (
        <mesh
          key={i}
          position={m.pos}
          scale={m.scale}
          castShadow={!lowQuality}
          receiveShadow={!lowQuality}
        >
          <icosahedronGeometry args={[0.85, lowQuality ? 2 : 3]} />
          <meshPhysicalMaterial
            color={m.color}
            roughness={0.9}
            sheen={0.92}
            sheenRoughness={0.75}
            sheenColor="#cfe2b8"
          />
        </mesh>
      ))}

      {/* Translucent rose & green-tinted quartz crystals */}
      <QuartzCrystal
        position={[0.38, 0.65, -0.05]}
        rotation={[0.14, 0.3, -0.26]}
        scale={0.92}
        color="#f7b6cc"
        lowQuality={lowQuality}
      />
      <QuartzCrystal
        position={[0.58, 0.48, 0.14]}
        rotation={[0.25, 0.7, -0.45]}
        scale={0.64}
        color="#fbd3e1"
        lowQuality={lowQuality}
      />
      <QuartzCrystal
        position={[-0.18, 0.68, -0.28]}
        rotation={[-0.18, -0.2, 0.16]}
        scale={0.78}
        color="#e4eed2"
        lowQuality={lowQuality}
      />

      {/* Pastel rose blooms */}
      <BotanicalBloom
        position={[-0.55, 0.46, 0.36]}
        rotation={[0.35, 0.2, 0.3]}
        scale={0.95}
        reducedMotion={reducedMotion}
        lowQuality={lowQuality}
      />
      <BotanicalBloom
        position={[0.14, 0.42, 0.48]}
        rotation={[0.42, -0.3, -0.18]}
        scale={0.72}
        reducedMotion={reducedMotion}
        lowQuality={lowQuality}
      />

      {/* Slender botanical shoots */}
      <group ref={shootsRef}>
        {shoots.map((s, i) => (
          <group key={i} position={s.pos} rotation={s.rot}>
            <mesh>
              <cylinderGeometry args={[0.012, 0.022, s.h, 10]} />
              <meshStandardMaterial color="#62a84a" roughness={0.55} />
            </mesh>
            <mesh position={[0, s.h / 2, 0]} scale={[1, 0.75, 1]}>
              <sphereGeometry args={[0.065, 14, 14]} />
              <meshStandardMaterial color="#8fbd72" roughness={0.48} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Refractive water droplets */}
      <WaterDroplets reducedMotion={reducedMotion} lowQuality={lowQuality} />
    </group>
  );
}

export default function BotanicalHeroScene({ quality = 'high', paused = false }) {
  const reducedMotion = useReducedMotion();
  const lowQuality = quality === 'low';
  const frameloop = paused ? 'never' : reducedMotion ? 'demand' : 'always';

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={frameloop}
      camera={{ position: [0, 0.85, 4.1], fov: 36 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={1.15} color="#f4f9ec" />
      <directionalLight position={[4, 6, 4]} intensity={1.45} color="#fff9f6" />
      <directionalLight position={[-4, 3, -2]} intensity={0.75} color="#cfe2b8" />

      <Environment resolution={lowQuality ? 128 : 256}>
        <Lightformer
          form="circle"
          intensity={2}
          position={[0, 5, 2]}
          scale={4}
          color="#ffffff"
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          position={[-4, 2, 3]}
          scale={[4, 2, 1]}
          color="#fbd3e1"
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          position={[4, 1, -2]}
          scale={[4, 2, 1]}
          color="#e4eed2"
        />
      </Environment>

      {reducedMotion ? (
        <LivingBotanicalSculpture reducedMotion lowQuality={lowQuality} />
      ) : (
        <Float speed={1.05} rotationIntensity={0.07} floatIntensity={0.16}>
          <LivingBotanicalSculpture reducedMotion={false} lowQuality={lowQuality} />
        </Float>
      )}

      {!lowQuality && (
        <ContactShadows
          position={[0, -0.76, 0]}
          opacity={0.22}
          scale={5.5}
          blur={2.8}
          far={2.5}
          color="#2d5a2d"
        />
      )}
    </Canvas>
  );
}
