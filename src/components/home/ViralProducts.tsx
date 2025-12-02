"use client";
import React, { useRef } from "react";
import { productList } from "@/src/api/productsApi";

import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import { SlArrowLeft, SlArrowRight } from "react-icons/sl";

import { IoIosArrowForward } from "react-icons/io";

import { useWindowSize } from "@/src/hooks/useWindowSize";
import VideoCard from "../card/VideoCard";
import { videotList } from "@/src/api/VideoApi";
import { TbChartBarPopular } from "react-icons/tb";
import Link from "next/link";

const ViralProducts = () => {
  const windowWidth = useWindowSize();
  const swiperRef = useRef<SwiperClass | null>(null);

  const showCustomArrows =
    (windowWidth >= 1024 && productList?.length > 4) ||
    (windowWidth < 1024 && productList?.length > 3);

  return (
    <div className="Container mt-6">
      {/* Header */}
      <div className="border-b border-[#293837] pb-2">
        <div className="inline-flex rounded-[2px] items-center gap-2 bg-[#293837] text-white border-2 border-[#293837]">
          <h2 className="px-2 text-base font-medium capitalize">
            viral product
          </h2>
          <p className="bg-white text-[#293837] py-2 px-2 rounded-[2px]">
            <TbChartBarPopular size={18} />
          </p>
        </div>
      </div>

      {/* Slider Container */}
      <div className="relative mt-6">
        {/* Custom Arrows */}
        {showCustomArrows && (
          <>
            <div className="absolute  md:top-[50%] md:left-8 right-8 z-10 -translate-y-1/2">
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className="cursor-pointer md:w-10 w-7 md:h-10 h-7 md:rounded-full rounded  md:hover:bg-white hover:bg-primary md:hover:text-secondary hover:text-white duration-300 md:text-white/40 text-secondary/40  border md:border-white/40 border-secondary/40 flex items-center justify-center"
              >
                <SlArrowLeft size={16} />
              </button>
            </div>

            <div className="absolute  md:top-[50%] md:right-8 right-0 z-10 -translate-y-1/2">
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className="cursor-pointer md:w-10 w-7 md:h-10 h-7 md:rounded-full rounded  md:hover:bg-white hover:bg-primary md:hover:text-secondary hover:text-white duration-300 md:text-white/40 text-secondary/40  border md:border-white/40 border-secondary/40 flex items-center justify-center"
              >
                <SlArrowRight size={16} />
              </button>
            </div>
          </>
        )}

        {/* Swiper */}
        <Swiper
          spaceBetween={12}
          slidesPerView={2}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
          }}
          modules={[Navigation, Pagination]}
          autoplay={{ delay: 1500, disableOnInteraction: false }}
          speed={900}
          onSwiper={(swiper) => (swiperRef.current = swiper)}
        >
          {videotList.slice(0, 6).map((video) => (
            <SwiperSlide key={video.id} className="cursor-grab md:mt-0 mt-6">
              <VideoCard video={video} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* View More */}
      <Link href="/shop">
        <div className="flex items-center group gap-1 mt-2 cursor-pointer md:justify-end justify-center">
          <p className="text-base capitalize hover:text-primary duration-300 font-medium tracking-wider">
            view more
          </p>
          <p className="group-hover:text-primary duration-300">
            <IoIosArrowForward size={14} />
          </p>
        </div>
      </Link>

      <div></div>
    </div>
  );
};

export default ViralProducts;
