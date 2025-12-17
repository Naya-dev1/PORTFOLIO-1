import React, { useState } from "react";
import linked from "../assets/bxl-linkedin.svg.png";
import git from "../assets/bxl-github.svg.png";
import insta from "../assets/bxl-instagram.svg.png";
import tweet from "../assets/tweet.png";
import emailjs from "@emailjs/browser";
import { useRef } from "react";
import toast from "react-hot-toast";

const Contact = () => {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(form.current);

    const name = formData.get("user_name");
    const email = formData.get("user_email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    if (!name || !email || !subject || !message) {
      setLoading(false);
      toast.error("Please fill out all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setLoading(false);
      toast.error("Please enter a valid email address.");
      return;
    }

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      toast.success("Message sent successfully");
      form.current.reset();
    } catch (err) {
      console.error(err);
      toast.error("Failed to send message, try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="">
      <hr className="text-[#484848] mt-[25px]" />
      <div className="md:py-[80px] py-[64px] lg:px-[108px] sm:px-[60px] px-4 grid lg:grid-cols-2 lg:gap-6 gap-[64px]">
        <div className="flex flex-col justify-between ">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h2 className="md:text-[76px] text-[43px] tracking-[-2px] md:tracking-0 text-[#FFFFFF] font-normal leading-[100%]">
                LET’S CONNECT
              </h2>
              <div className="flex  md:items-center gap-[3px] mb-2">
                <p className="md:text-[18px] text-[16px] text-[#C7C7C7]">
                  Say hello at
                </p>
                <a
                  href="mailto:stephaniechi74@gmail.com"
                  className="md:text-[18px] text-[16px]  text-[#FFFFFF] border-b border-[#D3E97A]              transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:text-[#D3E97A]"
                >
                  stephaniechi74@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-[3px] ">
                <p className="md:text-[18px] text-[16px]  text-[#C7C7C7]">
                  For more info, here’s my
                </p>
                <a
                  href="/DOC-20250901-WA0040._20250914_092314_0000 (1).pdf"
                  download
                  className="md:text-[18px] text-[16px]  text-[#FFFFFF] border-b border-[#D3E97A]"
                >
                  resume
                </a>
              </div>
            </div>

            <div className="flex gap-6 items-center">
              <a
                href="https://www.linkedin.com/in/stephanie-onyekwelibe-97228323b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
              >
                <img src={linked} alt="" />
              </a>
              <a href="https://github.com/Naya-dev1" target="_blank">
                <img src={git} alt="" />
              </a>
              <a href="">
                <img src={tweet} alt="" />
              </a>
              <a href="https://www.instagram.com/st3ph_annie" target="_blank">
                <img src={insta} alt="" />
              </a>
            </div>
          </div>

          <p className="hidden md:block text-[16px] font-medium text-[#C7C7C7] ">
            © 2025 Onyekwelibe Stephanie
          </p>
        </div>

        <form
          ref={form}
          onSubmit={sendEmail}
          className="form flex flex-col gap-12"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="text-[16px] text-[#C7C7C7] font-medium"
              >
                Name
              </label>
              <input
                name="user_name"
                type="text"
                placeholder="John Doe"
                className="py-3 px-4 rounded-[4px] text-[#C7C7C7]  bg-[#1A1A1A]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="text-[16px] text-[#C7C7C7] font-medium"
              >
                Email
              </label>

              <input
                type="email"
                name="user_email"
                className="py-3 px-4 rounded-[4px] text-[#C7C7C7]  bg-[#1A1A1A]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="text-[16px] text-[#C7C7C7] font-medium"
              >
                Subject
              </label>
              <input
                type="text"
                name="subject"
                className="py-3 px-4 rounded-[4px] text-[#C7C7C7] bg-[#1A1A1A]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor=""
                className="text-[16px] text-[#C7C7C7] font-medium"
              >
                Message
              </label>
              <textarea
                name="message"
                id=""
                rows="7"
                className="py-3 px-4 rounded-[4px] text-[#C7C7C7] bg-[#1A1A1A] resize-none"
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#D3E97A] text-[#0A0A0A] font-bold text-[16px]  px-10 w-[140px] h-[54px] rounded-[100px]"
          >
            {loading ? "Sending..." : "SUBMIT"}
          </button>
        </form>

        <p className="md:hidden block  pt-[80px] text-[16px] font-medium text-[#C7C7C7] ">
          © 2025 Onyekwelibe Stephanie
        </p>
      </div>
    </div>
  );
};

export default Contact;
