import Image from "next/image";

import Contact from "./contact";
import Nav from "@/components/menu";
import { HeroHighlight } from "@/components/ui/hero-highlight";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";
export default function about() {
  return (
    <main
      // className=" bg-black relative overflow-hidden
      className=" bg-third relative overflow-hidden
   "
    >
      <div className="h-[4vh]">
        <Nav />
      </div>
      <div className=" w-[100vw]">
        <Contact />
      </div>
      <FuzzyOverlay />
    </main>
  );
}
