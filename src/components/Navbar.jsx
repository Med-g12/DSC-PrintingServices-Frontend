import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import navLogo from '../assets/dsclogo.png';
import sCart from '../assets/cart.svg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <nav className="fixed top-0 left-0 w-full z-50 h-[95px] border-b border-[#5A5A5A] bg-white/90 backdrop-blur-md">
        <div className="mx-auto h-full px-6 sm:px-10 md:px-[95px] flex items-center justify-between">
            <div className="flex items-center space-x-6 sm:space-x-10 md:space-x-[58px]">
            <a href="/" className="cursor-pointer">
                <img src={navLogo} alt="Logo" className="h-[50px] sm:h-[58px] md:h-[63px] w-auto" />
            </a>
            <div className="hidden md:flex font-inter space-x-[55px] font-bold">
                <a href="/">Home</a>
                <a href="#">Services <span className="text-yellow-400">+</span></a>
                <a href="#">About Us</a>
                <a href="#">Blogs</a>
            </div>
            </div>
            <div className="hidden md:flex items-center space-x-[39px]">
            <a href="/cart" className="cursor-pointer">
                <img src={sCart} alt="ShoppingCart" className="h-[34px] w-auto" />
            </a>
            <button
                onClick={() => navigate("/login")}
                className="font-bold bg-black text-white px-5 py-3 rounded-[8.93px] cursor-pointer"
            >
                Login
            </button>
            </div>
            <button
            className="md:hidden flex flex-col justify-center items-center space-y-1"
            onClick={() => setIsOpen(!isOpen)}
            >
            <span className="w-6 h-[2px] bg-black"></span>
            <span className="w-6 h-[2px] bg-black"></span>
            <span className="w-6 h-[2px] bg-black"></span>
            </button>
        </div>

        {isOpen && (
            <div className="md:hidden px-6 py-4 bg-white border-t border-[#5A5A5A] space-y-6">
            <div className="flex flex-col items-start space-y-4 font-bold">
                <a href="#">Home</a>
                <a href="#">Services</a>
                <a href="#">About Us</a>
                <a href="#">Blogs</a>
            </div>

            <div className="flex items-center justify-between w-full pt-4">
                <img src={sCart} alt="ShoppingCart" className="h-[28px] w-auto" />
                <button
                onClick={() => navigate("/login")} // ✅ Add this for mobile too
                className="font-bold bg-black text-white px-4 py-2 rounded-[8.93px]"
                >
                Login
                </button>
            </div>
            </div>
        )}
        </nav>
    );
};

export default Navbar;
