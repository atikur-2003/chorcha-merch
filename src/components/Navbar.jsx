import React from "react";
import logo from "../assets/Logo.png";
import userStory from '../assets/user-story.png'
import button from '../assets/Button.png'
import { FaBagShopping } from "react-icons/fa6";
import { CiSearch } from "react-icons/ci";

const Navbar = () => {
  return (
    <div className="bg-black  lg:px-16 py-3 flex items-center justify-between text-white">
      <div className="flex items-center justify-between flex-1">
        <div className="flex items-center">
        <img src={logo} alt="logo" />
        <span className="text-2xl font-bold text-white mt-1">Merch</span>
      </div>
      <div className="hidden md:flex relative">
        <input type="text" placeholder="Search Products" className="bg-white text-black px-5 py-2 rounded-full"/>
        <img src={button} alt="" className="absolute right-1 top-1" />
      </div>
      </div>
      <div className="flex items-center justify-center flex-1">
        <div className="flex items-center gap-8 rounded-full mr-10 px-4 py-2 bg-gray-800">
        <div className="flex items-center gap-2">
          <FaBagShopping size={25}/>
          <div>
            <p className="text-xs">CART</p>
            <p className="text-xs">2 items</p>
          </div>
        </div>
        <div className="hidden md:block">
            <p>৳ 549</p>
        </div>
      </div>
      <div className="hidden md:flex items-center justify-end gap-3 bg-white px-4 py-2 rounded-full ">
        <img src={userStory} alt="" />
        <p className="text-black">Login</p>
      </div>
      </div>
    </div>
  );
};

export default Navbar;
