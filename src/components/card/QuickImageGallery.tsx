"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import thumbelImage from "@/src/assets/products/p1.webp";
import thumbe01 from "@/src/assets/products/p10.webp";
import thumbe02 from "@/src/assets/products/p11.webp";
import thumbe03 from "@/src/assets/products/p15.webp";
import thumbe04 from "@/src/assets/products/p2.webp";

const images = [thumbe01, thumbe02, thumbe03, thumbe04];

const QuickImageGallery = () => {
  const allImages = [thumbelImage, ...images];

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={1}
        navigation={false}
        autoplay={false}
        pagination={{ clickable: true }}
        loop
        className=""
      >
        {allImages.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="flex justify-center items-center w-full bg-gray-50 border">
              <div className="relative w-full max-w-[600px] aspect-square">
                <Image
                  src={img}
                  alt={`Product ${index + 1}`}
                  width={800}
                  height={800}
                  className=""
                  priority
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default QuickImageGallery;
