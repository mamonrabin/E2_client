/* eslint-disable react/no-unescaped-entities */
import React from "react";

const page = () => {
  return (
    <div className="py-16 Container">
      <div className="flex items-center justify-center flex-col">
        <h2 className="md:text-4xl text-2xl uppercase font-semibold tracking-[4px]">
          About titasweb
        </h2>

        <div className="md:px-50 mt-12 text-gray-600">
          <p className="text-center">
            Founded in Florence, Italy, in 1921, Gucci is one of the world’s
            leading luxury brands. Following the House’s centenary, Gucci forges
            ahead continuing to redefine luxury while celebrating creativity,
            Italian craftsmanship, and innovation.
          </p>
          <p className="text-center mt-4">
            oGucci is part of the global luxury group Kering, which manages
            renowned Houses in fashion, leather goods, jewelry, and eyewear.
          </p>
          <p className="text-center mt-4">
           Discover the stories behind the House's collections, exclusively on <span className="font-medium underline text-[#262626] cursor-pointer">Stories</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
