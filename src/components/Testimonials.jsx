import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Autoplay, Pagination } from "swiper/modules";
import image1 from "../assets/react_cr.png";
import image3 from "../assets/javac.png";
import image2 from "../assets/11.jpg";
import image4 from "../assets/22.jpg"


const Testimonials = () => {
  const certificates = [
    {
      id: 1,
      course: "React.js Course",
      image: image1,
      details: "Completed 21-day React course.",
      link: "https://drive.google.com/file/d/1iQ8l5AVN3MWHNOxkHHbl0rCfdFK5nKKF/view?usp=sharing",
    },
    {
      id: 2,
      course: "Python Full Stack Internship", 
      image: image2,
      details: "Full Stack in Python completed at Vel Technologies",
      link: "https://drive.google.com/file/d/1Tti5q6cHBOocBQqX5sc2cEf9kpfPIzVh/view?usp=sharing",
    },
    {
      id: 3,
      course: "Java Course",
      image: image3,
      details: "Completed Java course at Simplilearn",
      link: "https://certificates.simplicdn.net/share/8208317_85702261744951770670.pdf",
    },
    {
      id: 4,
      course: " Django Course",
      image: image4,
      details: "30-hours Django framework course completed",
      link: "https://drive.google.com/file/d/1i1tF3KjVE0o5KBDPfXAk8UvupFiNAOqr/view?usp=sharing",
    },
  ];

  return (
    <div id="testimonials" className="relative py-10 bg-gray-100">
      <h1 className="text-2xl font-bold text-center lg:text-4xl">
        Course Certificates
      </h1>
      <div className="max-w-6xl px-5 py-10 mx-auto">
        <Swiper
          style={{
            "--swiper-pagination-color": "#EF4444",
            "--swiper-pagination-bullet-inactive-color": "#999999",
            "--swiper-pagination-bullet-inactive-opacity": "1",
            "--swiper-pagination-bullet-size": "10px",
            "--swiper-pagination-bullet-horizontal-gap": "6px",
          }}
          modules={[Pagination, Autoplay]}
          loop={true}
          speed={600}
          autoplay={{ delay: 5000 }}
          slidesPerView={3}
          spaceBetween={30}
          breakpoints={{
            320: { slidesPerView: 1 },
            480: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          pagination={{ clickable: true }}
          className="mySwiper"
        >
          {certificates.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="flex flex-col p-4 border border-gray-400 rounded-lg shadow-md shadow-red-500">
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    <img
                      src={item.image}
                      alt={item.course}
                      className="object-cover w-full h-40 transition rounded-lg hover:opacity-80"
                    />
                  </a>
                ) : (
                  <img
                    src={item.image}
                    alt={item.course}
                    className="object-cover w-full h-40 rounded-lg"
                  />
                )}
                <h3 className="mt-4 text-lg font-semibold text-red-500">
                  {item.course}
                </h3>
                <p className="mt-1 text-sm">{item.details}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Testimonials;
