import { productList } from "@/src/api/productsApi";
import ProductCard from "@/src/components/card/ProductCard";
import ShopResponsiveBar from "@/src/components/shop/ShopResponsiveBar";
import SortShop from "@/src/components/shop/SortShop";
import React from "react";

const page = () => {
  return (
    <div className="Container mt-6">
      <h2 className="text-center uppercase text-xl font-semibold tracking-[4px]">
        man callection
      </h2>
      <ul className="mt-6 flex items-center justify-center gap-2 overflow-x-auto whitespace-nowrap px-2 md:px-4 hide-scrollbar">

        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          T-Shirts
        </li>
        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          Pants
        </li>
        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          Shoes
        </li>
        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          Panjabi
        </li>
        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          Belts & Bags
        </li>
        <li className="px-4 text-[12px] tracking-widest rounded uppercase py-2 bg-secondary hover:bg-primary duration-300 text-white font-medium cursor-pointer">
          Shorts & Underwears
        </li>
      </ul>

      <div className="flex items-center justify-between my-4">
        <SortShop />
        <ShopResponsiveBar />
      </div>

       <div className="grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2 gap-2 pb-8">
          {productList.length > 0 ? (
            productList.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500 text-lg">
              No products found
            </div>
          )}
        </div>
    </div>
  );
};

export default page;
