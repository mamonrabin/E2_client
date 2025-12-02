import { cartList } from "@/src/api/cartApi";
import Image from "next/image";
import React from "react";
import { TbShoppingCartOff } from "react-icons/tb";
import AddBtn from "./AddBtn";
import { LuTrash2 } from "react-icons/lu";
import Link from "next/link";

interface CartSideBarProductsProps {
  closeSidebar: () => void;
}

const CartSideBarProducts = ({ closeSidebar }: CartSideBarProductsProps) => {
  const isEmpty = cartList.length === 0;

  return (
    <div className="p-4">
      {/* ---------- Empty Cart UI ---------- */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center mt-30">
          <p className="text-8xl text-gray-300">
            <TbShoppingCartOff />
          </p>
          <p className="mt-2 text-lg">Your cart is currently empty.</p>

          <button className="relative border mt-4 border-[#0FB2AE] hover:text-[#0FB2AE] duration-300 overflow-hidden px-8 py-3 text-sm font-semibold text-white uppercase rounded-4xl group cursor-pointer">
            <span className="relative z-10">Start Shopping</span>
            <span className="absolute inset-0 bg-[#0FB2AE] group-hover:-translate-y-full transition-transform duration-300 ease-in-out"></span>
          </button>
        </div>
      )}

      {/* ---------- Show Products When Cart Has Items ---------- */}
      {!isEmpty && (
        <div>
          <div className="md:space-y-4 space-y-2 md:h-[360px] h-[380px] overflow-y-auto">
            {cartList.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 border md:px-3 py-3 rounded-xl"
              >
                <Image
                  src={item.thumbelImage.src}
                  alt={item.title}
                  width={80}
                  height={80}
                  className="w-20 h-20 object-cover rounded-md"
                />

                <div className="flex-1">
                  <div className="flex md:flex-row flex-col md:gap-0 gap-1 md:items-center justify-between">
                    <h3 className="text-sm font-semibold line-clamp-1">
                      {item.title}
                    </h3>
                    <div className="font-medium">
                      TK. {item.price * item.quintity}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm">Size: {item.size}</p>

                  <div className="flex items-center gap-2">
                    <AddBtn
                      addcartBtn={false}
                      counterStyle="w-20 py-0.5 rounded"
                    />

                    <div className="w-7.5 h-7.5 cursor-pointer border rounded bg-red-500 hover:bg-red-900 duration-300 flex items-center justify-center text-white">
                      <LuTrash2 />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ---------- Buttons ---------- */}
          <div className="flex flex-col gap-4 md:mt-12 mt-30">
            {/* VIEW CART BUTTON WITH CLOSE SIDEBAR */}
            <Link href="/cart" onClick={closeSidebar}>
              <button className="w-full bg-[#262626] rounded hover:bg-secondary duration-300 cursor-pointer text-sm text-white uppercase py-2 tracking-widest">
                view cart
              </button>
            </Link>

            {/* CHECKOUT BUTTON */}
            <Link href="/checkout" onClick={closeSidebar}>
            <button className="w-full bg-[#262626] rounded hover:bg-secondary duration-300 cursor-pointer flex items-center justify-center gap-8 text-white uppercase py-2 tracking-widest text-sm">
              <span>Checkout</span> <span>.</span> <span>TK.1528</span>
            </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartSideBarProducts;
