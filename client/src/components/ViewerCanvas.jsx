import { useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Bounds,
  Center,
  ContactShadows,
} from "@react-three/drei";
import { MOUSE } from "three";
import { Suspense } from "react";
import Model from "./Model";

function StationPreset({ station, controlsRef }) {
  const { camera } = useThree();

  useEffect(() => {
    const controls = controlsRef?.current;
    if (!controls) return;

    const presets = {
      1: [4.2, 2.2, 4.2],
      2: [0, 2.6, 5.2],
      3: [-4.2, 2.2, 4.2],
      4: [4.8, 3.2, 0],
    };

    const nextPosition = presets[station] || presets[1];
    camera.position.set(nextPosition[0], nextPosition[1], nextPosition[2]);
    controls.target.set(0, 0, 0);
    controls.update();
  }, [camera, controlsRef, station]);

  return null;
}

export default function ViewerCanvas({
  modelUrl,
  backgroundColor = "#0a0a0a",
  controlsRef,
  station = 1,
  autoRotate = false,
  canvasRef,
}) {
  return (
    <Canvas
      camera={{ position: [3, 2, 3], fov: 45 }}
      shadows
      onCreated={({ gl }) => {
        if (canvasRef) {
          canvasRef.current = gl.domElement;
        }
      }}
    >
      <color attach="background" args={[backgroundColor]} />

      <ambientLight intensity={1.5} />

      <directionalLight
        castShadow
        intensity={4}
        position={[5, 10, 5]}
      />

      <Suspense fallback={null}>
        <Environment preset="studio" />

        <Bounds fit clip observe margin={1.2}>
          <Center>
            <Model url={modelUrl} />
          </Center>
        </Bounds>

        <StationPreset station={station} controlsRef={controlsRef} />

        <ContactShadows
          opacity={0.4}
          scale={20}
          blur={2}
          far={10}
        />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan
        enableZoom
        enableRotate
        autoRotate={autoRotate}
        autoRotateSpeed={1.2}
        enableDamping
        dampingFactor={0.08}
        mouseButtons={{
          LEFT: MOUSE.ROTATE,
          MIDDLE: MOUSE.DOLLY,
          RIGHT: MOUSE.PAN,
        }}
      />
    </Canvas>
  );
}