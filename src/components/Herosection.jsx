import React from 'react';
import { motion } from 'framer-motion';
import restaurant from '../assets/restaurant.jpg';
import kitchen from '../assets/kitchen.svg';
import coffee from '../assets/coffee.jpg';
// import coffee from '../assets/breakfast.jpg';
// import coffee from '../assets/Cheesecake.jpg';
// import coffee from '../assets/dinner.jpg';
// import coffee from '../assets/lunch.jpg';
// import coffee from '../assets/wine.jpg';


const HomePage = () => {
  return (
    <div className="w-full overflow-x-hidden text-white">
      {/* HERO SECTION */}
      <div className="relative w-full min-h-screen">
        {/* Background image */}
        <img
          src={restaurant}
          alt="Delicious food at our restaurant"
          className="w-full h-full object-cover absolute inset-0 z-0"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0  bg-opacity-60 z-10 flex flex-col items-center justify-center text-center px-4">
          <div className="transform -translate-y-6">
            <div className="flex items-center justify-center mb-4">
              <img className="h-20 w-20 mr-3" src={kitchen} alt="kitchen" />
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white drop-shadow-[1px_1px_2px_black]">
                Craving Something Tasty?
              </h1>
            </div>
            <p className="text-lg sm:text-xl mb-6 drop-shadow-[1px_1px_1px_black]">
              We’ve Got You!
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-yellow-500 hover:bg-red-500 text-black font-semibold py-2 px-6 rounded-full">
                Order Online
              </button>
              <button className="bg-transparent border border-yellow-500 hover:bg-red-500 hover:text-black text-white font-semibold py-2 px-6 rounded-full">
                View on Map
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* WELCOME SECTION */}
      <div className="relative border-b border-neutral-800 min-h-[800px] border-grey-300 text-black overflow-hidden py-20">
        <div className="text-center px-4 mb-10">
          <span className="bg-yellow-200 text-black rounded-full inline-block text-sm font-medium px-4 py-1 uppercase">
            Welcome to BISTRO
          </span>
          <h2 className="text-3xl font-bold mt-4">
            Enjoy Our Finest Coffee & Dishes
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row justify-center items-center gap-10 px-6">
          {/* Coffee Image Animation */}
          <motion.img
            src={coffee}
            alt="Coffee"
            className="rounded-lg w-64 h-64 object-cover shadow-lg"
            initial={{ x: -150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          />

          {/* Paragraph Animation */}
          <motion.p
            className="max-w-md text-gray-800 text-lg text-center lg:text-left"
            initial={{ x: 150, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Enjoy the rich aroma and flavor of our freshly brewed coffee, made from the finest beans to energize your day. Discover the warmth and comfort in every cup.
          </motion.p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
