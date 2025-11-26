"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { archivoa } from "@/src/app/font";
import { bannerList } from "@/src/api/bannerApi";

const Banner = () => {
  return (
    <div className="relative mt-[-98px]">

      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 4000 }}
        loop={true}
        slidesPerView={1}
        pagination={{
          el: ".custom-pagination",
          clickable: true,
        }}
        className="h-[580px]"
      >
        {bannerList.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div
              className="relative w-full h-full bg-cover bg-center bg-no-repeat cursor-grab"
              style={{ backgroundImage: `url(${banner.image.src})` }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50"></div>

              {/* Content */}
              <div className="Container absolute bottom-0 py-12 text-white">
                <h2
                  className={`text-3xl font-medium capitalize ${archivoa.className}`}
                >
                  {banner.title}
                </h2>

                <p className="lg:w-[60%] text-gray-300 text-base mt-2">
                  {banner.description}
                </p>

                <button
                  className={`px-6 py-3 border rounded text-sm font-semibold uppercase tracking-widest mt-6 ${archivoa.className}`}
                >
                  Shop Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Dots */}
      <div className="custom-pagination cursor-pointer flex gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 z-20"></div>
    </div>
  );
};

export default Banner;
