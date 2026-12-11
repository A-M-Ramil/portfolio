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
import { MaskContainer } from "@/components/ui/mask";

export default function AnimatedModalDemo() {
  return (
    <div className=" text-white ">
      <Modal>
        <ModalTrigger className="bg-black  text-white border-[#1f1f1f] border flex justify-center group/modal-btn">
          <span className=" text-center ">Learn More</span>
        </ModalTrigger>

        <ModalBody>
          <ModalContent>
            <h4
              // className="text-lg md:text-2xl  font-extrabold text-center mb-8"
              className="font-playfair text-2xl md:text-4xl text-[#E5E5E5] text-center mb-4"
            >
              Who I Am!
            </h4>
            <h6
              // className="text-lg md:text-1xl  font-extrabold text-center mb-8"
              className="text-sm md:text-base uppercase tracking-[0.2em] text-[#A3A3A3] text-center mb-8"
            >
              Tech Enthusiast & Developer - My Introduction
            </h6>
            <div className="flex justify-center ">
              <Image
                src={"/whoamI.jpg"}
                alt="bali images"
                width="900"
                height="1200"
                className="rounded-lg h-fit w-[100%] opacity-50 object-cover flex-shrink-0"
              />
            </div>
            <MaskContainer
              revealText={
                <p
                  // className="py-10 text-justify bg-black text-white leading-5 text-pretty text-sm  gap-x-4 gap-y-6 tracking-wide  items-start justify-start w-[100%] mx-auto"
                  className="py-10 text-left text-[#C4C4C4] leading-7 text-pretty text-sm gap-x-4 gap-y-6 tracking-wide items-start justify-start w-[100%] mx-auto"
                >
                  {/* OLD (third year / 3.9+ CGPA, now outdated):
                  Hi there! I’m a passionate Web3 enthusiast on a journey to
                  become a full-stack Web3 developer. With a solid grounding in
                  Next.js and Tailwind CSS, I’ve been diving deep into the world
                  of decentralized applications, using tools like Foundry for
                  Solidity and working with the Ethereum Virtual Machine (EVM).
                  <br />
                  I’ve also tinkered with Python and Pygame for some fun game
                  projects and have dabbled in C++ and C# for Unity. Currently,
                  I’m in my third year of undergrad, holding a 3.9+ CGPA, and
                  always eager to learn something new.
                  <br />
                  */}
                  Hi there! I’m a Computer Science and Engineering graduate from
                  BRAC University (CGPA 3.85), now working there as a Research
                  Assistant on Self-Sovereign Identity and Decentralized
                  Identity. I build full-stack Web3 applications with Next.js,
                  TypeScript and Tailwind CSS on the front end and Solidity and
                  Foundry on the EVM side, and I use Python and Docker every
                  day.
                  <br />
                  I’ve also tinkered with Python and Pygame for some fun game
                  projects and have dabbled in C++ and C# for Unity, and
                  I’m always eager to learn something new.
                  <br />
                  My love for tech comes from a place of curiosity and
                  creativity, and I’m always looking for ways to push the
                  boundaries of what’s possible. If you’re interested in the
                  intersection of Web3, development, and innovation, we might
                  just have a lot to talk about!
                </p>
              }
              size={30}
              revealSize={300}
            >
              {/* <p className="text-1">3rd Year Cool Undergrad Student</p> */}
              <p className="text-[#E5E5E5]">Research Assistant @ BRACU</p>
            </MaskContainer>
          </ModalContent>
          <ModalFooter className="gap-4">
            <a
              href="/contacts"
              // className="bg-black text-white  dark:bg-white dark:text-black text-sm px-4 py-1 rounded-md border border-[#1f1f1f] w-28"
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
