import Image from "next/image";

import Contact from "./contact";
import Nav from "@/components/menu";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";
export default function about() {
  return (
    <main
      // className=" bg-black relative overflow-hidden
      className=" bg-third relative overflow-hidden max-sm:![overflow:clip]
   "
    >
      <div className="h-[4vh]">
        <Nav />
      </div>
      {/* hover dots, same as the Services page */}
      <HeroHighlight dotClassName="bg-dot-thick-neutral-700" containerClassName="block" className="z-auto">
        <div className=" w-[100vw]">
          <Contact />
        </div>
      </HeroHighlight>
      <FuzzyOverlay />
    </main>
  );
}
