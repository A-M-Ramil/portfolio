import Image from "next/image";

import Project from "./projects";
import Nav from "@/components/menu";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";

export default function about() {
  return (
    <main
      className=" bg-third relative overflow-hidden max-sm:![overflow:clip]
   "
    >
      {" "}
      <FuzzyOverlay />
      <div className="h-[4vh]">
        <Nav />{" "}
      </div>
      {/* hover dots, same as the Services page */}
      <HeroHighlight dotClassName="bg-dot-thick-neutral-700" containerClassName="block" className="z-auto">
        <div className=" w-[100vw]">
          <Project />
        </div>
      </HeroHighlight>
    </main>
  );
}
