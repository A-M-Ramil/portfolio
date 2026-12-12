import { HeroHighlight } from "@/components/ui/hero-highlight";
import Image from "next/image";

import Experience from "./experience";
import Nav from "@/components/menu";
import { HeroHighlight_rev } from '@/components/ui/hero-reverse';
import { CursorTrail } from "@/components/ui/cursorTrail";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";



export default function about() {
  return (

   // <main  className="bg-60"
   <main  className=" bg-third relative overflow-hidden max-sm:![overflow:clip]"
   >
    {/* Old green (#c5c69b) cursor trail, hidden for the dark theme (the other revamped pages don't use it):
    <CursorTrail>
    <div className="h-[4vh]"><Nav/></div>
   <div className="w-[100vw]"><Experience/></div>
   </CursorTrail>
    */}
    <div className="h-[4vh]"><Nav/></div>
   {/* hover dots, same as the Services page */}
   <HeroHighlight dotClassName="bg-dot-thick-neutral-700" containerClassName="block" className="z-auto">
     <div className="  w-[100vw]"><Experience/></div>
   </HeroHighlight>
   <FuzzyOverlay />
   </main>


  );
}
