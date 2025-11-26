import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div>
      <div className="Container mt-12">
        <div className="flex items-center justify-center flex-col gap-2">
          <h2 className="text-2xl uppercase font-bold">Create an account</h2>
          <p className="text-gray-600 text-sm text-center">
            Enter your information below to proceed. If you already have an
            account, please log in instead.
          </p>
        </div>

        <div className="xl:px-80 lg:px-60 md:px-40 mt-8">
          <form className="flex flex-col gap-4">
            <div className="flex lg:flex-row flex-col items-center gap-4">
              <input
                className="px-4 py-2.5 border border-[#262626]/30 outline-none w-full"
                type="text"
                placeholder="FirstName"
              />
              <input
                className="px-4 py-2.5 border border-[#262626]/30 outline-none w-full"
                type="text"
                placeholder="LastName"
              />
            </div>
            <input
              className="px-4 py-2.5 border border-[#262626]/30 outline-none"
              type="email"
              placeholder="Email Address"
            />
            <input
              className="px-4 py-2.5 border border-[#262626]/30 outline-none"
              type="text"
              placeholder="Password"
            />

            <button
              type="submit"
              className="relative border   border-[#0FB2AE] hover:text-[#0FB2AE] duration-300  overflow-hidden px-8 py-3 text-sm font-medium text-white uppercase rounded-4xl group cursor-pointer"
            >
              <span className="relative z-10">Create an account</span>
              <span className="absolute inset-0 bg-[#0FB2AE]  group-hover:-translate-y-full transition-transform duration-300 ease-in-out"></span>
            </button>

            <div className="flex items-center justify-center flex-col">
              <p className="font-medium">
                Already have an account?{" "}
                <Link
                  href="/account/login"
                  className="text-sm text-gray-500 underline hover:text-[#AC0000] duration-300 cursor-pointer"
                >
                  login
                </Link>
              </p>

              {/* <Link href="/account/recover" className='text-sm text-gray-500 underline hover:text-[#AC0000] duration-300 cursor-pointer'>Forgot your password?</Link> */}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default page;
