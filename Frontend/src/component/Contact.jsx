import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  return (
    <div className="mt-20">
      <Navbar />
      <div className="flex justify-center items-center min-h-screen bg-gray-100  dark:bg-black ">
        <form className="bg-white shadow-md rounded-lg p-8 w-full max-w-md  dark:bg-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-center">Contact Us</h2>

          {/* Name */}
          <label className="block mb-2 font-semibold">Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          {/* Email */}
          <label className="block mt-4 mb-2 font-semibold">Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          {/* Message */}
          <label className="block mt-4 mb-2 font-semibold">Message</label>
          <textarea
            placeholder="Write your message..."
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="4"
            required
          ></textarea>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-6 bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            Send Message
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
