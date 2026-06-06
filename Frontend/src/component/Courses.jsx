import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StoreCard from "./StoreCard";
import Navbar from "./Navbar";
import Footer from "./Footer";
import axios from "axios";

const Courses = () => {
  const [book, setBook] = useState([]);
  const [visibleCount, setVisibleCount] = useState(20);
  const handleLoadMore = () => {
    setVisibleCount(visibleCount + 12);
  };
  useEffect(() => {
    const getBook = async () => {
      try {
        const res = await axios.get("http://localhost:6969/book");
        setBook(res.data);
      } catch (error) {
        console.error("Error", error);
      }
    };
    getBook();
  }, []);
  return (
    <div>
      <Navbar />
      <div className="w-screen">
        <div className=" mt-20 mx-7">
          <h1 className="font-extrabold text-2xl text-center font-serif">
            Courses
          </h1>
          <p className="m-9">
            lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas,
            voluptate
          </p>
          <Link to="/" className="btn bg-pink-200 hover:bg-pink-600 m-9">
            Back
          </Link>
        </div>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 
  mx-10 my-10 "
        >
          {book.slice(0, visibleCount).map((data, index) => (
            <div key={index} className="p-4">
              <StoreCard data={data} />
            </div>
          ))}
        </div>
        <div className="flex justify-center my-6 ">
          {visibleCount < book.length && (
            <button
              onClick={handleLoadMore}
              className=" hover:scale-95 bg-blue-500 h-10 w-30 rounded-xl hover:bg-blue-600"
            >
              {" "}
              Load More....
            </button>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Courses;
