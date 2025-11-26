"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaXmark } from "react-icons/fa6";
import { LuShoppingBag } from "react-icons/lu";

import { TbShoppingCartOff } from "react-icons/tb";



interface CartSideBarProps {
  isHome: boolean;
}

const CartSideBar = ({ isHome }: CartSideBarProps) => {
  return (
    <Sheet>
      <SheetTrigger>
        <div className="relative cursor-pointer">
          <LuShoppingBag size={20} />
          <p className={`absolute -top-1 -right-1 w-4 h-4 rounded-full  group-hover:bg-[#262626] ${isHome ? "bg-white":"bg-[#262626] text-white"} group-hover:text-white duration-300 text-[#262626] text-[12px] font-semibold flex items-center justify-center`}>
            0
          </p>
        </div>
      </SheetTrigger>
      <SheetContent className="lg:max-w-lg max-w-lg">
        <div className="Container flex items-center justify-between uppercase border-b border-gray-300 py-2">
          <p className="text-base tracking-wider font-medium">cart</p>
          <SheetClose>
            <p className="text-xl hover:text-primary duration-300 cursor-pointer">
              <FaXmark />
            </p>
          </SheetClose>
        </div>

        <div className="flex flex-col items-center justify-center mt-30">
          <p className="text-8xl text-gray-300">
            <TbShoppingCartOff />
          </p>
          <p className="mt-2 text-lg">Your cart is currently empty.</p>
          <button className="relative border mt-4  border-[#0FB2AE] hover:text-[#0FB2AE] duration-300  overflow-hidden px-8 py-3 text-sm font-semibold text-white uppercase rounded-4xl group cursor-pointer">
            <span className="relative z-10">Start Shopping</span>
            <span className="absolute inset-0 bg-[#0FB2AE]  group-hover:-translate-y-full transition-transform duration-300 ease-in-out"></span>
          </button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSideBar;
