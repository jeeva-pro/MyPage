import React from "react";
import Portfolio from "../assets/mypage.png";
import iphone from "../assets/iphone.png";
import wapi from "../assets/w-api.png";
import Webelite from "../assets/ott.png";

import Cards from "./Cards";


const Projects = () => {
  const projectJson = [
    {
      title: "Iphone 3D website",
      desc: "I built an Apple-style 3D website with Three.js and React, featuring smooth scroll animations and high-quality models.",
      image: iphone,
      live: "https://my-web-page-ap0ple.netlify.app/",
      github: "https://github.com/jeeva-pro/Apple_3D_website",
    },
    {
      title: "Portfolio",
      desc: "Webelite Builders did an amazing job on our website. Their professionalism and dedication to our project were outstanding.",
      image: Portfolio,
      live: "https://Mr-jeeva-tech.netlify.app",
      github: "#",
    },

    {
      title: "weather API",
      desc: "I created a sleek weather app using a Weather API and React. It delivers real-time forecasts with a clean and intuitive user experience.",
      image: wapi,
      live: "https://weather-api-jeeva.netlify.app/",
      github: "https://github.com/jeeva-pro/weather-API",
    },
    {
      title: "OTT-clone",
      desc: "I created an OTT clone login page using HTML and CSS. It features a sleek, responsive design with a modern UI for seamless user authentication.",
      image: Webelite,
      live: "https://ott-clone-1415.netlify.app/",
      github: "https://github.com/jeeva-pro/OTT-clone",
    },
  ];

  return (
    <section id="projects" className="relative px-4 py-10 bg-gray-700">
      <div className="mx-auto mb-16 max-w-7xl">
        <h2 className="pb-4 mb-8 text-3xl font-bold text-white border-b border-red-500 w-max">
          My Projects
        </h2>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 place-items-center">
          {projectJson.map((items) => {
            return <Cards item={items} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
