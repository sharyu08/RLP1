import React from 'react';
import { FaStar } from 'react-icons/fa';

const Map = () => {
  return (
    <div className="text-center py-10 px-4">
      <h1 className="text-2xl font-bold text-red-600 mb-4">Visit Us at Nagpur Bistro</h1>

      <div className="flex justify-center mb-6">
        <iframe
          title="Nagpur Bistro Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.240144131679!2d79.07182027466274!3d21.14580068371579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c064c12f12ff%3A0xc8b3e4e8ec9e22c5!2sBistro%2C%20Nagpur!5e0!3m2!1sen!2sin!4v1654856321984!5m2!1sen!2sin"
          width="400"
          height="300"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="rounded-lg shadow-md border"
        ></iframe>
      </div>

      {/* Rate Us */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Rate Us</h2>
        <div className="flex justify-center gap-2 text-yellow-500 text-2xl">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>
      </div>

      {/* Get Offer */}
      <div className="mb-6">
        <button className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition">
          Get Exclusive Offer
        </button>
      </div>

      {/* Signup Bar */}
      <div className="max-w-md mx-auto">
        <h3 className="text-lg font-medium mb-2 text-gray-700">Sign up to receive offers:</h3>
        <div className="flex">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring focus:ring-blue-300"
          />
          <button className="bg-[#c4334b] text-white px-4 py-2 rounded-r-md hover:bg-[#a3283a] transition">

            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Map;
