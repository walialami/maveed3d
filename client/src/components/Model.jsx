import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";

export default function Model({ url }) {
  const { scene } = useGLTF(url);

  const clonedScene = useMemo(() => scene.clone(), [scene]);

  return <primitive object={clonedScene} />;
}