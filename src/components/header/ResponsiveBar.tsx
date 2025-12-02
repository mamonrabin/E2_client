"use client";

import { useState } from "react";
import { menuList } from "@/src/utilits/NavItems";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";

interface ResponsiveBarProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void; // callback to close menu
}

const ResponsiveBar = ({ menuOpen, setMenuOpen }: ResponsiveBarProps) => {
  const [openMenu, setOpenMenu] = useState<number | null>(null); 
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  // Close menu when link is clicked
  const handleLinkClick = () => {
    setMenuOpen(false);
    setOpenMenu(null);
    setOpenCategory(null);
  };

  return (
    <div
      className={`
        bg-white min-h-screen z-50 w-full absolute top-24 Container p-4
        transition-all duration-500 ease-in-out
        ${menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
      `}
    >
      <ul className="flex flex-col mt-6 gap-3 uppercase text-lg font-medium w-full">
        {menuList.map((item, index) => {
          const isOpen = openMenu === index;

          return (
            <li key={index} className="border-b pb-3 text-primary cursor-pointer">
              {/* MAIN MENU BUTTON */}
              <button
                className="flex w-full items-center justify-between hover:text-[#262626] duration-300 cursor-pointer"
                onClick={() => {
                  setOpenMenu(isOpen ? null : index);
                  setOpenCategory(null);
                }}
              >
                <Link href={item.link} onClick={handleLinkClick}>
                  {item.title}
                </Link>

                {item.subMenu && (
                  <IoIosArrowRoundForward
                    className={`transition-transform ${isOpen ? "rotate-90" : ""}`}
                  />
                )}
              </button>

              {/* CATEGORY DROPDOWN */}
              {isOpen && item.subMenu && (
                <ul className="mt-3 pl-4 flex flex-col gap-3 text-base normal-case">
                  {item.subMenu.map((cat, cIndex) => {
                    const isCategoryOpen = openCategory === cIndex;

                    return (
                      <li key={cat.id} className="cursor-pointer">
                        {/* CATEGORY BUTTON */}
                        <button
                          className="flex w-full items-center hover:text-[#262626] duration-300 justify-between cursor-pointer"
                          onClick={() =>
                            setOpenCategory(isCategoryOpen ? null : cIndex)
                          }
                        >
                          <span>{cat.category}</span>

                          {cat.subCategories && (
                            <IoIosArrowRoundForward
                              className={`transition-transform ${
                                isCategoryOpen ? "rotate-90" : ""
                              }`}
                            />
                          )}
                        </button>

                        {/* SUB-CATEGORIES */}
                        {isCategoryOpen && cat.subCategories && (
                          <ul className="pl-4 mt-2 flex flex-col gap-2 text-sm">
                            {cat.subCategories.map((sub) => (
                              <li
                                key={sub.id}
                                className="hover:text-[#262626] duration-300"
                              >
                                <Link href="/shop" onClick={handleLinkClick}>
                                  {sub.subCategory}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ResponsiveBar;
