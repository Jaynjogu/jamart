'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FaSearch, FaUser, FaShoppingCart, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const categories = [
    { name: 'Electronics', slug: 'electronics' },
    { name: 'Phones & Tablets', slug: 'phones-tablets' },
    { name: 'Fashion', slug: 'fashion' },
    { name: 'Home & Office', slug: 'home-office' },
    { name: 'Health & Beauty', slug: 'health-beauty' },
    { name: 'Supermarket', slug: 'supermarket' },
    { name: 'Computing', slug: 'computing' },
    { name: 'Sporting Goods', slug: 'sporting-goods' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-orange-600 text-white py-2 px-4 hidden md:block">
        <div className="container mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>Welcome to Jumia Shop</span>
            <span>•</span>
            <span>Free delivery on orders above ₦50,000</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/help" className="hover:underline">Help Center</Link>
            <span>|</span>
            <Link href="/track-order" className="hover:underline">Track Order</Link>
            <span>|</span>
            <div className="flex items-center space-x-2">
              <FaUser className="w-3 h-3" />
              <Link href="/account" className="hover:underline">My Account</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <FaTimes className="w-6 h-6 text-gray-700" />
              ) : (
                <FaBars className="w-6 h-6 text-gray-700" />
              )}
            </button>
            
            <Link href="/" className="flex items-center">
              <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">J</span>
              </div>
              <span className="ml-2 text-2xl font-bold text-gray-900 hidden sm:block">
                Jumia<span className="text-orange-600">Shop</span>
              </span>
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, brands and categories..."
                className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <button className="absolute right-0 top-0 h-full px-6 bg-orange-600 text-white rounded-r-lg hover:bg-orange-700 transition-colors">
                Search
              </button>
            </div>
          </div>

          {/* Mobile Search Button */}
          <button
            className="md:hidden"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FaSearch className="w-5 h-5 text-gray-700" />
          </button>

          {/* Action Icons */}
          <div className="flex items-center space-x-4">
            <Link href="/account" className="hidden sm:flex flex-col items-center">
              <FaUser className="w-5 h-5 text-gray-700" />
              <span className="text-xs mt-1">Account</span>
            </Link>
            
            <Link href="/cart" className="relative flex flex-col items-center">
              <FaShoppingCart className="w-5 h-5 text-gray-700" />
              <span className="text-xs mt-1">Cart</span>
              <span className="absolute -top-2 -right-2 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="mt-4 md:hidden">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:border-orange-500"
              />
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>
        )}

        {/* Categories Navigation - Desktop */}
        <nav className="hidden md:flex items-center justify-between mt-4 overflow-x-auto">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-orange-600 whitespace-nowrap transition-colors"
            >
              {category.name}
            </Link>
          ))}
          <button className="flex items-center text-sm font-medium text-gray-700 hover:text-orange-600">
            More <FaChevronDown className="ml-1 w-3 h-3" />
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-3">
            <div className="space-y-1">
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="block py-2 px-3 text-gray-700 hover:bg-gray-50 rounded"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <Link
                href="/account"
                className="block py-2 px-3 text-gray-700 hover:bg-gray-50 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                My Account
              </Link>
              <Link
                href="/orders"
                className="block py-2 px-3 text-gray-700 hover:bg-gray-50 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                My Orders
              </Link>
              <Link
                href="/help"
                className="block py-2 px-3 text-gray-700 hover:bg-gray-50 rounded"
                onClick={() => setIsMenuOpen(false)}
              >
                Help Center
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;