import React from 'react';
import { Star } from 'lucide-react'; 

const reviews = [
  {
    name: "Aarav Mehta",
    comment: "Amazing food and cozy ambiance. Loved the desserts!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    comment: "Great service and delicious menu options. Will visit again!",
    rating: 4,
  },
  {
    name: "Rohan Patel",
    comment: "Nice experience, especially the mocktails. Worth it!",
    rating: 5,
  },
];

const Reviews = () => {
  return (
    <div className="bg-white py-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Customer Reviews</h2>
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-6xl mx-auto">
        {reviews.map((review, index) => (
          <div key={index} className="bg-gray-100 rounded-2xl shadow-md p-6 w-full max-w-sm text-center">
            <h3 className="text-xl font-semibold mb-2">{review.name}</h3>
            <p className="text-gray-700 mb-4">{review.comment}</p>
            <div className="flex justify-center">
              {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="text-yellow-400 fill-yellow-400 w-5 h-5" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Reviews;
