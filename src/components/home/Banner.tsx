"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperClass, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion, AnimatePresence, easeIn, easeOut } from "framer-motion";
import { archivoa } from "@/src/app/font";
import { bannerList } from "@/src/api/bannerApi";
import Link from "next/link";

const Banner = () => {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 70 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: easeOut },
    },
    exit: {
      opacity: 0,
      x: -70,
      transition: { duration: 0.4, ease: easeIn },
    },
  };

  return (
    <div className="relative mt-[-98px]">
      <Swiper
        modules={[Pagination, Autoplay]}
        autoplay={{ delay: 4000 }}
        loop={true}
        slidesPerView={1}
        pagination={{ clickable: true }}
        className="h-[580px]"
        onSwiper={(swiper) => (swiperRef.current = swiper as SwiperClass)}
        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
      >
        {bannerList.map((banner, index) => (
          <SwiperSlide key={banner.id}>
            <div
              className="relative w-full h-full bg-cover bg-center bg-no-repeat cursor-grab"
              style={{ backgroundImage: `url(${banner.image.src})` }}
            >
              <div className="absolute inset-0 bg-black/50"></div>

              <div className="Container absolute bottom-0 py-12 text-white">
                <AnimatePresence mode="wait">
                  {activeIndex === index && (
                    <motion.div
                      key={banner.id}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={containerVariants}
                      className="flex flex-col gap-4"
                    >
                      <motion.h2
                        variants={itemVariants}
                        className={`text-3xl font-medium capitalize ${archivoa.className}`}
                      >
                        {banner.title}
                      </motion.h2>

                      <motion.p
                        variants={itemVariants}
                        className="lg:w-[60%] text-gray-300 text-base mt-2"
                      >
                        {banner.description}
                      </motion.p>

                      <Link href="/shop">
                        <motion.div
                          variants={itemVariants}
                          className="group overflow-hidden"
                        >
                          <div className="md:w-35 w-35 py-3 text-sm relative  font-semibold text-white group-hover:text-primary bg-white rounded uppercase  text-center ">
                            <span className="relative z-10">Shop Now</span>
                            <span className="absolute inset-0 bg-primary text-white group-hover:-translate-y-full rounded group-hover:rounded-[1px] transition-transform duration-300 ease-in-out"></span>
                          </div>
                        </motion.div>
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <div className="swiper-pagination custom-pagination cursor-pointer flex gap-2 bottom-6!"></div>
      </Swiper>
    </div>
  );
};

export default Banner;
