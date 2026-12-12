import Image from "next/image";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";
import Service from "./services";
import Nav from "@/components/menu";
import { HeroHighlight } from "@/components/ui/hero-highlight";

export default function about() {
  return (
    <main
      // className=" bg-60
      // "
      className=" bg-third relative overflow-hidden max-sm:![overflow:clip]
   "
    >
      <div className="h-[4vh]">
        <Nav />
      </div>

      <div className=" w-[100vw]">
        <Service />
      </div>
      <FuzzyOverlay />
    </main>
  );
}
