import { useFrame } from "@react-three/fiber";
import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ThreeDBlock = () => {
  const cubeRef = React.useRef();
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    cubeRef.current.rotation.y = time;
    cubeRef.current.rotation.x = time * 0.5;
  });

  useGSAP(() => {
    gsap.fromTo(
      cubeRef.current.position,
      {
        z: 20,
        x: 8,
      },
      {
        z: 0,
        x: 0,
        duration: 1,
        ease: "power2.out",
      
      },
    );
  });

  return (
    <>
      <mesh ref={cubeRef} scale={1.5}>
        <boxGeometry />
        <meshBasicMaterial color="#gray" />
      </mesh>
    </>
  );
};

export default ThreeDBlock;
