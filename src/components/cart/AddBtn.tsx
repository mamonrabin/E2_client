/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Minus, Plus } from "lucide-react";
import React, {  useState } from "react";


interface AddBtnProps {
  product?: any;
  counterBtn?: boolean;
  addcartBtn?: boolean;
  buyBtn?: boolean;
  counterStyle?: string;
  counterMainStyle?: string;
  selectedColor?: string;
  selectedSize?: string;
  Quantity?: number;
}

const AddBtn: React.FC<AddBtnProps> = ({

  counterBtn = true,
  addcartBtn = true,
  buyBtn = false,
  counterStyle,
  counterMainStyle,
  Quantity,
}) => {


  const [count, setCount] = useState<number>(Quantity && Quantity > 0 ? Quantity : 1);

 

  console.log()

  const handleIncrement = () => {
  const newCount = count + 1;
  setCount(newCount);
};

  const handleDecrement = () => {
  const newCount = count > 1 ? count - 1 : 1;
  setCount(newCount);
};

  const [isCartLoading, setIsCartLoading] = useState(false);

  

  return (
    <div>
      <div className={`flex items-center gap-2 ${counterMainStyle}`}>
        {counterBtn && (
          <div
            className={`flex items-center justify-between border border-[#262629]/40 hover:border-primary/40 duration-300 px-2 ${counterStyle}`}
          >
            <p
              onClick={handleDecrement}
              className="cursor-pointer text-[#262629]/40 hover:text-primary/60 duration-300"
            >
              <Minus size={16} />
            </p>
            <span>{count}</span>
            <p
              onClick={handleIncrement}
              className="cursor-pointer text-[#262629]/40 hover:text-primary/60 duration-300"
            >
              <Plus size={16} />
            </p>
          </div>
        )}

        {addcartBtn && (
          <div
            // onClick={handleAddToCart}
            className="w-full bg-secondary hover:bg-primary cursor-pointer duration-300 text-white text-center py-2.5"
          >
            <button className="text-sm outline-none cursor-pointer">
              {isCartLoading ? (
                <span>cart adding...</span>
              ) : (
                <span className="uppercase">add to cart</span>
              )}
            </button>
          </div>
        )}
       
      </div>

       {buyBtn && (
          <div
            // onClick={handleAddToCart}
            className="w-full mt-3 bg-primary hover:bg-secondary cursor-pointer duration-300 text-white text-center py-2.5"
          >
            <button className="text-sm outline-none cursor-pointer">
              {isCartLoading ? (
                <span>cart adding...</span>
              ) : (
                <span className="uppercase">BUY it NOW</span>
              )}
            </button>
          </div>
        )}
    </div>
  );
};

export default AddBtn;
