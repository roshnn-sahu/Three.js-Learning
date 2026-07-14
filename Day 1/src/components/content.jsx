import React from "react";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
gsap.registerPlugin(SplitText);
const Content = () => {
  const textRef = React.useRef();

  useGSAP(() => {
    const text = new SplitText(textRef.current, { type: "chars" });
    gsap.fromTo(
      text.chars,
      {
        yPercent: 100,
      },
      {
        yPercent: 0,
        duration: 1,
        ease: "power2.out",

        stagger: {
          each: 0.1,
          from: "center",
        },
      },
    );
  });

  return (
    <div className="h-screen w-full flex justify-center items-center bg-purple-400 px-5">
      <h1 ref={textRef} className="text-[8rem] font-bold text-white">
        Hola Amigo
      </h1>
    </div>
  );
};

export default Content;
