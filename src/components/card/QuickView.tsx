import React from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import QuickImageGallery from "./QuickImageGallery";
import { Search } from "lucide-react";
import ColorOrSizeFunction from "./ColorOrSizeFunction";
import AddBtn from "../cart/AddBtn";

const QuickView = () => {
  return (
    <div className="w-full">
      <Dialog>
        <DialogTrigger className="">
          <Tooltip>
            <TooltipTrigger asChild>
              <p className="cursor-pointer">
                <Search size={16} />
              </p>
            </TooltipTrigger>
            <TooltipContent
              side="left"
              className="bg-white rounded-[2px] uppercase r text-black border border-white shadow"
            >
              quick view
              <TooltipPrimitive.Arrow className="fill-white" />
            </TooltipContent>
          </Tooltip>
        </DialogTrigger>
        <DialogContent className="lg:max-w-5xl sm:max-w-xl w-full max-h-[90vh] rounded-[1px] p-0 overflow-y-auto">
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-4">
            {/* LEFT: Product Gallery */}
            <div className="">
              <QuickImageGallery />
            </div>

            {/* RIGHT: Product Info */}
            <div className="p-4">
              <h2 className="text-xl sm:text-2xl capitalize font-semibold">
                Zara Women Leather Bag 
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-2 font-medium text-lg border-b pb-2 border-gray-300">
                <p>TK.1200.00</p>
                <p className="text-red-500 line-through text-base">
                  TK.1250.00
                </p>
              </div>

              <p className="text-gray-600 text-sm sm:text-base mt-2">
                <span className="font-medium">Product Code:</span> ZARGANZ2045
              </p>

              <p className="mt-1 text-sm sm:text-base">
                <span className="font-medium text-sm">Availability:</span>{" "}
                <span className="text-primary font-semibold">In Stock</span>
              </p>

              <p className="mt-3 text-gray-500 text-sm sm:text-base leading-relaxed">
                Model is 59 wearing Size XS. A subtle, complex, and easy-to-use
                template for modern eCommerce styling with a sleek design and
                user-friendly layout.
              </p>

             
              
              <ColorOrSizeFunction/>

              {/* Add to Cart */}
              <div className="mt-5">
                <AddBtn
                  counterBtn={true}
                  addcartBtn={true}
                  counterStyle="py-2 w-40"
                />
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default QuickView;
