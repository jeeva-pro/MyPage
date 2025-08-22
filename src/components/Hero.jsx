import React from 'react'
import hero from "../assets/Hero.png";
import facebook from "../assets/facebook.png";
import twitter from "../assets/twitter.png";
import instagram from "../assets/instagram.png";
import linkedin from "../assets/linkedin.png";
import reactLogo from "../assets/React.png";
import reduxLogo from "../assets/Redux.png";
import tailwind from "../assets/Tailwind Css.png";
import git from "../assets/github_red.png"


const Hero = () => {
  return (
    <section className="relative">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row items-center lg:h-[90vh] justify-between">
          <div className="flex flex-col px-6 mt-10 mb-8 space-y-4 md:w-1/2 md:mb-0 lg:px-0 lg:mt-0">
            <h1 className="text-4xl font-bold lg:text-7xl lg:leading-snug">
              Hi There, <br />
              I'm Jeeva <span className="text-red-500">B</span>
            </h1>
            <p className="mb-4 text-xl md:text-2xl">Web Developer & Designer</p>
            <p className="mb-4">
              I'm a dedicated web developer skilled in React, Node.js, and
              cutting-edge web technologies. I thrive on building aesthetically
              pleasing and practical websites that address real-world
              challenges.
            </p>
            <button className="px-3 py-2 text-white bg-black rounded-md w-max">
              <a
                href="https://drive.google.com/file/d/1ZkP8vCrTjHIAUmAn2rhv0fO8r8dPJfRL/view?usp=sharing"
                download
                target="_blank"
              >
                Download My Resume
              </a>
            </button>
          </div>
          <div className="relative flex items-end justify-center md:w-1/2">
            <img src={hero} alt="" className="lg:h-[90vh] h-96" />
            <img
              src={reactLogo}
              alt=""
              className="absolute left-0 w-10 rounded-full top-36 md:hidden"
            />
            <img
              src={reduxLogo}
              alt=""
              className="absolute top-0 w-10 right-5 md:hidden"
            />
            <img
              src={tailwind}
              alt=""
              className="absolute right-0 w-10 rounded-full bottom-36 md:hidden"
            />
          </div>
        </div>
      </div>
      <div className="absolute flex-col hidden gap-6 p-4 bg-gray-200 rounded-full top-36 right-5 md:flex">
      
        
       <a href="https://www.instagram.com/mr_jeeva.00/?next=%2F"> <img src={instagram} alt="" className="w-20" /></a>
       <a href="https://x.com/Mr_jeeva_00"> <img src={twitter} alt="" className="w-20" /></a>
        <a href="https://www.linkedin.com/in/jeeva-b-it-me/"><img src={linkedin} alt="" className="w-20" /></a>
       <a href="https://github.com/jeeva-pro"><img src={git} alt="" className="w-20" /></a> 
      </div>
    </section>
  );
}

export default Hero