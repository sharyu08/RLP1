import React from 'react';

const Reservation = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-xl w-full">
        <h2 className="text-3xl font-bold text-center mb-6 text-[#c4334b]">Make a Reservation</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-[#31473A] focus:border-[#31473A]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              placeholder="example@email.com"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-[#31473A] focus:border-[#31473A]"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input
                type="date"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-[#31473A] focus:border-[#31473A]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Time</label>
              <input
                type="time"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-[#31473A] focus:border-[#31473A]"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Number of Guests</label>
            <input
              type="number"
              min="1"
              placeholder="2"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-[#31473A] focus:border-[#31473A]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-[#c4334b] hover:bg-[#3b5c47] text-white font-semibold py-2 px-4 rounded-xl shadow-md transition duration-300"
          >
            Reserve Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reservation;
