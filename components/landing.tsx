"use client";
import { Separator } from "@/components/ui/seperator";
import { useEffect, useRef, useState } from "react";

import { FlipWords } from "./ui/flip-words";
import PhotoTrail from "./ui/photoTrail";
import BubbleText from "@/components/ui/textBubble";
import { MorphingText } from "@/components/ui/morphing";
import { KineticText } from "@/components/ui/texty";

export default function Landing() {
  const word = [
    "R e s e a r c h e r",
    "D e v e l o p e r",
    "B l o c k c h a i n",
    "S E O  S p e c i a l i s t",
    "G a m e r",
  ];
  const words = [
    "R e s e a r c h e r",
    "D e v e l o p e r",
    "W e b 3   N a t i v e",
    "G r o w t h",
    "S E O",
    "G a m e r",
  ];

  // Phones: the letter-spaced words have to be tiny to fit, so use plain ones there
  const phoneWords = ["Researcher", "Developer", "Web3 Native", "Growth", "SEO", "Gamer"];
  const [isPhone, setIsPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsPhone(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const refA = useRef<HTMLDivElement>(null);
  const refB = useRef<HTMLDivElement>(null);
  const refC = useRef<HTMLDivElement>(null);
  return (
    <div className="snap-y mx-2 snap-mandatory   no-scrollbar">
      <section ref={refA} className="h-[29vh] max-sm:h-[30vh] snap-center ">
        <div className="flex items-end md:justify-center h-[29vh] max-sm:h-[30vh]">
          <div
            // old: className="font-playfair text-[29vw] tracking-[-.6rem] min-[460px]:text-[27vw] lg:tracking-tighter min-[520px]:text-[23vw] sm:text-[19vw] md:text-[16.5vw] lg:text-[11vw] 2xl:text-[14vw] leading-none text-white"
            className=" font-playfair text-[29vw] tracking-[-.6rem]  min-[460px]:text-[27vw] lg:tracking-tighter min-[520px]:text-[23vw] sm:text-[19vw] 
        md:text-[16.5vw]  lg:text-[min(11vw,22vh)] leading-none  text-white max-sm:!text-[29vw] max-sm:!tracking-[-0.03em] max-sm:!leading-[0.85]"
          >
            <KineticText text="munim ramil" />
          </div>
        </div>

        <Separator orientation="horizontal" />
      </section>

      <section
        ref={refB}
        className="h-[33.33vh]   flex flex-col  
      "
      >
        <div className=" w-screen h-[33vh] ">
          <PhotoTrail />
        </div>
        <Separator orientation="horizontal" />
      </section>

      <section className=" h-[32vh] max-sm:h-[27vh] overflow-hidden max-sm:flex max-sm:flex-col max-sm:justify-center">
        <div
          // old: className="text-[26vw] tracking-[-.6rem] min-[460px]:text-[27vw] min-[520px]:text-[23vw] sm:text-[19vw] md:text-[16.5vw] font-playfair md:leading-[8rem] lg:text-[12vw] lg:leading-[9rem] xl:leading-[13rem] 2xl:text-[14vw] min-[1900px]:leading-none md:flex md:justify-center font-extrabold mx-auto text-white"
          // same size formula as "munim ramil" above, so both scale together
          className=" text-[26vw]  tracking-[-.6rem] min-[460px]:text-[27vw] min-[520px]:text-[23vw] sm:text-[19vw]
        md:text-[16.5vw] font-playfair md:leading-[8rem] lg:text-[min(11vw,22vh)] lg:leading-none  md:flex md:justify-center   font-extrabold mx-auto text-white max-sm:!text-[17.5vw] max-sm:!tracking-[-0.02em] max-sm:whitespace-nowrap max-sm:w-full"
        >
          <MorphingText texts={isPhone ? phoneWords : words} className="max-sm:h-[18vw]" />
        </div>
      </section>
    </div>
  );
}
