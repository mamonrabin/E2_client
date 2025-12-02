import { categoresiList } from "@/src/api/categoryApi";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const TopCategory = () => {
  return (
    <div className="Container mt-10">
      <h2 className="text-2xl font-semibold border-b border-gray-200 pb-2">
        Top Categories
      </h2>

      <div className="grid lg:grid-cols-5 md:grid-cols-4 grid-cols-2 gap-2 mt-4">
        {categoresiList.slice(0,5).map((category) => (
          <Link href="/shop" key={category.id}>
            <div className="relative group cursor-pointer syniEffect" >
            <Image
              className="rounded w-full"
              src={category.image}
              alt="category"
              width={250}
              height={250}
            />
            <div className="absolute top-0 left-[50%] translate-x-[-50%] overflow-hidden">
              <div className="md:w-45 w-35 relative  font-semibold text-white group-hover:text-secondary bg-white rounded-b-md uppercase  text-center  md:text-[12px] text-[10px] px-4 py-1.5">
                <span className="relative z-10">{category.category}</span>
                <span className="absolute inset-0 bg-secondary text-white group-hover:-translate-y-full rounded-b-md group-hover:rounded-[1px] transition-transform duration-300 ease-in-out"></span>
              </div>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TopCategory;
