import { Heart, Search, ShoppingCart } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import * as TooltipPrimitive from "@radix-ui/react-tooltip";
import React from "react";
import QuickView from "./QuickView";

const TooltipIcon = () => {
  return (
    <TooltipProvider>
      <div className="bg-white border border-white/20 flex flex-col gap-2 p-2 rounded-[2px]">

        <Tooltip>
          <TooltipTrigger asChild>
            <p className="cursor-pointer"><Heart size={16} /></p>
          </TooltipTrigger>
          <TooltipContent
            side="left"
             className="bg-white rounded-[2px] uppercase r text-black border border-white shadow"
          >
            Add Wishlist
            <TooltipPrimitive.Arrow className="fill-white" />
          </TooltipContent>
        </Tooltip>

        
        <QuickView/>

        <Tooltip>
          <TooltipTrigger asChild>
            <p className="cursor-pointer"><ShoppingCart size={16} /></p>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            className="bg-white rounded-[2px] uppercase r text-black border border-white shadow"
          >
            Add to Cart
            <TooltipPrimitive.Arrow className="fill-white" />
          </TooltipContent>
        </Tooltip>
        

      </div>
    </TooltipProvider>
  );
};

export default TooltipIcon;
