import Image from "next/image";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";
import Project from "./project2";
import Nav from "@/components/menu";
import { HeroHighlight } from "@/components/ui/hero-highlight";

export default function about() {
  return (
    <main
      // className=" bg-third
      // "
      className=" bg-third relative overflow-hidden max-sm:![overflow:clip]
   "
    >
      <div className="h-[4vh]">
        <Nav />
      </div>
      {/* <div className=" h-full w-[100vw]"> */}
      {/* hover dots, same as the Services page */}
      <HeroHighlight dotClassName="bg-dot-thick-neutral-700" containerClassName="block" className="z-auto">
        <div className="  w-[100vw]">
          <Project />
        </div>
      </HeroHighlight>
      <FuzzyOverlay />
    </main>
  );
}
