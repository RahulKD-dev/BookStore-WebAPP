import React from "react";

const StoreCard = ({ data }) => {
  return (
    <div className="card w-full bg-base-300 z-0 p-3 hover:scale-105 transition-transform duration-300 shadow-md">
        <figure>
          <img
            className="w-full h-78 object-cover"
            src={data.image}
            alt={data.title}
          />
        </figure>
        <div className="">
          <h2 className="font-bold dark:text-black text-xl mb-2">
            {data.name}
            <div className="badge badge-secondary mx-3">{data.category}</div>
          </h2>
          <p className="text-gray-700 text-base mb-4">
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="">
            <div className="badge badge-outline dark:text-black">${(data.price ?? 0).toFixed(2)}</div>
            <button className="border-2 p-1 rounded-xl float-right bg-green-500 text-white text-sm hover:bg-green-600 hover:cursor-pointer">Buy Now</button>
          </div>
        </div>
    </div>
  );
};

export default StoreCard;
