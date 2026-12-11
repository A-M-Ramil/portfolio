import Image from "next/image";

import Experience from "./experience";
import Nav from "@/components/menu";
import { HeroHighlight_rev } from '@/components/ui/hero-reverse';
import { CursorTrail } from "@/components/ui/cursorTrail";
import FuzzyOverlay from "@/components/ui/fuzzyoverlay";



export default function about() {
  return (

   // <main  className="bg-60"
   <main  className=" bg-third relative overflow-hidden"
   >
    {/* Old green (#c5c69b) cursor trail, hidden for the dark theme (the other revamped pages don't use it):
    <CursorTrail>
    <div className="h-[4vh]"><Nav/></div>
   <div className="w-[100vw]"><Experience/></div>
   </CursorTrail>
    */}
    <div className="h-[4vh]"><Nav/></div>
   <div className="  w-[100vw]"><Experience/></div>
   <FuzzyOverlay />
   </main>


  );
}
