import React from "react";
import linked from "../assets/bxl-linkedin.svg.png";
import git from "../assets/bxl-github.svg.png";
import arrow from "../assets/Vector 2.png";
import profile from "../assets/WhatsApp Image 2025-09-10 at 21.25.20 (1).jpeg";
import { motion } from "motion/react";

const Home = () => {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.warn(`No element found with id="${id}"`);
    }
  };

  return (
    <div>
      <div className="lg:px-[108px] sm:px-[60px] px-4 flex lg:flex-row flex-col md:gap-[80px] gap-[64px] items-center mt-[30px]">
        <div className="lg:w-[544px] pb-[22px]  flex flex-col md:gap-10 gap-[32px]">
          <h1 className=" text-[#FFFFFF] lg:text-[101px] sm:text-[106px] text-[57px] leading-[90%]">
            HI, I AM ONYEKWELIBE STEPHANIE.
          </h1>
          <p className="text-[#C7C7C7] md:text-[18px] text-[16px] md:leading-[150%] leading-[160%] ">
            I’m a frontend developer passionate about crafting modern,
            responsive, and interactive web experiences. I focus on building
            clean, functional interfaces that are both creative and
            user-friendly.
          </p>

          <div className="flex items-center gap-4">
            <motion.div
              onClick={() => scrollToSection("contact")}
              className="bg-[#D3E97A] h-[48px] w-[163px] md:w-[187px] flex items-center gap-3 md:pl-6 pl-4 pr-[5px] rounded-[100px] cursor-pointer overflow-visible"
              variants={{
                initial: {},
                hover: {},
              }}
              initial="initial"
              whileHover="hover"
            >
              <span className="font-bold md:text-[16px] text-[14px] text-[#0A0A0A]">
                CONTACT ME
              </span>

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
                <motion.img
                  src={arrow}
                  className="w-3"
                  variants={{
                    initial: { opacity: 0, scale: 0.5 },
                    hover: {
                      opacity: 1,
                      scale: 1,
                      transition: { delay: 0.1 },
                    },
                  }}
                />
              </motion.div>
            </motion.div>

            <a
              href="https://www.linkedin.com/in/stephanie-onyekwelibe-97228323b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              className="bg-[#222222] w-[54px] h-[54px] rounded-[100px] flex justify-center items-center"
            >
              <img src={linked} alt="" />
            </a>
            <a
              href="https://github.com/Naya-dev1"
              target="_blank"
              className="bg-[#222222] w-[54px] h-[54px] rounded-[100px] flex justify-center items-center"
            >
              <img src={git} alt="" />
            </a>
          </div>
        </div>

        <img
          src={profile}
          alt=""
          className="md:w-[600px] md:h-[700px] h-[400px] bg-[#C7C7C7] w-full rounded-[16px]"
        />
      </div>

      <hr className="text-[#484848] md:mt-[80px] mt-[64px]" />
    </div>
  );
};

export default Home;
