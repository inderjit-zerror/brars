"use client";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination, Autoplay } from "swiper/modules";
import { useState } from "react";

const HeroSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // data/products.js
  const items = [
    {
      id: 1,
      backgroundColor: "#811B48",
      bgTextureUrl: "/images/bg1.avif",
      text: "Paneer & Mixed Veggies",
      starImgUrl: "/svg/star.svg",
      labelUrl: "/images/lable.avif",
      productImageUrl: "/images/veggie.avif",
      textColor: "#FF4900",
    },
    {
      id: 2,
      backgroundColor: "#C5B4E2",
      bgTextureUrl: "/images/bg3.avif",
      text: "Indian Dessert Delicacy",
      starImgUrl: "/svg/star.svg",
      labelUrl: "/images/lable.avif",
      productImageUrl: "/images/milkcake.avif",
      textColor: "#811B48",
    },
    {
      id: 3,
      backgroundColor: "#778BA1",
      bgTextureUrl: "/images/bg4.avif",
      text: "Plain Home-Style Yogurt",
      starImgUrl: "/svg/star.svg",
      labelUrl: "/images/lable.avif",
      productImageUrl: "/images/makhani.avif",
      textColor: "#FFFFFF",
    },
    {
      id: 4,
      backgroundColor: "#FFC629",
      bgTextureUrl: "/images/bg2.avif",
      text: "Yogurt & Cilantro",
      starImgUrl: "/svg/star.svg",
      labelUrl: "/images/lable.avif",
      productImageUrl: "/images/samosas.avif",
      textColor: "#C5B4E2",
    },
  ];

  return (
    <div  style={{ backgroundColor: items[activeIndex]?.backgroundColor }} className="w-full h-screen relative  transition-colors duration-[1500ms]">
      {/* Background */}
      <div className="w-full h-screen absolute top-0 left-0 overflow-hidden z-70">
        {items.map((item, index) => {
          return (
            <div
              key={index}
              style={{ backgroundColor: item.backgroundColor }}
              className={` w-[50px] h-[50px] scale-[0] rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 origin-center z-[${index}px]  rounded-full  ${
                activeIndex === index
                  ? "transition-all duration-[2500ms] ease-[cubic-bezier(0.22,1,0.36,1)] scale-[80] opacity-100"
                  : "transition-none scale-[0] opacity-0"
              }`}
            ></div>
          );
        })}
      </div>

      {/* Texture */}
      <div className="w-full h-screen absolute top-0 left-0 overflow-hidden z-80">
        <div className={`w-full h-screen retative flex px-[40px]`}>
          {items.map((item, index) => {
            return (
              <div
                key={index}
                className={`w-full max-w-[800px] h-[80vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 origin-center flex justify-center items-center  transition-opacity duration-[120ms] ease-out ${
                  activeIndex === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <img
                  src={item.bgTextureUrl}
                  alt="TXI"
                  className="w-full  object-center object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Product */}
      <div className="w-full h-screen absolute top-0  left-0 z-90  ">
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          centeredSlides={true}
          loop={true}
          pagination={true}
          autoplay={{
            delay: 2000, // 2 seconds
            disableOnInteraction: false,
          }}
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex); // important
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          {items.map((item, index) => {
            return (
              <SwiperSlide key={index}>
                <div className="w-full h-screen  flex justify-center items-center px-[40px]">
                  <div className="w-full h-screen max-w-[800px] ">
                    {/* TOP-Blank */}
                    <div className="w-full h-[200px]"></div>

                    {/* title */}
                    <div className="w-full h-fit flex flex-wrap justify-center items-center text-center px-[40px]">
                      <h2
                        style={{ color: item.textColor }}
                        className={`text-[4rem] leading-[4rem] F3 tracking-tight`}
                      >
                        {item.text}
                      </h2>
                    </div>

                    <div className="w-full h-fit flex relative justify-center items-center">
                      {/* Image */}
                      <div className="w-full h-fit flex justify-center items-center ">
                        <img
                          src={item.productImageUrl}
                          alt="PI"
                          className="w-[80%] h-fit"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default HeroSection;
