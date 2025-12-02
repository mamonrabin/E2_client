import React from "react";

const page = () => {
  return (
    <div className="py-16 Container">
      <div className="flex items-center justify-center flex-col">
        <h2 className="md:text-4xl text-2xl font-bold uppercase tracking-[3px]">Contact information</h2>
        <p className="mt-8 font-medium">
          Have a question or need assistance? Reach out to Kalonbds friendly
          support team for help with orders, products, or styling advice.
        </p>
      </div>

      <ul className="md:ml-65 ml-4 mt-12 flex flex-col gap-2">
        <li className="pb-4 list-disc">
          <span className="font-bold">Trade name:</span> TITASWEB // তিতাসওয়েব
        </li>
        <li className="list-disc">
          <span className="font-bold">Phone number:</span> +8801746770324
        </li>
        <li className="list-disc">
          <span className="font-bold">Email:</span> almamon757@gmail.com
        </li>
        <li className="list-disc">
          <span className="font-bold">warehouse address:</span> Cha 70,north badda,5th floor,pragati
          sarani Badda,Dhaka 1229
        </li>
        <li className="list-disc">
          <span className="font-bold">Trade number:</span> FRAD/TDCA/124613/2025
        </li>
      </ul>
    </div>
  );
};

export default page;
