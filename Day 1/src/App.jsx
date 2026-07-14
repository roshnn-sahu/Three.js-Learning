import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";

const App = () => {
  return (
    <>
      <div className="h-screen w-full fixed z-30">
        <Canvas>
          <OrbitControls enableZoom={false} />
          <mesh>
            <boxGeometry />
            <meshBasicMaterial color="red" />
          </mesh>
        </Canvas>
      </div>
    </>
  );
};

export default App;
