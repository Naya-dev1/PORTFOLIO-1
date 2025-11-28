import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiOutlineMenuAlt4 } from "react-icons/hi";
import { IoMdClose } from "react-icons/io";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="md:px-[60px] px-4 flex justify-between items-center py-6">
      <Link to="/">
        <h3 className="logo md:text-[32px] text-[28px] text-[#C7C7C7] tracking-[-1px]  hover:text-white ">
          ONYEKWELIBE STEPHANIE
        </h3>
      </Link>
      <div className="hidden nav md:flex items-center gap-[32px] text-[#C7C7C7] font-medium">
        <Link
          onClick={() => scrollToSection("projects")}
          className="relative text-[16px] transition-colors duration-300 hover:text-[#D3E97A]
          before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-0
          before:bg-[#D3E97A] before:transition-all before:duration-300 hover:before:w-full"
        >
          Work
        </Link>
        <Link
          to="/about"
          className="relative text-[16px] transition-colors duration-300 hover:text-[#D3E97A]
          before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-0
          before:bg-[#D3E97A] before:transition-all before:duration-300 hover:before:w-full"
        >
          About
        </Link>
        <Link
          onClick={() => scrollToSection("contact")}
          className="relative text-[16px] transition-colors duration-300 hover:text-[#D3E97A]
          before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-0
          before:bg-[#D3E97A] before:transition-all before:duration-300 hover:before:w-full"
        >
          Contact
        </Link>
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden block text-[#C7C7C7] "
      >
        {menuOpen ? (
          <IoMdClose className="w-[44px] h-[44px] " />
        ) : (
          <HiOutlineMenuAlt4 className="w-[44px] h-[44px] " />
        )}
      </button>

      {menuOpen && (
        <div className="md:hidden block text-[#C7C7C7] font-medium flex flex-col gap-6 absolute top-[80px] left-0 w-full bg-[#0A0A0A] p-4 transition-all duration-300 ease-out">
          <Link
            onClick={() => scrollToSection("projects")}
            className="text-[14px] hover:text-[#D3E97A]"
          >
            Work
          </Link>
          <Link to="/about" className="text-[14px] hover:text-[#D3E97A]">
            About
          </Link>
          <Link
            onClick={() => scrollToSection("contact")}
            className="text-[14px] hover:text-[#D3E97A]"
          >
            Contact
          </Link>
        </div>
      )}
    </div>
  );
};

export default NavBar;
