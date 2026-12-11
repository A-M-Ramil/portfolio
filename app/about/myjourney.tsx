"use client";
import React from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalTrigger,
} from "@/components/ui/modal";
import Image from "next/image";
import { motion } from "framer-motion";
import { MaskContainer } from "@/components/ui/mask";

export default function AnimatedModalDemo() {
  const images = ["/k.jpg", "/k.jpg", "/k.jpg", "/k.jpg"];
  return (
    <div className=" text-white ">
      <Modal>
        <ModalTrigger className="bg-black text-white border-[#1f1f1f] border flex justify-center group/modal-btn">
          <span className=" text-center ">Learn More</span>
        </ModalTrigger>

        <ModalBody>
          <ModalContent>
            <h4
              // className="text-lg md:text-2xl  font-extrabold text-center mb-8"
              className="font-playfair text-2xl md:text-4xl text-[#E5E5E5] text-center mb-4"
            >
              My Story!
            </h4>
            <h6
              // className="text-lg md:text-1xl  font-extrabold text-center mb-8"
              className="text-sm md:text-base uppercase tracking-[0.2em] text-[#A3A3A3] text-center mb-8"
            >
              From Curiosity to Code - My Journey
            </h6>
            <div className="flex justify-center ">
              <Image
                src={"/about/MUnim.gif"}
                alt="bali images"
                width="900"
                height="1200"
                unoptimized
                className="rounded-lg h-fit w-[100%] opacity-60 object-cover flex-shrink-0"
              />
            </div>
            <MaskContainer
              revealText={
                <p
                  // className="py-10 text-justify bg-black text-white leading-5 text-pretty text-sm  gap-x-4 gap-y-6 tracking-wide  items-start justify-start w-[100%] mx-auto"
                  className="py-10 text-left text-[#C4C4C4] leading-7 text-pretty text-sm gap-x-4 gap-y-6 tracking-wide items-start justify-start w-[100%] mx-auto"
                >
                  From a young age, I was always that kid who couldn’t get
                  enough of gaming, tinkering with software, and exploring all
                  things tech. Yet, despite my fascination with technology, I
                  never really saw myself as someone who would dive into the
                  world of computer science. I had my heart set on becoming a
                  nuclear engineer and also nurtured a deep love for business.
                  <br />
                  {/* OLD:
                  Life, however, had different plans. The pandemic threw a
                  wrench in my ambitions to study nuclear physics abroad. But
                  looking back, I now see it as a blessing in disguise. With no
                  clear path ahead, I found myself stepping into the world of
                  Computer Science and Engineering (CSE). What started as a
                  backup plan quickly turned into a passion.
                  */}
                  Life, however, had different plans. As part of the 2020
                  batch, the pandemic halted the scholarships I was counting on
                  to study abroad. I joined BRAC University to study Computer
                  Science and Engineering (CSE), planning to transfer out, but
                  what started as a backup plan quickly turned into a passion. The thrill of
                  solving problems, building projects, and diving into the
                  intricacies of software has made this journey incredibly
                  rewarding—and honestly, it feels more like play than work.
                  <br />
                  Interestingly, my background wasn’t purely academic before
                  university. I had already dabbled in graphic design, mastering
                  tools like Illustrator and Photoshop, along with HTML, CSS,
                  and even some C programming. I also had a knack for using
                  Canva and basic Microsoft Office tools.
                  <br />
                  {/* OLD:
                  Now, I find myself in a place where my love for business and
                  computer science coexists harmoniously. Each day in CSE feels
                  like an adventure, and achieving high scores comes naturally
                  when you’re doing something you genuinely enjoy.
                  */}
                  Now, I find myself in a place where my love for business and
                  computer science coexists harmoniously.
                  <br />
                  In July 2026 I officially completed my BSc in CSE. Looking
                  back, I’ve come to embrace Nietzsche’s <em>Amor Fati</em>: not
                  just accepting what happened, but loving it, because every
                  detour led me here.
                </p>
              }
              size={30}
              revealSize={500}
            >
              <p
                // className="text-1"
                className="text-[#E5E5E5]"
              >
                Made a lot of mistakes, which made me &quot;ME&rdquo;
              </p>
            </MaskContainer>
          </ModalContent>
          <ModalFooter className="gap-4">
            <a
              href="/contacts"
              // className="bg-black text-white dark:bg-white dark:text-black text-sm px-4 py-1 rounded-md border border-black w-28"
              className="text-center text-sm font-bold px-5 py-2 rounded-xl whitespace-nowrap bg-[#E5E5E5] text-black border border-[#E5E5E5] transition-all duration-300 hover:shadow-[0_0_20px_rgba(229,229,229,0.3)]"
            >
              Contact Me
            </a>
          </ModalFooter>
        </ModalBody>
      </Modal>
    </div>
  );
}
