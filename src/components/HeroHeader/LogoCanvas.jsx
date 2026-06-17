import React, { Suspense, useRef } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { Environment, ContactShadows, useGLTF } from '@react-three/drei';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader';
import { LOGO_SIZE } from '../../constants';

function Rotating({ children }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) return;
    groupRef.current.rotation.y += 0.009;
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.10;
    groupRef.current.rotation.z = Math.cos(t * 0.22) * 0.04;
  });
  return <group ref={groupRef}>{children}</group>;
}

function TransparentBg() {
  useFrame(({ gl, scene }) => {
    gl.setClearColor(0x000000, 0);
    scene.background = null;
  });
  return null;
}

function GLBModel() {
  const { scene } = useGLTF('/models/logo-opt.glb');
  return <primitive object={scene} />;
}

function OBJModel() {
  const obj = useLoader(OBJLoader, '/models/logo.obj');
  return <primitive object={obj} />;
}

function BoxFallback() {
  return (
    <mesh>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial metalness={0.8} roughness={0.15} color="#ffffff" />
    </mesh>
  );
}

class ModelBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <Suspense fallback={<BoxFallback />}>
          <OBJModel />
        </Suspense>
      );
    }
    return this.props.children;
  }
}

export default function LogoCanvas({ scale = 1, position = [0, 0, 0], showShadow = true }) {
  return (
    <Canvas
      size={{ width: LOGO_SIZE, height: LOGO_SIZE }}
      camera={{ position: [0, 0.3, 14], fov: 50 }}
      gl={{
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      }}
      shadows={false}
      frameloop="always"
      style={{
        position: 'absolute',
        top: '-35%', left: '-35%',
        width: '170%', height: '170%',
        background: 'transparent',
        pointerEvents: 'none',
      }}
    >
      <TransparentBg />
      <Environment preset="city" />
      <ambientLight intensity={1.3} />
      <directionalLight position={[5, 8, 5]} intensity={2.8} color="#ffffff" />
      <directionalLight position={[-4, -2, 4]} intensity={0.9} color="#ddeeff" />
      <pointLight position={[0, 1, 6]} intensity={3.5} color="#ffffff" />
      
      <group position={position} scale={scale}>
        <Rotating>
          <Suspense fallback={<BoxFallback />}>
            <ModelBoundary>
              <GLBModel />
            </ModelBoundary>
          </Suspense>
        </Rotating>
      </group>
      
      {showShadow && (
        <ContactShadows position={[0, -2.0, 0]} opacity={0.3} scale={6} blur={2.2} far={3} />
      )}
    </Canvas>
  );
}
