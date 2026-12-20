import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Language } from '../data/translations';

interface PointerRef {
  current: { x: number; y: number };
}

/**
 * Generates crisp procedural CanvasTextures so the 3D hero requires
 * 0 KB of external font or GLB downloads (ideal for rural slow networks).
 */
function createLogoTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const x = 32;
    const y = 38;
    const w = 960;
    const h = 308;
    const r = 56;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, 'rgba(12, 36, 99, 0.96)');
    grad.addColorStop(0.55, 'rgba(19, 62, 176, 0.94)');
    grad.addColorStop(1, 'rgba(9, 25, 70, 0.96)');

    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Saffron & green accent border
    const borderGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    borderGrad.addColorStop(0, '#ff9d36');
    borderGrad.addColorStop(0.5, '#bcd4ff');
    borderGrad.addColorStop(1, '#169f5c');
    ctx.lineWidth = 10;
    ctx.strokeStyle = borderGrad;
    ctx.stroke();

    // Top saffron pill
    ctx.fillStyle = '#ff9d36';
    ctx.beginPath();
    ctx.roundRect(412, 82, 200, 12, 6);
    ctx.fill();

    // Central title (English or Kannada)
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(255, 194, 112, 0.42)';
    ctx.shadowBlur = 18;
    if (lang === 'kn') {
      ctx.font = '700 68px "Noto Sans Kannada", Poppins, system-ui, sans-serif';
      ctx.fillText('ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್', 512, 180);
    } else {
      ctx.font = '800 84px Poppins, system-ui, sans-serif';
      ctx.fillText('Shri Multi-Services', 512, 182);
    }

    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ffdca8';
    if (lang === 'kn') {
      ctx.font = '600 32px "Noto Sans Kannada", Poppins, system-ui, sans-serif';
      ctx.fillText('ಡಿಜಿಟಲ್ ಸೇವಾ • ಮಂದಕನಳ್ಳಿ, ಬೀದರ್', 512, 266);
    } else {
      ctx.font = '600 34px Poppins, system-ui, sans-serif';
      ctx.fillText('DIGITAL SEVA • MANDAKNALLI, BIDAR', 512, 266);
    }

    // Bottom green underline pill
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.roundRect(352, 304, 320, 10, 5);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createSoftGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 240);
    grad.addColorStop(0, 'rgba(249, 115, 22, 0.42)');
    grad.addColorStop(0.45, 'rgba(47, 107, 246, 0.24)');
    grad.addColorStop(1, 'rgba(12, 36, 99, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRupeeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f59e0b';
    ctx.beginPath();
    ctx.arc(128, 128, 128, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#fff3c4';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(128, 128, 104, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#78350f';
    ctx.font = '800 132px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('₹', 128, 138);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function DocumentIcon() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.72, 0.94, 0.08]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.27, 0.045]}>
        <boxGeometry args={[0.52, 0.14, 0.02]} />
        <meshStandardMaterial color="#1a4fd8" roughness={0.4} />
      </mesh>
      <mesh position={[0.25, 0.37, 0.05]}>
        <boxGeometry args={[0.2, 0.2, 0.025]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>
      {[-0.02, -0.18, -0.32].map((y, i) => (
        <mesh key={i} position={[-0.04, y, 0.046]}>
          <boxGeometry args={[i === 2 ? 0.32 : 0.44, 0.05, 0.015]} />
          <meshStandardMaterial color="#94a3b8" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function RupeeCoinIcon() {
  const rupeeTex = useMemo(() => createRupeeTexture(), []);
  useEffect(() => () => rupeeTex.dispose(), [rupeeTex]);

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.46, 0.46, 0.11, 24]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.55} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.058, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.43, 24]} />
        <meshStandardMaterial map={rupeeTex} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.058, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.43, 24]} />
        <meshStandardMaterial map={rupeeTex} roughness={0.35} metalness={0.2} />
      </mesh>
    </group>
  );
}

function GraduationCapIcon() {
  return (
    <group rotation={[0.18, -0.25, 0]}>
      <mesh position={[0, 0.16, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[0.82, 0.07, 0.82]} />
        <meshStandardMaterial color="#1e3a8a" roughness={0.4} />
      </mesh>
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.28, 0.34, 0.3, 16]} />
        <meshStandardMaterial color="#172554" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.21, 0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#fb923c" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[0.38, 0.02, 0.18]}>
        <cylinderGeometry args={[0.025, 0.025, 0.32, 8]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>
      <mesh position={[0.38, -0.15, 0.18]}>
        <coneGeometry args={[0.06, 0.12, 8]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.4} />
      </mesh>
    </group>
  );
}

function MobilePhoneIcon() {
  return (
    <group rotation={[0, 0.25, -0.1]}>
      <mesh>
        <boxGeometry args={[0.52, 0.94, 0.09]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.02, 0.048]}>
        <boxGeometry args={[0.44, 0.78, 0.01]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#1d4ed8"
          emissiveIntensity={0.45}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.12, 0.056]}>
        <boxGeometry args={[0.26, 0.22, 0.01]} />
        <meshStandardMaterial color="#ffffff" roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.14, 0.056]}>
        <boxGeometry args={[0.3, 0.09, 0.01]} />
        <meshStandardMaterial color="#16a34a" roughness={0.3} />
      </mesh>
      <mesh position={[0, -0.41, 0.048]}>
        <boxGeometry args={[0.16, 0.025, 0.01]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.5} />
      </mesh>
    </group>
  );
}

function ShieldCheckIcon() {
  return (
    <group>
      <mesh>
        <octahedronGeometry args={[0.48, 0]} />
        <meshStandardMaterial color="#169f5c" roughness={0.32} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0, 0.01]} scale={[1.05, 1.05, 0.22]}>
        <boxGeometry args={[0.64, 0.74, 0.6]} />
        <meshStandardMaterial color="#0c8048" roughness={0.35} />
      </mesh>
      <mesh position={[-0.1, -0.04, 0.18]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.24, 0.09, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#d1fae5" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0.11, 0.05, 0.18]} rotation={[0, 0, 0.8]}>
        <boxGeometry args={[0.42, 0.09, 0.05]} />
        <meshStandardMaterial color="#ffffff" emissive="#d1fae5" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

function SceneContent({ pointerRef, lang }: { pointerRef: PointerRef; lang: Language }) {
  const clusterRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const itemRefs = useRef<Array<THREE.Group | null>>([]);

  const logoTexture = useMemo(() => createLogoTexture(lang), [lang]);
  const glowTexture = useMemo(() => createSoftGlowTexture(), []);
  useEffect(() => () => logoTexture.dispose(), [logoTexture]);
  useEffect(() => () => glowTexture.dispose(), [glowTexture]);

  // Fixed spacious ellipse keeps orbiting icons clearly around (never blocking) the central emblem text
  const orbits = useMemo(
    () => [
      { rx: 2.55, ry: 1.55, speed: 0.22, phase: 0.15, node: <DocumentIcon /> },
      { rx: 2.75, ry: 1.65, speed: 0.22, phase: 1.4, node: <RupeeCoinIcon /> },
      { rx: 2.65, ry: 1.6, speed: 0.22, phase: 2.65, node: <GraduationCapIcon /> },
      { rx: 2.7, ry: 1.58, speed: 0.22, phase: 3.9, node: <MobilePhoneIcon /> },
      { rx: 2.6, ry: 1.55, speed: 0.22, phase: 5.15, node: <ShieldCheckIcon /> },
    ],
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (clusterRef.current) {
      const targetRotY = pointerRef.current.x * 0.24;
      const targetRotX = -pointerRef.current.y * 0.14;
      clusterRef.current.rotation.y = THREE.MathUtils.lerp(
        clusterRef.current.rotation.y,
        targetRotY,
        dt * 3
      );
      clusterRef.current.rotation.x = THREE.MathUtils.lerp(
        clusterRef.current.rotation.x,
        targetRotX,
        dt * 3
      );
    }

    if (logoRef.current) {
      logoRef.current.position.y = Math.sin(t * 1.1) * 0.08;
      logoRef.current.rotation.y = Math.sin(t * 0.45) * 0.06;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.16;
    }

    orbits.forEach((orb, idx) => {
      const ref = itemRefs.current[idx];
      if (!ref) return;
      const angle = t * orb.speed + orb.phase;
      ref.position.x = Math.cos(angle) * orb.rx;
      ref.position.y = Math.sin(angle) * orb.ry;
      // Keep icons gently behind the central emblem plane so text is always crisp & readable
      ref.position.z = -0.65 + Math.sin(angle) * 0.25;
      ref.rotation.y = Math.sin(t * 0.8 + orb.phase) * 0.35;
      ref.rotation.z = Math.sin(t * 0.65 + orb.phase) * 0.1;
    });
  });

  return (
    <>
      <ambientLight intensity={1.0} />
      <directionalLight position={[5, 6, 5]} intensity={1.35} color="#fff7ed" />
      <pointLight position={[-4, 2, 3]} intensity={1.2} color="#60a5fa" distance={14} />
      <pointLight position={[4, -2, 3]} intensity={1.1} color="#fb923c" distance={14} />

      <group ref={clusterRef} position={[0, 0.05, 0]}>
        {/* Soft circular ambient glow behind central emblem (no rectangular edges!) */}
        <mesh position={[0, 0, -0.9]}>
          <planeGeometry args={[6.4, 6.4]} />
          <meshBasicMaterial map={glowTexture} transparent depthWrite={false} />
        </mesh>

        {/* Subtle outer orbital ring */}
        <mesh ref={ringRef} position={[0, 0, -0.75]} rotation={[0.15, 0.1, 0]}>
          <torusGeometry args={[2.55, 0.018, 8, 72]} />
          <meshStandardMaterial
            color="#93c5fd"
            emissive="#f97316"
            emissiveIntensity={0.35}
            transparent
            opacity={0.42}
          />
        </mesh>

        {/* Central glowing logo card clearly in front */}
        <group ref={logoRef} position={[0, 0, 0.35]}>
          <mesh>
            <planeGeometry args={[3.45, 1.29]} />
            <meshBasicMaterial map={logoTexture} transparent />
          </mesh>
        </group>

        {/* Orbiting low-poly service icons */}
        {orbits.map((orb, idx) => (
          <group
            key={idx}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            scale={0.72}
          >
            {orb.node}
          </group>
        ))}

        {/* Small floating sparkles */}
        {[
          [-2.9, 1.65, -1.1, '#fbbf24'],
          [3.0, 1.45, -1.2, '#60a5fa'],
          [-2.75, -1.65, -1.0, '#4ade80'],
          [2.85, -1.55, -1.0, '#fb923c'],
        ].map(([x, y, z, color], i) => (
          <mesh key={i} position={[x as number, y as number, z as number]}>
            <octahedronGeometry args={[0.09, 0]} />
            <meshStandardMaterial
              color={color as string}
              emissive={color as string}
              emissiveIntensity={0.5}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

interface Hero3DSceneProps {
  active: boolean;
  pointerRef: PointerRef;
  lang: Language;
}

export default function Hero3DScene({ active, pointerRef, lang }: Hero3DSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.1, 6.7], fov: 44 }}
      frameloop={active ? 'always' : 'demand'}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      }}
      className="h-full w-full"
      aria-hidden="true"
    >
      <SceneContent pointerRef={pointerRef} lang={lang} />
    </Canvas>
  );
}
