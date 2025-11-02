import React from 'react';
import searchB from '../assets/search.svg';
import filter from '../assets/filter.svg';

const SearchBar = ({ SearchText, setSearchText }) => {
    return (
        <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-2 m-[20px] sm:m-[33px]">
            <div className="flex items-center border border-[#5A5A5A] rounded-[8px] h-[40px] w-full sm:w-[550px] px-[20px]">
                <input
                    type="text"
                    placeholder="Search products and services"
                    value={SearchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    className="flex-grow bg-transparent outline-none text-gray-700 placeholder-gray-500"
                />
                <img src={searchB} alt="Search Icon" className="h-[20px] w-[20px] ml-2 cursor-pointer" />
            </div>
            <img src={filter} alt="Filter Icon" className="h-[20px] w-[20px] self-center sm:self-auto cursor-pointer" />
        </div>

    );
};

export default SearchBar;