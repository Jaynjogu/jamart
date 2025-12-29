'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaStarHalfAlt, FaRegStar, FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Format price with Nigerian Naira symbol
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
    }).format(price);
  };

  // Render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    // Full stars
    for (let i = 0; i < fullStars; i++) {
      stars.push(<FaStar key={`full-${i}`} className="text-yellow-400 w-4 h-4" />);
    }

    // Half star
    if (hasHalfStar) {
      stars.push(<FaStarHalfAlt key="half" className="text-yellow-400 w-4 h-4" />);
    }

    // Empty stars
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FaRegStar key={`empty-${i}`} className="text-gray-300 w-4 h-4" />);
    }

    return stars;
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Container */}
      <div className="relative overflow-hidden bg-gray-50">
        {/* Image */}
        <div className="relative h-48 md:h-56">
          {product.thumbnail_url ? (
            <Image
              src={product.thumbnail_url}
              alt={product.name}
              fill
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <span className="text-gray-400 text-sm">No Image</span>
            </div>
          )}
          
          {/* Discount Badge */}
          {product.discount_percentage > 0 && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              -{product.discount_percentage}%
            </div>
          )}

          {/* Flash Sale Badge */}
          {product.is_flash_sale && (
            <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-md">
              FLASH SALE
            </div>
          )}

          {/* Quick Actions (Visible on Hover) */}
          <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
            <div className="flex justify-center space-x-3">
              <button className="bg-white hover:bg-gray-100 text-gray-800 p-2 rounded-full transition-colors">
                <FaEye className="w-4 h-4" />
              </button>
              <button 
                className={`${isLiked ? 'bg-red-500 text-white' : 'bg-white text-gray-800 hover:bg-gray-100'} p-2 rounded-full transition-colors`}
                onClick={() => setIsLiked(!isLiked)}
              >
                <FaHeart className="w-4 h-4" />
              </button>
              <button className="bg-orange-500 hover:bg-orange-600 text-white p-2 rounded-full transition-colors">
                <FaShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Category/Brand */}
        <div className="flex items-center justify-between mb-2">
          {product.brand && (
            <span className="text-xs text-gray-500 font-medium">
              {product.brand.name}
            </span>
          )}
          {!product.is_in_stock && (
            <span className="text-xs text-red-500 font-medium bg-red-50 px-2 py-1 rounded">
              Out of Stock
            </span>
          )}
        </div>

        {/* Product Name */}
        <Link href={`/product/${product.slug || product.id}`}>
          <h3 className="text-sm font-medium text-gray-800 mb-2 hover:text-orange-600 transition-colors line-clamp-2 h-10">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center mr-2">
            {renderStars(product.rating)}
          </div>
          <span className="text-xs text-gray-500">
            ({product.review_count || 0})
          </span>
        </div>

        {/* Pricing */}
        <div className="mb-3">
          <div className="flex items-center space-x-2">
            {/* Sale Price */}
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.sale_price || product.regular_price)}
            </span>
            
            {/* Regular Price (if on sale) */}
            {product.sale_price && product.regular_price > product.sale_price && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.regular_price)}
              </span>
            )}
          </div>
          
          {/* Per Month Price (if expensive) */}
          {(product.regular_price > 100000) && (
            <div className="text-xs text-gray-600 mt-1">
              <span className="text-green-600 font-medium">
                {formatPrice(Math.round(product.sale_price || product.regular_price / 12))}
              </span>
              <span className="text-gray-500">/month for 12 months</span>
            </div>
          )}
        </div>

        {/* Additional Info */}
        <div className="text-xs text-gray-500 space-y-1">
          {product.short_description && (
            <p className="line-clamp-2">{product.short_description}</p>
          )}
          {product.stock_quantity > 0 && product.stock_quantity < 10 && (
            <p className="text-orange-600 font-medium">
              Only {product.stock_quantity} left in stock!
            </p>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          className={`mt-4 w-full py-2 rounded-lg font-medium transition-all duration-300 ${
            isHovered
              ? 'bg-orange-500 text-white'
              : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
          }`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;