"use client";

import React, { useRef } from "react";
import { offerList } from "@/src/api/topOffer";
import { archivoa } from "@/src/app/font";

import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { SlArrowLeft, SlArrowRight } from "react-icons/sl";

import { useWindowSize } from "@/src/hooks/useWindowSize";

const TopNav = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  const showCustomArrows =
    (windowWidth >= 1024 && offerList?.length > 1) ||
    (windowWidth < 1024 && offerList?.length > 1);

  return (
    <div
      className={`relative bg-secondary text-white ${archivoa.className}`}
    >
      {/* Arrows */}
      {showCustomArrows && (
        <>
          <div className="absolute hidden md:block top-1/2 left-[30%] -translate-y-1/2 z-10">
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="cursor-pointer"
            >
              <SlArrowLeft size={12} />
            </button>
          </div>

          <div className="absolute hidden md:block top-1/2 right-[30%] -translate-y-1/2 z-10">
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="cursor-pointer"
            >
              <SlArrowRight size={12} />
            </button>
          </div>
        </>
      )}

      {/* Swiper */}
      <Swiper
        direction="vertical"          // 🔥 Vertical slider
        slidesPerView={1}
        loop={true}
        modules={[Navigation, Pagination, Autoplay]}
        autoplay={{ delay: 2500, disableOnInteraction: false }}
        speed={900}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        className="text-center h-10"
      >
        {offerList.map((offer) => (
          <SwiperSlide key={offer.id} className=" mt-[3px] flex items-center justify-center">
            <p className="md:text-sm text-[12px] tracking-wider font-medium uppercase line-clamp-1">{offer.text}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TopNav;
