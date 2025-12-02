import { TCategory } from "@/src/types";
import Link from "next/link";
import React from "react";

interface categoryProps {
    categories:TCategory[]
}

const MegaMenu:React.FC<categoryProps> = ({ categories }) => {
  return (
    <div
      className="
        invisible group-hover/menu:visible opacity-0 group-hover/menu:opacity-100 
        absolute -left-21 top-20 group-hover/menu:top-15 w-[1300px]
        bg-white text-black shadow-lg
        transition-all duration-300 border-t 
        px-6 py-8
      "
    >
      <div className="grid grid-cols-5 gap-6 mt-4">
        {categories.map((cat) => (
          <div key={cat.id}>
            {/* Category title */}
            <h4 className="font-semibold text-sm text-primary tracking-widest mb-3  pb-1">
              {cat.category}
            </h4>

            {/* Sub-categories */}
            <ul className="space-y-1">
              {cat.subCategories.map((sub) => (
                <li key={sub.id}>
                  <Link
                    href="/shop"
                    className="
                      text-[13px] text-primary hover:text-black 
                      transition-colors duration-300
                    "
                  >
                    {sub.subCategory}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MegaMenu;
