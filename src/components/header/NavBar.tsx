"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation"; // ← added
import { menuList } from "@/src/utilits/NavItems";
import Link from "next/link";
import logo from "@/src/assets/logo/logo.svg";
import Image from "next/image";
import { LuUserRound } from "react-icons/lu";

import MegaMenu from "./MegaMenu";
import { RiArrowDownSLine } from "react-icons/ri";
import { archivoa } from "@/src/app/font";
import { FiMenu } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import ResponsiveBar from "./ResponsiveBar";
import CartSideBar from "../cart/CartSideBar";
import SearchBar from "./SearchBar";

const NavBar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20); // change 20→px threshold if needed
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`
    group ${
      archivoa.className
    } sticky top-0 z-30 transition-colors duration-300
    ${scrolled ? "bg-white border-b border-[#262626]/20" : "bg-transparent"}
  `}
    >
      <div
        className={` 
          Container relative z-50 flex items-center justify-between py-2
          border-b border-white/20 
          ${isHome ? `bg-transparent  ${scrolled ? "text-primary":"text-white"}` : "bg-white text-primary"} 
          before:absolute before:inset-0 before:bg-white
          before:scale-y-0 before:origin-top before:transition-transform
          before:duration-300 group-hover:before:scale-y-100
        `}
      >
        {/* LEFT MENU */}
        <div className="relative z-10">
          <ul className="lg:flex hidden items-center gap-8 uppercase text-sm font-medium">
            {menuList.map((item, index) => (
              <li
                key={index}
                className="relative group/menu group-hover:text-primary hover:text-[#262626]"
              >
                <div className="flex items-center gap-1">
                  <Link
                    href={item.link}
                    className="
                      tracking-wider transition-colors duration-300 
                      relative pb-1
                      after:absolute after:left-0 after:bottom-0 
                      after:h-px after:w-0 
                      after:bg-current 
                      after:transition-all after:duration-300
                      hover:after:w-full flex items-center
                    "
                  >
                    {item.title}
                  </Link>

                  {item.subMenu && (
                    <span>
                      <RiArrowDownSLine />
                    </span>
                  )}
                </div>

                {item.subMenu && <MegaMenu categories={item.subMenu} />}
              </li>
            ))}
          </ul>

          {/* MOBILE MENU ICON */}
          <div
            className="lg:hidden group-hover:text-[#262626] cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <RxCross2 size={30} /> : <FiMenu size={30} />}
          </div>
        </div>

        {/* LOGO */}
        <Link href="/">
          <div className="lg:ml-[-180px] ml-10 relative z-10">
            <Image src={logo} alt="logo" width={80} height={80} />
          </div>
        </Link>

        {/* ICONS */}
        <div
          className={`flex items-center lg:gap-5 gap-3 uppercase transition-colors duration-300 group-hover:text-[#262626] ${
            isHome ? `${scrolled ? "text-[#262626]":""}` : "text-[#262626]"
          }   relative z-10 cursor-pointer`}
        >
          <Link href="/account/login">
            <LuUserRound size={20} />
          </Link>
          <SearchBar />
          <CartSideBar isHome={isHome} scrolled={scrolled} />
        </div>
      </div>

      {/* RESPONSIVE BAR */}
      {menuOpen && (
        <div>
          <ResponsiveBar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        </div>
      )}
    </div>
  );
};

export default NavBar;
