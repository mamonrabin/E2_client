import React from "react";
import CardSlider from "./CardSlider";
import TooltipIcon from "./TooltipIcon";
import Link from "next/link";
import { TProducts } from "@/src/types";

interface ProductCardProps {
  product:TProducts
}

const ProductCard:React.FC<ProductCardProps> = ({ product }) => {
  const { title, price, mrpPrice, thumbelImage, images, id } = product;
  return (
    <div className="bg-white md:p-4 border border-gray-200 group">
      <div className="relative">
        <Link href={`/product/${id}`}>
          <CardSlider thumbelImage={thumbelImage} images={images} />
        </Link>

        <div className="top-3 right-0 group-hover:right-3 duration-300 opacity-0 group-hover:opacity-100 absolute z-20">
          <TooltipIcon />
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center flex-col pb-2">
        <Link href={`/product/${id}`}>
          <h2 className="line-clamp-1 font-medium text-base px-2">{title}</h2>
        </Link>
        <div className="flex items-center gap-2">
          <p className="">TK.{price}.00</p>
          {mrpPrice && (
            <p className="text-[red] flex items-center line-through">
              TK.{mrpPrice} <span className="hidden md:block">.00</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
