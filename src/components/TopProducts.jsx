import React from 'react'
import wrapImg from '../assets/wrapImg.png'
import decalImg from '../assets/decalImg.png'
import signageImg from '../assets/signageImg.png'
import stickerImg from '../assets/stickerImg.png'


const TopProducts = () => {
    const topP = [
        { src: wrapImg, name: "Wrap", price: "Price starts at Php 50,000.00" },
        { src: signageImg, name: "Signage", price: "Price starts at Php 4,000.00" },
        { src: decalImg, name: "Decal", price: "Price starts at Php 50,000.00" },
        { src: stickerImg, name: "Sticker", price: "Price starts at Php 200.00" },
    ];

    return (
        <div className="bg-white mx-[95px] mb-[20px] rounded-xl">
            <div className="flex justify-between border-b border-[#E1E1E1] p-4 font-bold">
                <h2 className='text-lg'>Top Products</h2>
                <a href="#" className="cursor-pointer">
                    <p className='text-[#1877F2]'>View all</p>
                </a>
            </div>

            {/* Scrollable container */}
            <div className="flex overflow-x-auto p-4 pb-[20px] custom-scroll gap-4 rounded-b-xl">
                {topP.map((item, idx) => (
                    <div
                        key={idx}
                        className="rounded-xl min-w-[360px] flex-shrink-0"
                    >
                        <img
                            src={item.src}
                            alt={item.name}
                            className="rounded-xl h-[320px] w-auto mb-3"
                        />
                        <p className="font-medium">{item.name}</p>
                        <p className="text-[15px]">{item.price}</p>
                        <button className="bg-[#FDE31E] border text-black font-semibold px-8 py-2 rounded-lg hover:bg-yellow-400 transition w-[360px] mt-4">
                            Inquire now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopProducts;
