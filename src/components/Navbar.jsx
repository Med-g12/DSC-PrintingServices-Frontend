import React, { useState } from 'react';

import { useNavigate, useLocation } from 'react-router-dom';
import navLogo from "../assets/dscLogo.png";

import sCart from '../assets/cart.svg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    const location = useLocation();

    const navLinks = [
        { label: 'Home', path: '/' },
        { label: 'Services', hasPlus: true,},
        { label: 'About Us', path: '/about-us' },
    ];

    const services = [
        { label: 'Sticker', path: '/services/sticker' },
        { label: 'Decal Wrap', path: '/services/decal-wrap' },
        { label: 'Signage', path: '/services/signage' },
        { label: 'Graphic Services', path: '/services/graphic-services' },
        { label: 'Giveaways', path: '/services/giveaways' },
    ];

    const currentService = services.find(service => location.pathname.includes(service.path));
    const servicesLabel = currentService ? currentService.label : 'Services';

    return (
        <nav className="fixed top-0 left-0 w-full z-50 h-[95px] border-b border-[#5A5A5A] bg-white/40 backdrop-blur-md">
            <div className="mx-auto h-full px-6 sm:px-10 md:px-[65px] flex items-center justify-between">
                <div className="flex items-center space-x-6 sm:space-x-10 md:space-x-[58px]">
                    <a href="/" className="cursor-pointer">
                        <img
                            src={navLogo}
                            alt="Logo"
                            className="h-[50px] sm:h-[58px] md:h-[63px] w-auto"
                        />
                    </a>

                    <div className="hidden md:flex font-inter space-x-[55px] font-bold">
                        {navLinks.map(({ label, path, hasPlus }) => {
                            const isServices = label === 'Services';
                            const isActive = isServices
                                ? location.pathname.startsWith('/services')
                                : location.pathname === path;
                            return (
                                <div key={label} className="relative group">
                                    <button
                                        onClick={() => navigate(path)}
                                        className={`relative transition-colors ${isActive ? 'text-black' : 'text-black hover:text-yellow-400 cursor-pointer'
                                            }`}
                                    >
                                        <span className="relative">
                                            {isServices ? servicesLabel : label}
                                            <span
                                                className={`absolute left-0 -bottom-1 h-[2px] bg-black transition-all duration-300 ease-in-out ${isActive ? 'w-full' : 'w-0 group-hover:w-full'
                                                    }`}
                                            />
                                        </span>
                                        {hasPlus && <span className="text-yellow-400 ml-1">{'+'}</span>}
                                    </button>


                                    {isServices && (
                                        <div className="absolute top-full left-0 hidden group-hover:block min-w-[180px] bg-white/90 rounded-4xl py-3 rounded-tl-none shadow-lg z-50">
                                            {services.map((item) => (
                                                <button
                                                    key={item.label}
                                                    onClick={() => navigate(item.path)}
                                                    className="w-full rounded-4xl text-left px-5 py-1 text-black cursor-pointer hover:bg-white/50"
                                                >
                                                    {item.label}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="hidden md:flex items-center space-x-[39px]">
                    <a href="/cart" className="cursor-pointer">
                        <img src={sCart} alt="ShoppingCart" className="h-[34px] w-auto" />
                    </a>
                    <button
                        onClick={() => navigate('/login')}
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
                        {navLinks.map(({ label, path, hasPlus }) => {
                            const isServices = label === 'Services';
                            const isActive = isServices
                                ? location.pathname.startsWith('/services')
                                : location.pathname === path;
                            return (
                                <button
                                    key={label}
                                    onClick={() => {
                                        navigate(path);
                                        setIsOpen(false);
                                    }}
                                    className={`transition-colors ${isActive
                                        ? 'text-[#4285F4]'
                                        : 'text-black hover:text-gray-600'
                                        }`}
                                >
                                    {isServices ? servicesLabel : label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="flex items-center justify-between w-full pt-4">
                        <img src={sCart} alt="ShoppingCart" className="h-[28px] w-auto" />
                        <button
                            onClick={() => navigate('/login')}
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
