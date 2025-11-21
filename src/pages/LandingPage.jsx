import React, { useState } from "react";
import SearchBar from "../components/SearchBar";
import GallerySection from "../components/GallerySection";
import TopProducts from "../components/TopProducts";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";
import { useDebounce } from "react-use";
import "../App.css"; 


function LandingPage() {
    const [searchText, setSearchText] = useState('');
    const [debouncedSearchText, setDebouncedSearchText] = useState('');

    useDebounce(() => {
        setDebouncedSearchText(searchText);
    }, 500, [searchText]);

    return (

        <div className="relative z-0 min-h-screen w-full text-black bg-[#F1F3F7] ">
            <header className="text-center mt-[160px]">
                <h1 style={{ fontFamily: 'Holtwood One SC, serif' }} className="tracking-wider text-3xl sm:text-4xl md:text-5xl font-bold text-black">
                    Welcome to <span className="text-[#FDE31E]">DSC</span>
                </h1>
                <p style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 300 }} className="text-gray-700 pt-2 text-base sm:text-lg md:text-[20px] leading-relaxed">
                    Your trusted shop for high-quality printed stickers!<br />
                    Customize stylish designs for cars, laptops, bottles, and more.<br />
                    Perfect for any creative idea.
                </p>
            </header>
            <SearchBar searchText={searchText} setSearchText={setSearchText} />
            <h1 className="text-center text-xl font-medium mt-4">{debouncedSearchText}</h1>
            <GallerySection />
            <TopProducts />
            <Products />
            <Testimonials />
        </div>
    );
}

export default LandingPage;
