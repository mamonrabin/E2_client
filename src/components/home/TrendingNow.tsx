import { productList } from "@/src/api/productsApi";
import { Tags } from "lucide-react";
import React from "react";
import ProductCard from "../card/ProductCard";
import { IoIosArrowForward } from "react-icons/io";

const TrendingNow = () => {
  return (
    <div className="Container mt-6">
      <div className="border-b border-[#FF6B6B] pb-2 ">
        <div className="inline-flex rounded-[2px] items-center gap-2 bg-[#FF6B6B] text-white border-2 border-[#FF6B6B]">
          <h2 className="px-2 text-base font-medium capitalize">Trending Now</h2>
          <p className="bg-white text-[#FF6B6B] py-2 px-2 rounded-[2px]">
            <Tags size={18} />
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 md:gap-0 gap-2 md:mt-8 mt-4">
        {productList.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex items-center group gap-1 mt-2 cursor-pointer md:justify-end justify-center">
              <p className="text-base capitalize hover:text-primary duration-300 font-medium tracking-wider">
                view more
              </p>
              <p className="group-hover:text-primary duration-300">
                <IoIosArrowForward size={14} />
              </p>
            </div>
    </div>
  );
};

export default TrendingNow;
