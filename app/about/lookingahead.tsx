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
  const images = ["/about/business.gif", "/about/business2.gif"];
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
              Looking Ahead
            </h4>
            <h6
              // className="text-lg md:text-1xl  font-extrabold text-center mb-8"
              className="text-sm md:text-base uppercase tracking-[0.2em] text-[#A3A3A3] text-center mb-8"
            >
              {" "}
              My Aspirations - Vision & Future Goals
            </h6>
            <div className="flex justify-center items-center mb-4">
              {images.map((image, idx) => (
                <motion.div
                  key={"images" + idx}
                  style={{
                    rotate: Math.random() * 20 - 10,
                  }}
                  whileHover={{
                    scale: 1.1,
                    rotate: 0,
                    zIndex: 1000,
                  }}
                  whileTap={{
                    scale: 1.1,
                    rotate: 0,
                    zIndex: 1000,
                  }}
                  className="rounded-xl -mr-4 mt-4 p-1  bg-[#1f1f1f] border border-black flex-shrink-0 overflow-hidden"
                >
                  <Image
                    src={image}
                    alt="bali images"
                    width="900"
                    height="1200"
                    unoptimized
                    className="rounded-lg max-h-[15rem] w-[100%]  object-cover flex-shrink-0"
                  />
                </motion.div>
              ))}
            </div>
            <MaskContainer
              revealText={
                <p
                  // className="py-10 text-justify bg-black text-white leading-5 text-pretty text-sm  gap-x-4 gap-y-6 tracking-wide  items-start justify-start w-[100%] mx-auto"
                  className="py-10 text-left text-[#C4C4C4] leading-7 text-pretty text-sm gap-x-4 gap-y-6 tracking-wide items-start justify-start w-[100%] mx-auto"
                >
                  As I look to the future, I see myself evolving into an
                  entrepreneur who has successfully launched innovative
                  businesses that make a meaningful impact. My passion for
                  blockchain and emerging technologies drives this vision, and
                  I’m committed to pushing the boundaries of what’s possible in
                  this space.
                  <p className="mb-4" />
                  {/* OLD (outdated, and too close to the thesis topic):
                  In the near term, I’m focused on securing a remote job as a
                  blockchain developer, where I can contribute to cutting-edge
                  projects and continue honing my skills. Simultaneously, I’m
                  eager to delve deeper into research, particularly at the
                  intersection of blockchain and AI, with the goal of writing a
                  research paper in this field within the next year or so.
                  */}
                  Right now I’m building my research career as a Research
                  Assistant at BRAC University, working towards publishing at
                  top-tier conferences, while continuing to build in the Web3
                  space.
                  <p className="mb-4" />
                  Long-term, I aspire to pursue both a master’s and a Ph.D.
                  abroad, specializing in blockchain or a related
                  interdisciplinary field. This academic journey will not only
                  deepen my expertise but also equip me with the knowledge and
                  insights to lead future innovations.
                  <p className="mb-4" />
                  The road ahead is full of exciting possibilities, and I’m
                  eager to embrace the challenges and opportunities that come my
                  way.
                </p>
              }
              size={30}
              revealSize={500}
            >
              <p
                // className="text-1"
                className="text-[#E5E5E5]"
              >
                The most unlucky entrepreneur <br />
                will be Me.
              </p>
            </MaskContainer>
          </ModalContent>
          <ModalFooter className="gap-4">
            <a
              href="/contacts"
              // className="bg-black text-white dark:bg-white dark:text-black text-sm px-4 py-1 rounded-md border border-[#1f1f1f] w-28"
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
