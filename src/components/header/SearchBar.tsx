"use client";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaXmark } from "react-icons/fa6";

import { GoSearch } from "react-icons/go";

const SearchBar = () => {
  return (
    <Sheet>
      <SheetTrigger className="cursor-pointer">
        <GoSearch size={20} />
      </SheetTrigger>
      <SheetContent className="lg:max-w-lg max-w-lg  z-50">
        <div className="Container flex items-center justify-between uppercase border-b border-gray-300 py-2">
          <form className="w-full">
            <input 
            className="w-full outline-none"
            type="text" placeholder="Search for anything..." />
          </form>
          <SheetClose>
            <p className="text-xl hover:text-primary duration-300 cursor-pointer">
              <FaXmark />
            </p>
          </SheetClose>
        </div>

        <div className="Container border-b border-gray-300 pb-8">
            <p className="uppercase text-[12px] font-semibold text-gray-800 tracking-widest">Suggestions</p>

            <ul className="mt-4 flex items-center gap-2 uppercase text-[12px] text-gray-500">
                <li className="px-4 py-1 rounded-xl hover:bg-[#0FB2AE] hover:text-white duration-300 border border-gray-300 cursor-pointer">front</li>
                <li className="px-4 py-1 rounded-xl hover:bg-[#0FB2AE] hover:text-white duration-300 border border-gray-300 cursor-pointer">pants</li>
                <li className="px-4 py-1 rounded-xl hover:bg-[#0FB2AE] hover:text-white duration-300 border border-gray-300 cursor-pointer">shirt</li>
                <li className="px-4 hidden md:block py-1 rounded-xl hover:bg-[#0FB2AE] hover:text-white duration-300 border border-gray-300 cursor-pointer">underwears</li>
                <li className="px-4 hidden md:block py-1 rounded-xl hover:bg-[#0FB2AE] hover:text-white duration-300 border border-gray-300 cursor-pointer">belts</li>
            </ul>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default SearchBar;
