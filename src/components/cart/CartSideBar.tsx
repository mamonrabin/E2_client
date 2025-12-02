"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaXmark } from "react-icons/fa6";
import { LuShoppingBag } from "react-icons/lu";

import CartSideBarProducts from "./CartSideBarProducts";
import { useState } from "react";

interface CartSideBarProps {
  isHome: boolean;
  scrolled: boolean;
}

const CartSideBar = ({ isHome, scrolled }: CartSideBarProps) => {
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <Sheet open={openSidebar} onOpenChange={setOpenSidebar}>
      <SheetTrigger>
        <div className="relative cursor-pointer" onClick={() => setOpenSidebar(true)}>
          <LuShoppingBag size={20} />
          <p
            className={`absolute -top-1 -right-1 w-4 h-4 rounded-full group-hover:bg-[#262626] ${
              isHome ? (scrolled ? "bg-[#262626] text-white" : "bg-white") : "bg-[#262626] text-white"
            } group-hover:text-white duration-300 text-[#262626] text-[12px] font-semibold flex items-center justify-center`}
          >
            3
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

        {/* PASS SIDEBAR CLOSE FUNCTION */}
        <CartSideBarProducts closeSidebar={() => setOpenSidebar(false)} />
      </SheetContent>
    </Sheet>
  );
};

export default CartSideBar;
