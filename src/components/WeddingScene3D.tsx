import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';

interface SceneProps {
  mode: 'intro' | 'ambient';
  reducedMotion?: boolean;
}

/** Creates a gracefully cupped, realistic rose petal geometry */
function createPetalGeometry(scaleX = 0.24, scaleY = 0.34): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -scaleY * 0.45);
  shape.bezierCurveTo(scaleX * 0.9, -scaleY * 0.25, scaleX * 1.15, scaleY * 0.55, scaleX * 0.32, scaleY * 0.92);
  shape.quadraticCurveTo(0, scaleY * 1.05, -scaleX * 0.32, scaleY * 0.92);
  shape.bezierCurveTo(-scaleX * 1.15, scaleY * 0.55, -scaleX * 0.9, -scaleY * 0.25, 0, -scaleY * 0.45);

  const geom = new THREE.ShapeGeometry(shape, 10);
  const pos = geom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    // Gentle organic cup & tip curl
    const z = -(x * x) * 1.6 + Math.sin(y * 3.5) * 0.035;
    pos.setZ(i, z);
  }
  geom.computeVertexNormals();
  return geom;
}

/** Sculpted multi-layered 3D blooming pink rose with golden stamens */
const LotusBlossom: React.FC<{
  position: [number, number, number];
  scale?: number;
  phase?: number;
  colorOuter?: string;
  colorMid?: string;
  colorInner?: string;
}> = ({
  position,
  scale = 1,
  phase = 0,
  colorOuter = '#F6C2D6',
  colorMid = '#EA91B5',
  colorInner = '#BA3C70',
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const petalGeom = useMemo(() => createPetalGeometry(0.35, 0.58), []);
  const midGeom = useMemo(() => createPetalGeometry(0.28, 0.46), []);
  const innerGeom = useMemo(() => createPetalGeometry(0.21, 0.36), []);

  useEffect(() => {
    return () => {
      petalGeom.dispose();
      midGeom.dispose();
      innerGeom.dispose();
    };
  }, [petalGeom, midGeom, innerGeom]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5 + phase) * 0.2;
    groupRef.current.rotation.y = t * 0.14 + phase;
    groupRef.current.rotation.x = Math.sin(t * 0.38 + phase) * 0.16 + 0.54;
    groupRef.current.rotation.z = Math.cos(t * 0.32 + phase) * 0.1;

    // Gentle living bloom breathing animation (unfolds smoothly over time)
    const bloom = 0.5 + 0.5 * Math.sin(t * 0.45 + phase);
    if (outerRingRef.current) {
      outerRingRef.current.children.forEach((child) => {
        child.children[0].rotation.x = 1.02 + bloom * 0.18;
      });
    }
    if (midRingRef.current) {
      midRingRef.current.children.forEach((child) => {
        child.children[0].rotation.x = 0.72 + bloom * 0.14;
      });
    }
    if (innerRingRef.current) {
      innerRingRef.current.children.forEach((child) => {
        child.children[0].rotation.x = 0.42 + bloom * 0.1;
      });
    }
  });

  const outerPetals = 10;
  const midPetals = 8;
  const innerPetals = 6;
  const heartPetals = 4;

  return (
    <group ref={groupRef} position={position} scale={scale}>
      {/* Outer sculpted blush petal ring */}
      <group ref={outerRingRef}>
        {Array.from({ length: outerPetals }).map((_, i) => {
          const a = (i / outerPetals) * Math.PI * 2;
          return (
            <group key={`o-${i}`} rotation={[0, a, 0]}>
              <mesh geometry={petalGeom} rotation={[1.1, 0, 0]} position={[0, 0.03, 0.2]}>
                <meshPhysicalMaterial
                  color={colorOuter}
                  roughness={0.34}
                  metalness={0.05}
                  clearcoat={0.28}
                  clearcoatRoughness={0.35}
                  transparent
                  opacity={0.93}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}
      </group>
      {/* Middle rose-pink overlapping petal ring */}
      <group ref={midRingRef}>
        {Array.from({ length: midPetals }).map((_, i) => {
          const a = (i / midPetals) * Math.PI * 2 + 0.35;
          return (
            <group key={`m-${i}`} rotation={[0, a, 0]}>
              <mesh geometry={midGeom} rotation={[0.78, 0, 0]} position={[0, 0.08, 0.14]}>
                <meshPhysicalMaterial
                  color={colorMid}
                  roughness={0.32}
                  metalness={0.06}
                  clearcoat={0.22}
                  transparent
                  opacity={0.95}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}
      </group>
      {/* Inner deep silk-rose petal ring */}
      <group ref={innerRingRef}>
        {Array.from({ length: innerPetals }).map((_, i) => {
          const a = (i / innerPetals) * Math.PI * 2 + 0.18;
          return (
            <group key={`i-${i}`} rotation={[0, a, 0]}>
              <mesh geometry={innerGeom} rotation={[0.48, 0, 0]} position={[0, 0.11, 0.09]}>
                <meshPhysicalMaterial
                  color={colorInner}
                  roughness={0.3}
                  metalness={0.08}
                  transparent
                  opacity={0.96}
                  side={THREE.DoubleSide}
                />
              </mesh>
            </group>
          );
        })}
      </group>
      {/* Velvet burgundy heart petals */}
      {Array.from({ length: heartPetals }).map((_, i) => {
        const a = (i / heartPetals) * Math.PI * 2 + 0.5;
        return (
          <group key={`h-${i}`} rotation={[0, a, 0]}>
            <mesh geometry={innerGeom} scale={0.62} rotation={[0.25, 0, 0]} position={[0, 0.14, 0.05]}>
              <meshPhysicalMaterial
                color="#7D1E4B"
                roughness={0.38}
                metalness={0.08}
                side={THREE.DoubleSide}
              />
            </mesh>
          </group>
        );
      })}
      {/* Golden center & delicate stamen beads */}
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial
          color="#E9C97B"
          emissive="#B58D44"
          emissiveIntensity={0.48}
          roughness={0.28}
          metalness={0.8}
        />
      </mesh>
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh
            key={`st-${i}`}
            position={[Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16]}
          >
            <sphereGeometry args={[0.026, 8, 8]} />
            <meshStandardMaterial
              color="#F3E5C3"
              emissive="#D4B26F"
              emissiveIntensity={0.6}
              metalness={0.85}
              roughness={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
};

/** Delicate animated 3D butterfly with layered pink wings & natural curved flight */
const Butterfly3D: React.FC<{
  seed: number;
  radiusX: number;
  radiusY: number;
  basePos: [number, number, number];
  speed?: number;
  scale?: number;
  color?: string;
  lowerColor?: string;
}> = ({
  seed,
  radiusX,
  radiusY,
  basePos,
  speed = 0.42,
  scale = 0.72,
  color = '#F49EC0',
  lowerColor = '#FCE4EE',
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);

  const upperWingGeom = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.28, 0.42, 0.82, 0.56, 0.76, 0.12);
    s.bezierCurveTo(0.72, -0.18, 0.34, -0.16, 0, -0.04);
    const g = new THREE.ShapeGeometry(s, 10);
    return g;
  }, []);

  const lowerWingGeom = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.04);
    s.bezierCurveTo(0.32, -0.08, 0.56, -0.26, 0.42, -0.52);
    s.bezierCurveTo(0.26, -0.68, 0.06, -0.45, 0, -0.14);
    return new THREE.ShapeGeometry(s, 8);
  }, []);

  useEffect(() => {
    return () => {
      upperWingGeom.dispose();
      lowerWingGeom.dispose();
    };
  }, [upperWingGeom, lowerWingGeom]);

  const prevPos = useRef(new THREE.Vector3(...basePos));

  useFrame((state) => {
    if (!rootRef.current || !leftWingRef.current || !rightWingRef.current) return;
    const t = state.clock.getElapsedTime() * speed + seed;
    const x = basePos[0] + Math.sin(t) * radiusX + Math.sin(t * 2.1) * 0.4;
    const y = basePos[1] + Math.cos(t * 1.3) * radiusY + Math.sin(t * 3.1) * 0.18;
    const z = basePos[2] + Math.cos(t * 0.75) * 1.1;

    const dx = x - prevPos.current.x;
    const dy = y - prevPos.current.y;
    prevPos.current.set(x, y, z);

    rootRef.current.position.set(x, y, z);
    rootRef.current.rotation.y = Math.atan2(dx, 0.18) * 0.7;
    rootRef.current.rotation.z = THREE.MathUtils.clamp(-dx * 3.5, -0.42, 0.42);
    rootRef.current.rotation.x = 0.28 + THREE.MathUtils.clamp(dy * 2.5, -0.35, 0.35);

    // Expressive fluttering wingbeat
    const flap = Math.sin(state.clock.getElapsedTime() * (9.5 + (seed % 3)) + seed) * 0.92;
    leftWingRef.current.rotation.y = flap;
    rightWingRef.current.rotation.y = -flap;
  });

  return (
    <group ref={rootRef} scale={scale}>
      {/* Body with golden sheen */}
      <mesh rotation={[0, 0, 0]}>
        <capsuleGeometry args={[0.034, 0.32, 6, 8]} />
        <meshStandardMaterial color="#B58D44" roughness={0.32} metalness={0.68} />
      </mesh>
      {/* Right wing */}
      <group ref={rightWingRef} position={[0.02, 0.02, 0]}>
        <mesh geometry={upperWingGeom}>
          <meshPhysicalMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.14}
            roughness={0.25}
            metalness={0.22}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh geometry={lowerWingGeom}>
          <meshPhysicalMaterial
            color={lowerColor}
            roughness={0.28}
            metalness={0.18}
            transparent
            opacity={0.88}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
      {/* Left wing (mirrored) */}
      <group ref={leftWingRef} position={[-0.02, 0.02, 0]} scale={[-1, 1, 1]}>
        <mesh geometry={upperWingGeom}>
          <meshPhysicalMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.14}
            roughness={0.25}
            metalness={0.22}
            transparent
            opacity={0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh geometry={lowerWingGeom}>
          <meshPhysicalMaterial
            color={lowerColor}
            roughness={0.28}
            metalness={0.18}
            transparent
            opacity={0.88}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
};

/** Instanced falling rose petals with lush color variation */
const FallingPetals: React.FC<{ count: number; spreadX: number; spreadY: number }> = ({
  count,
  spreadX,
  spreadY,
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const geom = useMemo(() => createPetalGeometry(0.16, 0.24), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const petals = useMemo(() => {
    const palette = ['#F9DCE8', '#F2B0C9', '#E68CB0', '#FFD8E6', '#D46E96', '#F4C6D8'];
    return Array.from({ length: count }).map((_, i) => ({
      x: (Math.random() - 0.5) * spreadX,
      y: (Math.random() - 0.5) * spreadY,
      z: (Math.random() - 0.5) * 6 - 1,
      speedY: 0.22 + Math.random() * 0.42,
      swayAmp: 0.25 + Math.random() * 0.55,
      swayFreq: 0.45 + Math.random() * 0.85,
      rotSpeedX: (Math.random() - 0.5) * 1.1,
      rotSpeedY: (Math.random() - 0.5) * 1.2,
      rotSpeedZ: (Math.random() - 0.5) * 0.8,
      scale: 0.58 + Math.random() * 0.72,
      phase: Math.random() * Math.PI * 2,
      color: new THREE.Color(palette[i % palette.length]),
    }));
  }, [count, spreadX, spreadY]);

  useEffect(() => {
    if (meshRef.current) {
      petals.forEach((p, i) => {
        meshRef.current!.setColorAt(i, p.color);
      });
      if (meshRef.current.instanceColor) {
        meshRef.current.instanceColor.needsUpdate = true;
      }
    }
    return () => {
      geom.dispose();
    };
  }, [geom, petals]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);
    const halfY = spreadY / 2;

    petals.forEach((p, i) => {
      p.y -= p.speedY * dt;
      if (p.y < -halfY) {
        p.y = halfY;
        p.x = (Math.random() - 0.5) * spreadX;
      }
      const x = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
      dummy.position.set(x, p.y, p.z);
      dummy.rotation.set(
        t * p.rotSpeedX + p.phase,
        t * p.rotSpeedY + p.phase,
        t * p.rotSpeedZ + p.phase
      );
      dummy.scale.setScalar(p.scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[geom, undefined, count]}>
      <meshPhysicalMaterial
        roughness={0.42}
        metalness={0.05}
        transparent
        opacity={0.86}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
};

/** Softly glittering champagne-gold ambient motes */
const GoldParticles: React.FC<{ count: number }> = ({ count }) => {
  const ref = useRef<THREE.Points>(null);

  const [positions, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 16;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 11;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      spd[i] = 0.08 + Math.random() * 0.16;
    }
    return [pos, spd];
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = Math.sin(t * 0.06) * 0.12;
    const attr = ref.current.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) + speeds[i] * 0.008;
      if (y > 5.8) y = -5.8;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#D8B36A"
        size={0.07}
        sizeAttenuation
        transparent
        opacity={0.72}
        depthWrite={false}
      />
    </points>
  );
};

/** Subtle mouse-reactive camera rig */
const CameraRig: React.FC<{ strength: number }> = ({ strength }) => {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * strength, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * strength * 0.65, 0.035);
    camera.lookAt(0, 0, 0);
  });
  return null;
};

export const WeddingScene3D: React.FC<SceneProps> = ({ mode, reducedMotion = false }) => {
  if (reducedMotion) return null;

  const isIntro = mode === 'intro';
  const petalCount = isIntro ? 54 : 24;
  const sparkleCount = isIntro ? 90 : 38;

  return (
    <WebGLErrorBoundary>
      <div
        className={`pointer-events-none ${
          isIntro ? 'absolute inset-0' : 'fixed inset-0 z-10'
        }`}
        aria-hidden="true"
      >
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 7.6], fov: 44 }}
          gl={{
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={1.35} color="#fff7fa" />
          <directionalLight position={[4, 6, 5]} intensity={1.35} color="#fff3dc" />
          <directionalLight position={[-5, -2, 3]} intensity={0.75} color="#f7c4d8" />
          <pointLight position={[0, 1.5, 4]} intensity={0.7} color="#ffe7ba" />

          <CameraRig strength={isIntro ? 0.55 : 0.25} />

          {/* Falling 3D Rose Petals */}
          <FallingPetals
            count={petalCount}
            spreadX={isIntro ? 14 : 15}
            spreadY={isIntro ? 11 : 12}
          />

          {/* Shimmering Champagne Gold Motes */}
          <GoldParticles count={sparkleCount} />

          {/* Realistic Sculpted 3D Blooming Pink Roses framed around corners */}
          {isIntro ? (
            <>
              <LotusBlossom position={[-4.0, 2.15, -1.1]} scale={1.18} phase={0.2} />
              <LotusBlossom
                position={[4.15, 2.0, -1.3]}
                scale={1.08}
                phase={1.7}
                colorOuter="#FAD2E2"
                colorMid="#F0A3C2"
                colorInner="#C74B80"
              />
              <LotusBlossom
                position={[-4.25, -1.9, -0.8]}
                scale={1.26}
                phase={2.9}
                colorOuter="#F3B8D0"
                colorMid="#E07CA5"
                colorInner="#A32E62"
              />
              <LotusBlossom position={[3.95, -2.1, -1.0]} scale={1.12} phase={4.1} />
              <LotusBlossom position={[-1.95, 3.05, -2.1]} scale={0.76} phase={0.9} />
              <LotusBlossom position={[2.2, -3.0, -2.0]} scale={0.78} phase={3.3} />
            </>
          ) : (
            <>
              <LotusBlossom position={[-5.1, 2.55, -2.0]} scale={0.72} phase={0.6} />
              <LotusBlossom
                position={[5.2, -2.4, -2.2]}
                scale={0.7}
                phase={2.4}
                colorOuter="#FAD2E2"
                colorMid="#EB99BA"
                colorInner="#BA3C70"
              />
            </>
          )}

          {/* Colorful Naturally Flying 3D Butterflies (Pink, Lavender, Purple, Peach, Soft Blue + Gold) */}
          <Butterfly3D
            seed={1.2}
            radiusX={isIntro ? 1.7 : 3.2}
            radiusY={isIntro ? 0.95 : 1.1}
            basePos={isIntro ? [-3.3, 1.35, 1.3] : [-2.6, 1.8, 0.8]}
            speed={0.42}
            scale={isIntro ? 0.78 : 0.5}
            color="#F073A8"
            lowerColor="#FFD6E8"
          />
          <Butterfly3D
            seed={4.5}
            radiusX={isIntro ? 1.6 : 2.8}
            radiusY={isIntro ? 0.9 : 1.2}
            basePos={isIntro ? [3.4, -0.7, 1.2] : [2.8, -1.2, 0.4]}
            speed={0.36}
            scale={isIntro ? 0.7 : 0.46}
            color="#B794F6"
            lowerColor="#EDE4FF"
          />
          {isIntro && (
            <>
              <Butterfly3D
                seed={7.8}
                radiusX={1.6}
                radiusY={0.75}
                basePos={[3.1, 1.8, 0.9]}
                speed={0.34}
                scale={0.62}
                color="#84C5F4"
                lowerColor="#DCF0FF"
              />
              <Butterfly3D
                seed={10.4}
                radiusX={1.55}
                radiusY={0.8}
                basePos={[-3.2, -1.5, 1.0]}
                speed={0.38}
                scale={0.64}
                color="#FFB088"
                lowerColor="#FFE3D3"
              />
              <Butterfly3D
                seed={13.1}
                radiusX={1.9}
                radiusY={0.65}
                basePos={[0.0, 2.55, 0.6]}
                speed={0.31}
                scale={0.56}
                color="#9C6ADE"
                lowerColor="#E5D4FA"
              />
            </>
          )}
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
