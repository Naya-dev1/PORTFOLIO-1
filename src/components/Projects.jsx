import React from "react";
import { Link } from "react-router-dom";
import arrow from "../assets/Vector (10).png";
import git from "../assets/bxl-github.svg.png";
import tidoy from "/public/tidoy.png";
import goal from "/public/Goal.png";
import beta from "/public/beta.png";
import belle from "/public/belle-full.png";

const projects = [
  {
    id: 1,
    title: "Modern Airbnb-style booking platform",
    description:
      "TIDOY is a full-stack accommodation booking platform inspired by Airbnb. Built collaboratively with a small team, the application features secure user authentication, location-based property search, dedicated property pages, and a streamlined booking and payment flow. I contributed to both the frontend and backend, integrating responsive UI components and building API endpoints to handle listings, filters, and user management.",

    tag: "Team Project",
    year: "2025",
    role: "Full-stack Developer",
    image: tidoy,
    liveDemo: "https://tidoy-main-seven.vercel.app",
    github: "https://github.com/Naya-dev1/Tidoy-Main.git",
  },

  {
    id: 2,
    title: "Goal Website for Tracking Goals",
    description:
      "A full-stack goal tracking application where users can add new goals, update progress, and delete completed goals. Built with a responsive design and dynamic functionality to seamlessly manage personal objectives.",
    tag: "Conceptual Work",
    year: "2025",
    role: "Full-stack Developer",
    image: goal,
    liveDemo: "https://goal-front-taupe.vercel.app",
    github: "https://github.com/Naya-dev1/Goal-Front.git",
  },

  {
    id: 3,
    title: "Real estate property browsing experience ",
    description:
      "BetterHouse is a clean and responsive real estate platform that allows users to explore properties available for sale or rent. It includes dynamic search, property filtering, and detailed listing pages. This project helped me deepen my understanding of UI architecture, REST API integration, and component-driven design.",
    tag: "Personal Project",
    year: "2025",
    role: "Full-stack Developer",
    image: beta,
    liveDemo: "https://beta-house-front.vercel.app",
    github: "https://github.com/Naya-dev1/Beta-House-Front.git",
  },

  {
    id: 4,
    title: "Belle-Full (E-Commerce Website)",
    description:
      "Belle-Full is a responsive e-commerce website for ordering desserts. Users can select products, choose quantities, and see real-time updates in a cart modal before checkout. Built with HTML, Tailwind CSS, and JavaScript for smooth front-end interactivity",
    tag: "Challenge",
    year: "2025",
    role: "Front-End Developer",
    image: belle,
    liveDemo: "https://belle-full-nine.vercel.app",
    github: "https://github.com/Naya-dev1/BELLE-FULL.git",
  },
];
const Projects = () => {
  return (
    <div id="projects">
      <div className=" lg:px-[108px] sm:px-[60px] px-4 mt-[80px]">
        <div className=" flex flex-col md:gap-2 gap-3 max-w-[600px]">
          <h2 className="md:text-[76px] text-[43px] text-[#FFFFFF] font-normal tracking-[-2%] md:tracking-0  leading-[100%]">
            FEATURED PROJECTS
          </h2>
          <p className="md:text-[18px] text-[16px] mb-2 md:leading-[150%] leading-[160%] text-[#C7C7C7]">
            Here are some of the selected projects that showcase my passion for
            front-end development.
          </p>
        </div>

        <div className=" flex flex-col md:gap-[120px] gap-[96px] md:mt-[80px] mt-[64px]">
          {projects.map((project) => (
            <div
              key={project.id}
              className=" flex lg:flex-row flex-col md:gap-[48px] gap-10  lg:items-center"
            >
              <div
                className="lg:max-w-[600px] w-full md:h-[600px] h-[343px] md:pt-4  pt-2.5 bg-[#1A1A1A] rounded-[12px]  transition-transform duration-300 ease-in-out
    hover:-translate-y-2 hover:bg-[#2A2A2A]"
              >
                <p
                  className="text-[#FFFFFF] text-[14px] font-medium py-2 px-4 bg-[#0A0A0A]  w-[145px] rounded-[100px]
                 md:mb-[73px] mb-4 md:ml-4 ml-2.5  "
                >
                  {project.tag}
                </p>
                <img
                  src={project.image}
                  alt=""
                  className=" rounded-[12px] md:w-[480px] md:h-[300px] w-[300px] h-[200px] mx-auto  "
                />
              </div>

              <div className="flex flex-col gap-12 md:w-[576px]">
                <div className="flex flex-col gap-[32px] ">
                  <h4 className="font-medium md:text-[32px] text-[24px] text-[#FFFFFF] leading-[140%] ">
                    {project.title}
                  </h4>
                  <p className="md:text-[18px] text-[16px] mb-2 md:mb-0 text-[#C7C7C7] md:leading-[150%] leading-[160%]">
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-4 ">
                    <h6 className="text-[16px] text-[#FFFFFF] font-semibold">
                      PROJECT INFO
                    </h6>
                    <div>
                      <div className="border border-t-[#484848] flex justify-between py-4">
                        <p className="text-[16px] font-medium text-[#FFFFFF]">
                          Year
                        </p>
                        <p className="text-[16px] font-normal text-[#FFFFFF]">
                          {project.year}
                        </p>
                      </div>
                      <div className="border border-y-[#484848] flex justify-between py-4">
                        <p className="text-[16px] font-medium text-[#FFFFFF]">
                          Role
                        </p>
                        <p className="text-[16px] font-normal text-[#FFFFFF]">
                          {project.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4 ">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    className="flex items-center gap-1 border-b-2 border-[#D3E97A]"
                  >
                    <p className="text-[#D3E97A] md:text-[16px] text-[14px] font-bold ">
                      Live Demo
                    </p>
                    <img src={arrow} alt="" />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="flex items-center gap-1 border-b-2 border-[#D3E97A]"
                  >
                    <p className="text-[#D3E97A] md:text-[16px] text-[14px] font-bold">
                      See on Github
                    </p>
                    <img src={git} alt="" />
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/*  */}
        </div>
      </div>
      <hr className="text-[#484848] mt-[80px]" />
    </div>
  );
};

export default Projects;
