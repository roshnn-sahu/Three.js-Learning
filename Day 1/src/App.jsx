import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import React from "react";
import ThreeDBlock from "./components/3d-block";
import Content from "./components/content";

const App = () => {
  return (
    <>
      <Content />
      <div className="h-screen w-full fixed z-30 inset-0">
        <Canvas>
          <OrbitControls enableZoom={false} />
          <ThreeDBlock />
        </Canvas>
      </div>
    </>
  );
};

export default App;
