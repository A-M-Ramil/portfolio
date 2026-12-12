"use client";
import { useEffect, useRef, useState } from "react";
import { useScroll } from "framer-motion";
import { Separator } from "@/components/ui/seperator";
import { KineticText } from "@/components/ui/texty";
import BubbleText from "@/components/ui/textBubble";
import Project2 from "./project2_details";

const Home = () => {
  const refA = useRef<HTMLDivElement>(null);
  const refB = useRef<HTMLDivElement>(null);
  const refC = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      if (refA.current && refB.current) {
        const sectionAHeight = refA.current.offsetHeight;
        const isSticky = latest > sectionAHeight;
        setSticky(isSticky);
      }
    });
  }, [scrollY]);

  return (
    <div className="snap-y mx-2 snap-mandatory   no-scrollbar">
      {/* ---- OLD HEADER (light theme, BubbleText) — kept for reference ----
      <section
        ref={refA}
        className="h-[29.33vh] md:h-[15vh]  xl:h-[29.33vh] snap-center "
      >
        <div className="flex items-end md:justify-center h-[29.33vh] md:h-[15vh] xl:h-[29.33vh]">
          <h1
            className="text-[31vw] leading-[6.9rem] tracking-[-.6rem] min-[460px]:text-[27vw] min-[520px]:text-[23vw] sm:text-[19vw]
        md:text-[16.5vw] md:leading-[8rem] lg:text-[12vw] xl:tracking-[-0.9rem] 2xl:tracking-[-1.6rem] lg:leading-[9rem]  xl:leading-[13rem] 2xl:text-[14vw] min-[1900px]:leading-none  text-black"
          >
            <BubbleText text="Munim Ramil" />
          </h1>
        </div>
        <Separator orientation="horizontal" />
      </section>

      <section
        ref={refB}
        className={`xl:h-[24vh] h-[17vh] pt-2  md:h-[15vh] flex flex-col   ${
          sticky ? "sticky " : ""
        }`}
      >
        {" "}
        <div
          className="items-end text-[27.5vw] leading-[6.9rem] tracking-[-.6rem] min-[460px]:text-[27vw] min-[520px]:text-[23vw] sm:text-[19vw]
      md:text-[16.5vw] md:leading-[8rem] lg:text-[12vw] overflow-y-clip lg:leading-[9rem] md:justify-center  xl:leading-[13rem] 2xl:text-[14vw] min-[1900px]:leading-none flex   text-black  h-[24vh] "
        >
          <BubbleText text="CrowdEther" />
        </div>
        <Separator orientation="horizontal" />
      </section>
      ---- END OLD HEADER ---- */}

      <section ref={refA} className="h-[29.33vh] max-sm:h-[19vh] snap-center ">
        <div className="flex items-end md:justify-center  h-[29vh] max-sm:h-[19vh]">
          <div
            // old: className="font-playfair text-[29vw] tracking-[-.6rem] min-[460px]:text-[27vw] lg:tracking-tighter min-[520px]:text-[23vw] sm:text-[19vw] md:text-[16.5vw] lg:text-[11vw] 2xl:text-[14vw] leading-none text-white"
            className=" font-playfair text-[29vw] tracking-[-.6rem]  min-[460px]:text-[27vw] lg:tracking-tighter min-[520px]:text-[23vw] sm:text-[19vw]
        md:text-[16.5vw]  lg:text-[min(11vw,22vh)] leading-none  text-white max-sm:!text-[15.5vw] max-sm:!tracking-[-0.02em]"
          >
            <KineticText text="munim ramil" />
          </div>
        </div>
        <Separator orientation="horizontal" />
      </section>

      <section
        ref={refB}
        className={`h-[24vh] max-sm:h-[13vh] max-sm:!sticky max-sm:top-[calc(var(--nav-h)-6vh)] max-sm:z-40 max-sm:transition-colors max-sm:duration-300 items-end max-sm:items-start   flex flex-col  ${sticky ? "sticky max-sm:bg-black/70 max-sm:backdrop-blur-md" : ""}`}
      >
        <div
          // old: className="font-playfair text-[15vw] min-[460px]:text-[15vw] min-[520px]:text-[15vw] sm:text-[10vw] md:text-[10vw] lg:tracking-tighter lg:text-[8vw] md:justify-center 2xl:text-[6vw] flex items-end text-white h-[24vh]"
          className=" font-playfair text-[15vw] min-[460px]:text-[15vw] min-[520px]:text-[15vw] sm:text-[10vw]
        md:text-[10vw] lg:tracking-tighter lg:text-[min(7vw,14vh)]  md:justify-center  flex items-end  text-white  h-[24vh] max-sm:h-[13vh] max-sm:!text-[10vw] max-sm:!tracking-[-0.01em] "
        >
          <KineticText text="CrowdEther" />
        </div>
        <Separator orientation="horizontal" />
      </section>
      <section className=" pt-3 no-scrollbar scroll-smooth ">
        <Project2 />
      </section>
    </div>
  );
};

export default Home;
