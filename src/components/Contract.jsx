
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
import linkedin from "../assets/linkedin.png";
import Lottie from "lottie-react";
import contact from "../assets/Contact.json";
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";





const Contact = () => {
const form = useRef();

const sendEmail = (e) => {
  e.preventDefault();

  emailjs
    .sendForm(
      "service_7te4jw6",
      "template_sp0flqw",
      form.current,
      "jctRH6jbfF7wxg7Au"
    )
    .then(
      (result) => {
        console.log("Email successfully sent!", result.text);
      },
      (error) => {
        console.error("Failed to send email:", error.text);
      }
    );

  e.target.reset();
};





  return (
    <section
      id="contact"
      className="relative z-50 px-5 py-10 bg-gray-800 md:px-0"
    >
      <div className="mx-auto mb-16 max-w-7xl">
        <div className="flex flex-col items-center justify-between md:flex-row">
          <div className="mb-8 ml-2 md:w-1/2 md:mb-0">
            <h2 className="mb-3 text-3xl font-bold text-red-500">
              Get in Touch
            </h2>
            <p className="mb-4 text-white/85">
              I'm always open to new opportunities and collaboration. Feel free
              to reach out!
            </p>
            <div className="flex space-x-4">
              <a
                href="https://x.com/Mr_jeeva_00"
                className="text-foreground/60 hover:text-foreground/80"
              >
                <img src={twitter} alt="" className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/mr_jeeva.00/?next=%2F"
                className="text-foreground/60 hover:text-foreground/80"
              >
                <img src={instagram} alt="" className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/jeeva-b-it-me/"
                className="text-foreground/60 hover:text-foreground/80"
              >
                <img src={linkedin} alt="" className="w-6 h-6" />
              </a>
            </div>
            <Lottie
              animationData={contact}
              className="w-[350px] mx-auto lg:w-[500px]"
            />
          </div>
          <form
            ref={form}
            onSubmit={sendEmail}
            className="w-full p-10 bg-gray-100 border border-red-300 rounded-lg shadow-lg md:w-1/2 shadow-red-500"
          >
            <h1 className="text-4xl font-bold text-gray-900 mb-7">
              Contact Me
            </h1>

            <div className="mb-4">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
               
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                placeholder="Full Name"
                className="block w-full p-2 mt-1 border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                name="user_name"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                placeholder="Email"
                className="block w-full p-2 mt-1 border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                name="user_email"
              />
            </div>
            <div className="mb-4">
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700"
              >
                Message
              </label>
              <textarea
                name="message"
                id="message"
                placeholder="Enter Your Message"
                className="block w-full p-2 mt-1 border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-2 text-white bg-red-500 rounded-lg"
              value="Send"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
