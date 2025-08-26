import React from "react";

const MenuItems = () => {
  return (
    <div className="flex flex-col p-4 space-y-6 text-gray-900 bg-white min-w-[200px]">
      {/* Main Menu */}
      <ul className="flex flex-col space-y-2 text-lg font-semibold">
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Home
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Shorts
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Subscriptions
        </li>
      </ul>
      <hr className="border-gray-300 dark:border-gray-700 w-[120px]" />

      {/* Library Section */}
      <ul className="flex flex-col space-y-2 text-base font-medium">
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Library
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          History
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Watch later
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Liked Videos
        </li>
      </ul>
      <hr className="border-gray-300 dark:border-gray-700 w-[120px]" />

      {/* Subscriptions Header */}
      <h1 className="text-lg font-bold mt-1 mb-2">Subscriptions</h1>
      <ul className="flex flex-col space-y-2 text-base font-medium">
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Music
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Sports
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Gaming
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Movies
        </li>
      </ul>
      <hr className="border-gray-300 dark:border-gray-700 w-[120px]" />

      {/* Explore Header */}
      <h1 className="text-lg font-bold mt-1 mb-2">Explore</h1>
      <ul className="flex flex-col space-y-2 text-base font-medium">
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Trending
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Music
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Movies
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Live
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Gaming
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          News
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Sports
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Learning
        </li>
        <li className="hover:text-red-600 cursor-pointer transition-colors duration-300">
          Fashion & Beauty
        </li>
      </ul>
    </div>
  );
};

export default MenuItems;
