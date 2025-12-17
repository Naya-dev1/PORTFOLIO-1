import React from "react";
import linked from "../assets/bxl-linkedin.svg.png";
import git from "../assets/bxl-github.svg.png";
import profile from "../assets/WhatsApp Image 2025-09-10 at 21.25.20 (1).jpeg";
import insta from "../assets/bxl-instagram.svg.png";
import tweet from "../assets/tweet.png";
import cv from "../assets/bx-download.svg.png";
import Contact from "../components/Contact";
import { motion } from "motion/react";

const About = () => {
  return (
    <div>
      <div className=" px-4">
        <div className="lg:px-[108px] sm:px-[60px] flex lg:flex-row flex-col md:justify-between items-start md:mt-[160px] mt-[80px]">
          <h1 className="md:text-[101px] text-[57px] text-[#FFFFFF] leading-[90%]">
            ABOUT ME
          </h1>

          <div className="flex flex-col gap-10 md:gap-[48px]">
            <div className="md:w-[704px] flex flex-col gap-[16px] pe-[20px] ">
              <p className="md:text-[32px] text-[24px] text-[#FFFFFF] font-medium leading-[140%]">
                I am a full-stack developer passionate about creating
                interactive and engaging web experiences.
              </p>
              <p className="text-[18px] font-normal text-[#C7C7C7]">
                My journey into tech started with a love for reading novels and
                a fascination with how ideas take shape. This curiosity led me
                to programming, where I discovered the thrill of transforming
                abstract concepts into functional, user-friendly designs. Over
                time, I have built a solid foundation in both front-end and
                back-end development, constantly exploring new technologies and
                creative approaches. Coding for me is where logic meets
                creativity, and every project is an opportunity to innovate and
                learn.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <motion.div
                className="bg-[#D3E97A] py-5 md:pl-6 pl-4 pr-1 md:pr-[6px] h-[48px] md:h-[54px] gap-3 flex items-center rounded-[100px] cursor-pointer w-[212px] md:w-[244px] overflow-visible"
                variants={{
                  initial: {},
                  hover: {},
                }}
                initial="initial"
                whileHover="hover"
              >
                <p className="font-bold md:text-[16px] text-[14px] text-[#0A0A0A] uppercase">
                  Download Resume
                </p>

                <motion.div
                  variants={{
                    initial: { width: 10, height: 10 },
                    hover: {
                      width: 40,
                      height: 40,
                      transition: { duration: 0.2 },
                    },
                  }}
                  className="bg-[#0A0A0A] rounded-full flex justify-center items-center"
                >
                  <motion.a
                    href="/public/Stephanie-C.-Onyekwelibe-FlowCV-Resume-20251217 (1).pdf"
                    download
                    className="flex justify-center items-center"
                    variants={{
                      initial: { opacity: 0, scale: 0.5 },
                      hover: {
                        opacity: 1,
                        scale: 1,
                        transition: { delay: 0.1 },
                      },
                    }}
                  >
                    <img src={cv} alt="" className="w-5" />
                  </motion.a>
                </motion.div>
              </motion.div>

              <a
                href="https://www.linkedin.com/in/stephanie-onyekwelibe-97228323b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                className="bg-[#222222] md:w-[54px] md:h-[54px] w-[48px] h-[48px] rounded-[100px] flex justify-center items-center"
              >
                <img src={linked} alt="" />
              </a>
              <a
                href="https://github.com/Naya-dev1"
                target="_blank"
                className="bg-[#222222] md:w-[54px] md:h-[54px] w-[48px] h-[48px] rounded-[100px] flex justify-center items-center"
              >
                <img src={git} alt="" />
              </a>
            </div>
          </div>
        </div>

        <img
          src={profile}
          alt=""
          className="lg:px-[108px] sm:px-[60px] mt-[120px] w-full md:h-[700px] h-[343px] md:rounded-[16px] rounded-[8px]"
        />

        <div className="lg:px-[108px] sm:px-[60px] grid lg:grid-cols-2 gap-6 md:mt-10 mt-4 md:py-[80px] py-[64px] items-start">
          <h2 className="md:text-[76px] text-[43px] text-[#FFFFFF] font-normal leading-[100%]">
            MY CAPABILITIES
          </h2>

          <div className=" flex flex-col gap-[32px] ">
            <p className="text-[16px] md:text-[18px] md:leading-[150%] leading-[160%] text-[#C7C7C7]">
              I build responsive, user-friendly web applications and explore new
              tools and technologies to deliver clean, efficient, and scalable
              solutions.
            </p>

            <div className="flex flex-wrap  text-[#FFFFFF] gap-4  uppercase  ">
              <p className="md:w-[124px] w-[87px] flex justify-center items-center border h-[56px] border-[#484848] rounded-[100px] font-bold  text-[16px]">
                HTML
              </p>
              <p className="md:w-[114px] w-[78px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                CSS
              </p>
              <p className="md:w-[175px] w-[131px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                Javascript
              </p>
              <p className="md:w-[141px] w-[102px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                Node.js{" "}
              </p>
              <p className="md:w-[197px] w-[151px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                Accessibility
              </p>
              <p className="md:w-[129px] w-[91px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                Figma
              </p>
              <p className="md:w-[192px] w-[146px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                Tailwind Css
              </p>

              <p className="md:w-[141px] w-[102px] flex justify-center items-center border h-[56px]  border-[#484848] rounded-[100px] font-bold  text-[16px]">
                React.js
              </p>
            </div>
          </div>
        </div>

        <hr className="text-[#484848] " />

        <div className=" lg:px-[108px] sm:px-[60px] grid lg:grid-cols-2 md:gap-6 gap-[32px] md:py-[80px] py-[64px] items-start">
          <h2 className="md:text-[76px] text-[43px] md:tracking-0 tracking-[-2px] text-[#FFFFFF] font-normal leading-[100%]">
            MY EXPERIENCE
          </h2>
          <div className="flex flex-col md:gap-[80px] gap-10">
            <div className="flex flex-col md:gap-4 gap-3">
              <div>
                <div className="flex md:flex-row flex-col gap-1 md:gap-0 md:justify-between md:items-center">
                  <h4 className="md:text-[24px] text-[18px]  text-[#FFFFFF] font-medium">
                    Full-Stack Intern
                  </h4>
                  <p className="text-[#C7C7C7] font-normal text-[16px] md:text-[18px]">
                    Nov 2025 — Present
                  </p>
                </div>

                <p className="text-[#D3E97A] mt-1 md:mt-0 font-normal text-[16px] md:text-[18px]">
                  Tech Studio Academy
                </p>
              </div>
              <p className="text-[#C7C7C7] leading-[160%] md:leading-[150%] font-normal text-[16px] md:text-[18px]">
                Currently interning at Tech Studio, completing hands-on
                full-stack development tasks. Building responsive, interactive
                web applications while adhering to best practices for
                accessibility and scalable design.
              </p>
            </div>
            <div className="flex flex-col md:gap-4 gap-3">
              <div>
                <div className="flex md:flex-row flex-col gap-1 md:gap-0 md:justify-between md:items-center">
                  <p className="md:text-[24px] text-[18px] text-[#FFFFFF] font-medium">
                    Full-Stack Web Development Training
                  </p>
                  <p className="text-[#C7C7C7] font-normal text-[16px] md:text-[18px]">
                    Apr 2025 — Aug 2025
                  </p>
                </div>
                <p className="text-[#D3E97A] mt-1 md:mt-0 font-normal text-[16px] md:text-[18px]">
                  Tech Studio Academy
                </p>
              </div>
              <p className="text-[#C7C7C7] font-normal text-[16px] md:text-[18px]">
                Completed an intensive full-stack web development program at
                Tech Studio Academy, gaining hands-on experience through
                multiple projects. Learned best practices for accessibility,
                responsive design, and preparing for real-world software
                development challenges.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="contact">
        <Contact />
      </div>
    </div>
  );
};

export default About;
