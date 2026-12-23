import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Language } from '../data/translations';

interface PointerRef {
  current: { x: number; y: number };
}

/**
 * Procedural CanvasTextures keep external 3D asset size at 0 KB
 * while delivering a crisp metallic archival vault inspired by Zajno's Alcove aesthetic.
 */
function createPlaqueTexture(lang: Language): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 280;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Dark obsidian metallic plaque
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, 'rgba(8, 11, 9, 0.96)');
    grad.addColorStop(0.55, 'rgba(19, 25, 21, 0.95)');
    grad.addColorStop(1, 'rgba(11, 18, 13, 0.97)');

    ctx.beginPath();
    ctx.roundRect(24, 24, 976, 232, 34);
    ctx.fillStyle = grad;
    ctx.fill();

    // Vivid emerald border highlight
    const bGrad = ctx.createLinearGradient(24, 24, 1000, 256);
    bGrad.addColorStop(0, '#11A414');
    bGrad.addColorStop(0.5, '#5ee88b');
    bGrad.addColorStop(1, '#f97316');
    ctx.lineWidth = 6;
    ctx.strokeStyle = bGrad;
    ctx.stroke();

    // Active green status dot
    ctx.fillStyle = '#11A414';
    ctx.beginPath();
    ctx.arc(88, 72, 10, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#5ee88b';
    ctx.font = '700 22px monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('ARCHIVE.ACTIVE // BIDAR-585226', 112, 72);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F0F3F5';
    ctx.shadowColor = 'rgba(17, 164, 20, 0.45)';
    ctx.shadowBlur = 16;
    if (lang === 'kn') {
      ctx.font = '700 66px "Noto Sans Kannada", Poppins, system-ui, sans-serif';
      ctx.fillText('ಶ್ರೀ ಮಲ್ಟಿ-ಸರ್ವೀಸಸ್', 512, 152);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#A0ABA4';
      ctx.font = '600 26px "Noto Sans Kannada", Poppins, system-ui, sans-serif';
      ctx.fillText('ಡಿಜಿಟಲ್ ಸೇವಾ • ಮಂದಕನಳ್ಳಿ, ಬೀದರ್', 512, 214);
    } else {
      ctx.font = '800 72px Poppins, system-ui, sans-serif';
      ctx.fillText('Shri Multi-Services', 512, 150);
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#A0ABA4';
      ctx.font = '600 26px Poppins, system-ui, sans-serif';
      ctx.fillText('PROTECTED CITIZEN SERVICES • MANDAKNALLI', 512, 214);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createDrawerLabelTexture(label: string, code: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#29332e';
    ctx.fillRect(0, 0, 512, 140);
    ctx.strokeStyle = '#6c7972';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 504, 132);

    // Subtle brushed steel horizontal highlight across top half
    ctx.fillStyle = 'rgba(240, 243, 245, 0.08)';
    ctx.fillRect(8, 8, 496, 48);

    // Label holder card positioned cleanly above pull handle area
    ctx.fillStyle = '#0f1512';
    ctx.beginPath();
    ctx.roundRect(108, 14, 296, 74, 10);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.font = '700 18px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 256, 36);

    ctx.fillStyle = '#F0F3F5';
    ctx.font = '700 24px Poppins, system-ui, sans-serif';
    ctx.fillText(label, 256, 67);

    // Emerald active LED
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(54, 52, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSoftRadialGlow(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 16, 256, 256, 245);
    grad.addColorStop(0, 'rgba(17, 164, 20, 0.36)');
    grad.addColorStop(0.5, 'rgba(7, 86, 8, 0.16)');
    grad.addColorStop(1, 'rgba(8, 11, 9, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Physical metallic archive drawer with glowing internal folders gliding open/shut.
 */
function ArchiveDrawer({
  yPos,
  label,
  code,
  accent,
  phase,
}: {
  yPos: number;
  label: string;
  code: string;
  accent: string;
  phase: number;
}) {
  const drawerRef = useRef<THREE.Group>(null);
  const faceTex = useMemo(() => createDrawerLabelTexture(label, code, accent), [label, code, accent]);
  useEffect(() => () => faceTex.dispose(), [faceTex]);

  useFrame((state) => {
    if (!drawerRef.current) return;
    const t = state.clock.getElapsedTime();
    // Smooth choreographed slide-open wave evoking Zajno's tangible archive drawers
    const wave = Math.sin(t * 0.9 + phase);
    const openAmount = 0.02 + Math.max(0, wave) * 0.62;
    drawerRef.current.position.z = openAmount;
  });

  return (
    <group ref={drawerRef} position={[0, yPos, 0]}>
      {/* Drawer metal tray body */}
      <mesh position={[0, -0.02, -0.45]}>
        <boxGeometry args={[2.16, 0.48, 1.32]} />
        <meshStandardMaterial color="#38443e" metalness={0.42} roughness={0.42} />
      </mesh>
      {/* Glowing internal emerald/white folder sheets revealed when drawer opens */}
      <mesh position={[-0.25, 0.25, -0.35]} rotation={[-0.18, 0.04, 0]}>
        <boxGeometry args={[1.45, 0.04, 0.95]} />
        <meshStandardMaterial
          color="#F0F3F5"
          emissive={accent}
          emissiveIntensity={0.32}
          roughness={0.32}
        />
      </mesh>
      <mesh position={[0.2, 0.29, -0.48]} rotation={[-0.25, -0.05, 0]}>
        <boxGeometry args={[1.38, 0.035, 0.88]} />
        <meshStandardMaterial
          color={accent}
          emissive={accent}
          emissiveIntensity={0.62}
          roughness={0.28}
        />
      </mesh>
      {/* Front metal faceplate */}
      <mesh position={[0, 0, 0.23]}>
        <boxGeometry args={[2.22, 0.56, 0.06]} />
        <meshStandardMaterial map={faceTex} metalness={0.28} roughness={0.42} />
      </mesh>
      {/* Brushed metallic pull handle sitting cleanly below the label card */}
      <mesh position={[0, -0.18, 0.3]}>
        <boxGeometry args={[0.74, 0.055, 0.075]} />
        <meshStandardMaterial color="#d5e0d9" metalness={0.45} roughness={0.28} />
      </mesh>
      {/* Thin glowing accent strip */}
      <mesh position={[0, 0.262, 0.268]}>
        <boxGeometry args={[2.12, 0.028, 0.02]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.25} />
      </mesh>
    </group>
  );
}

/**
 * Floating metallic security key inspired by Alcove's analog protection metaphors.
 */
function MetallicKey() {
  return (
    <group rotation={[0.2, -0.4, -0.65]} scale={0.78}>
      <mesh position={[-0.45, 0, 0]}>
        <torusGeometry args={[0.28, 0.065, 10, 24]} />
        <meshStandardMaterial color="#d4af37" metalness={0.88} roughness={0.24} />
      </mesh>
      <mesh position={[0.18, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 0.85, 12]} />
        <meshStandardMaterial color="#d4af37" metalness={0.88} roughness={0.24} />
      </mesh>
      <mesh position={[0.42, -0.14, 0]}>
        <boxGeometry args={[0.09, 0.22, 0.06]} />
        <meshStandardMaterial color="#11A414" emissive="#11A414" emissiveIntensity={0.45} metalness={0.5} />
      </mesh>
      <mesh position={[0.56, -0.1, 0]}>
        <boxGeometry args={[0.08, 0.14, 0.06]} />
        <meshStandardMaterial color="#d4af37" metalness={0.88} roughness={0.24} />
      </mesh>
    </group>
  );
}

function SceneContent({ pointerRef, lang }: { pointerRef: PointerRef; lang: Language }) {
  const rigRef = useRef<THREE.Group>(null);
  const plaqueRef = useRef<THREE.Group>(null);
  const keyRef = useRef<THREE.Group>(null);
  const shieldRef = useRef<THREE.Group>(null);
  const orbitRingRef = useRef<THREE.Mesh>(null);

  const plaqueTex = useMemo(() => createPlaqueTexture(lang), [lang]);
  const glowTex = useMemo(() => createSoftRadialGlow(), []);
  useEffect(() => () => plaqueTex.dispose(), [plaqueTex]);
  useEffect(() => () => glowTex.dispose(), [glowTex]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.05);

    if (rigRef.current) {
      const targetY = -0.32 + pointerRef.current.x * 0.34;
      const targetX = 0.14 - pointerRef.current.y * 0.18;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, dt * 3.2);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, dt * 3.2);
    }

    if (plaqueRef.current) {
      plaqueRef.current.position.y = 1.62 + Math.sin(t * 1.15) * 0.07;
    }

    if (keyRef.current) {
      keyRef.current.position.y = 0.35 + Math.sin(t * 1.35 + 1.0) * 0.22;
      keyRef.current.rotation.y = Math.sin(t * 0.7) * 0.45;
    }

    if (shieldRef.current) {
      shieldRef.current.position.y = -0.25 + Math.cos(t * 1.2 + 0.4) * 0.2;
      shieldRef.current.rotation.y = -0.4 + Math.sin(t * 0.65) * 0.35;
    }

    if (orbitRingRef.current) {
      orbitRingRef.current.rotation.z = t * 0.14;
    }
  });

  return (
    <>
      <ambientLight intensity={0.95} color="#e2ece5" />
      <hemisphereLight args={['#e8f5ec', '#18241d', 1.1]} />
      <directionalLight position={[5, 7, 6]} intensity={2.2} color="#F0F3F5" />
      <directionalLight position={[-5, 3, 4]} intensity={1.15} color="#b8e8c2" />
      <pointLight position={[-4.0, 2.2, 3.6]} intensity={2.8} color="#11A414" distance={15} />
      <pointLight position={[4.2, -1.5, 3.4]} intensity={1.6} color="#f97316" distance={12} />

      <group ref={rigRef} position={[0, -0.35, 0]}>
        {/* Soft emerald radial aura behind the metal archive cabinet */}
        <mesh position={[0, 0.35, -1.8]}>
          <planeGeometry args={[7.6, 7.6]} />
          <meshBasicMaterial map={glowTex} transparent depthWrite={false} />
        </mesh>

        {/* Precision orbital scanner ring */}
        <mesh ref={orbitRingRef} position={[0, 0.15, -1.1]} rotation={[0.18, 0.08, 0]}>
          <torusGeometry args={[2.58, 0.022, 8, 72]} />
          <meshStandardMaterial
            color="#73f09b"
            emissive="#11A414"
            emissiveIntensity={1.0}
            transparent
            opacity={0.62}
          />
        </mesh>

        {/* Metallic outer filing cabinet shell */}
        <group position={[0, -0.1, -0.45]}>
          {/* Back/outer shell cleanly behind drawer faceplates (front at z = 0.16) */}
          <mesh position={[0, 0, -0.58]}>
            <boxGeometry args={[2.52, 2.28, 1.48]} />
            <meshStandardMaterial color="#1f2924" metalness={0.38} roughness={0.44} />
          </mesh>
          {/* Side metallic trim rails */}
          <mesh position={[-1.29, 0, -0.22]}>
            <boxGeometry args={[0.09, 2.36, 1.24]} />
            <meshStandardMaterial color="#687770" metalness={0.48} roughness={0.3} />
          </mesh>
          <mesh position={[1.29, 0, -0.22]}>
            <boxGeometry args={[0.09, 2.36, 1.24]} />
            <meshStandardMaterial color="#687770" metalness={0.48} roughness={0.3} />
          </mesh>
          {/* Top cabinet edge */}
          <mesh position={[0, 1.16, -0.22]}>
            <boxGeometry args={[2.68, 0.09, 1.26]} />
            <meshStandardMaterial color="#87968e" metalness={0.45} roughness={0.28} />
          </mesh>
          {/* Bottom plinth base */}
          <mesh position={[0, -1.16, -0.2]}>
            <boxGeometry args={[2.64, 0.09, 1.3]} />
            <meshStandardMaterial color="#4e5b54" metalness={0.42} roughness={0.35} />
          </mesh>

          {/* 3 choreographed sliding archive drawers */}
          <ArchiveDrawer yPos={0.68} label="GOVT SCHEMES" code="DIR-01" accent="#11A414" phase={0.0} />
          <ArchiveDrawer yPos={0.0} label="SSP & FORMS" code="DIR-02" accent="#22cf49" phase={2.1} />
          <ArchiveDrawer yPos={-0.68} label="AePS & DOCS" code="DIR-03" accent="#f97316" phase={4.2} />
        </group>

        {/* Glowing bilingual brand plaque floating above the archive vault */}
        <group ref={plaqueRef} position={[0, 1.62, 0.55]}>
          <mesh>
            <planeGeometry args={[3.55, 0.97]} />
            <meshBasicMaterial map={plaqueTex} transparent />
          </mesh>
        </group>

        {/* Floating metallic key (left) */}
        <group ref={keyRef} position={[-2.18, 0.35, 0.25]}>
          <MetallicKey />
        </group>

        {/* Floating verified emerald shield badge (right) */}
        <group ref={shieldRef} position={[2.12, -0.25, 0.3]}>
          <mesh>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial color="#075608" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh scale={[1.06, 1.08, 0.24]}>
            <boxGeometry args={[0.58, 0.68, 0.5]} />
            <meshStandardMaterial color="#11A414" emissive="#11A414" emissiveIntensity={0.45} metalness={0.45} />
          </mesh>
          <mesh position={[-0.08, -0.04, 0.14]} rotation={[0, 0, -0.7]}>
            <boxGeometry args={[0.22, 0.08, 0.04]} />
            <meshStandardMaterial color="#F0F3F5" emissive="#F0F3F5" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0.1, 0.04, 0.14]} rotation={[0, 0, 0.8]}>
            <boxGeometry args={[0.38, 0.08, 0.04]} />
            <meshStandardMaterial color="#F0F3F5" emissive="#F0F3F5" emissiveIntensity={0.4} />
          </mesh>
        </group>

        {/* Precision corner marker diamonds */}
        {[
          [-2.85, 1.85, -0.9, '#11A414'],
          [2.9, 1.65, -1.0, '#f97316'],
          [-2.65, -1.4, -0.9, '#5ee88b'],
          [2.75, -1.3, -1.0, '#11A414'],
        ].map(([x, y, z, color], i) => (
          <mesh key={i} position={[x as number, y as number, z as number]}>
            <octahedronGeometry args={[0.085, 0]} />
            <meshStandardMaterial color={color as string} emissive={color as string} emissiveIntensity={0.9} />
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
      camera={{ position: [0, 0.28, 6.7], fov: 44 }}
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
