'use client';

import { useState, useEffect } from 'react';
import ProductCard from './product/ProductCard';

const FlashSales = ({ products = [] }) => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const flashProducts = products.length > 0 
    ? products 
    : [...Array(6)].map((_, i) => ({
        id: i + 1,
        name: 'Flash Sale Product',
        is_flash_sale: true,
        discount_percentage: 30 + i * 5,
        rating: 4.5,
        review_count: 45,
        regular_price: 100000,
        sale_price: 70000,
        thumbnail_url: '',
      }));

  return (
    <div className="bg-white rounded-xl shadow-sm border border-orange-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <div className="w-3 h-8 bg-orange-500 rounded"></div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Flash Sales
          </h2>
        </div>

        {/* Countdown Timer */}
        <div className="flex items-center space-x-4">
          <div className="text-gray-600 font-medium">Ends in:</div>
          <div className="flex space-x-2">
            <div className="bg-gray-800 text-white px-3 py-2 rounded-lg text-center min-w-16">
              <div className="text-2xl font-bold">{timeLeft.hours.toString().padStart(2, '0')}</div>
              <div className="text-xs text-gray-300">Hours</div>
            </div>
            <div className="text-2xl font-bold text-gray-800">:</div>
            <div className="bg-gray-800 text-white px-3 py-2 rounded-lg text-center min-w-16">
              <div className="text-2xl font-bold">{timeLeft.minutes.toString().padStart(2, '0')}</div>
              <div className="text-xs text-gray-300">Minutes</div>
            </div>
            <div className="text-2xl font-bold text-gray-800">:</div>
            <div className="bg-gray-800 text-white px-3 py-2 rounded-lg text-center min-w-16">
              <div className="text-2xl font-bold">{timeLeft.seconds.toString().padStart(2, '0')}</div>
              <div className="text-xs text-gray-300">Seconds</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {flashProducts.map((product, index) => (
          <div key={product.id || index} className="relative">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div className="text-center mt-8">
        <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg font-bold transition-colors">
          View All Flash Sales
        </button>
      </div>
    </div>
  );
};

export default FlashSales;