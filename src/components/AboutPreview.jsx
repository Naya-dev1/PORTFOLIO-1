import React from "react";
import { Link } from "react-router-dom";

const AboutPreview = () => {
  return (
    <div className="lg:px-[108px] sm:px-[60px] px-4 flex lg:flex-row flex-col justify-between items-start md:mt-[122px] lg:mb-[391px] sm:mb-[150px]">
      <h1 className="lg:text-[101px] text-[43px] text-[#FFFFFF] md:leading-[90%] tracking-[-2%] md:tracking-0">
        ABOUT ME
      </h1>

      <div className="flex flex-col items-start gap-6 md:gap-0">
        <div className="lg:max-w-[704px] flex flex-col md:gap-[48px] md:mb-[53px]">
          <p className=" hidden md:flex text-[32px] text-[#FFFFFF] font-medium leading-[140%]">
            I am a full-stack developer passionate about creating interactive
            and engaging web experiences.
          </p>
          <p className="text-[18px] font-normal text-[#C7C7C7] leading-[140%] mb-2 ">
            My journey into tech started with a love for reading novels and a
            fascination with how ideas take shape. This curiosity led me to
            programming, where I discovered the thrill of transforming abstract
            concepts into functional, user-friendly designs. Over time, I have
            built a solid foundation in both front-end and back-end development,
            constantly exploring new technologies and creative approaches.
            Coding for me is where logic meets creativity, and every project is
            an opportunity to innovate and learn.
          </p>
        </div>

        

        <Link
          to="/about"
          className="md:text-[16px] text-[14px] leading-[150%] text-[#D3E97A] font-bold border-b-2 border-[#D3E97A]"
        >
          MORE ABOUT ME
        </Link>
      </div>
    </div>
  );
};

export default AboutPreview;
