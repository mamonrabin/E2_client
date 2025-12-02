"use client"
import CheckoutProducts from "@/src/components/checkout/CheckoutProducts";
import CheckoutForm from "@/src/form/CheckoutForm";
import { ChevronDown } from "lucide-react";
import React, { useState } from "react";

const Page = () => {
  // state for showing/hiding order summary
  const [showSummary, setShowSummary] = useState(false);

  return (
    <div>
      <div className="Container grid lg:grid-cols-2 xl:gap-12 gap-8 mt-6">
        {/* Mobile View */}
        <div className="lg:hidden md:mt-12">
          <div
            className="flex items-center justify-between w-full cursor-pointer"
            onClick={() => setShowSummary(!showSummary)}
          >
            <p className="text-secondary flex items-center w-full">
              <span>Order summary </span>
              <span
                className={`transition-transform duration-300 ${
                  showSummary ? "rotate-180" : "rotate-0"
                }`}
              >
                <ChevronDown size={18} />
              </span>
            </p>
            <p className="font-medium text-base">TK.1250</p>
          </div>

          {/* Toggle checkout products */}
          {showSummary && (
            <div className="mt-4">
              <CheckoutProducts />
            </div>
          )}
        </div>

        {/* Checkout Form */}
        <div  onClick={() => setShowSummary(false)}>
          <CheckoutForm />
        </div>

        {/* Desktop View */}
        <div className="hidden lg:block">
          <CheckoutProducts />
        </div>
      </div>
    </div>
  );
};

export default Page;
