import React from "react";

const Banner = () => {
  return (
    <div className="max-w-screen-2xl container mx-auto  flex flex-col md:flex-row  ">
      <div className="w-full md:w-1/2 p-8 mt-12 md:mt-32 order-1 md:order-0">
        <h1 className="text-4xl font-bold">
          Hello, Welcome here to learn something{" "}
          <span className="text-pink-700">new everyday!!!</span>
        </h1>
        <p className="text-lg mt-10 md:mt-20">
          Your one-stop destination for discovering, reading, and sharing books.
        Explore thousands of titles across genres, from timeless classics to
        modern bestsellers—all at your fingertips.
        </p>
        <label className={`outline-1 rounded p-2 mt-5 md:mt-10 w-full flex items-center gap-2 `}>
          <svg
            className="h-[2em] opacity-80"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <rect width="20" height="16" x="2" y="4" rx="2"></rect>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
            </g>
          </svg>
          <input type="email" className="w-full outline-none px-5" placeholder="Enter e-mail for login.."/>
        </label>
        <button className="btn btn-secondary mt-6">Login</button>
      </div>
      <div className="w-full md:w-1/2 pt-16 justify-center flex">
        <img src="/Banner.png" className="hidden md:block h-150 "/>
        <img src="/Banner1.png" className=" block md:hidden h-75 "/>
      </div>
    </div>
  );
};

export default Banner;
