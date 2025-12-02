import { productList } from "@/src/api/productsApi";
import { Tags } from "lucide-react";
import React from "react";
import ProductCard from "../card/ProductCard";
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";

const NewArrivals = () => {
  return (
    <div className="Container mt-10">
      <div className="border-b border-secondary/40 pb-2 ">
        <div className="inline-flex rounded-[2px] items-center gap-2 bg-secondary text-white border-2 border-secondary">
          <h2 className="px-2 text-base font-medium capitalize">New Arrivals</h2>
          <p className="bg-white text-secondary py-2 px-2 rounded-[2px]">
            <Tags size={18} />
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 md:gap-0 gap-2 md:mt-8 mt-4">
        {productList.slice(0,8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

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
    </div>
  );
};

export default NewArrivals;
