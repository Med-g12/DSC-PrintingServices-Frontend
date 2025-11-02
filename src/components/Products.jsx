import React from 'react'
import wrapImg from '../assets/wrapImg.png'
import decalImg from '../assets/decalImg.png'
import signageImg from '../assets/signageImg.png'
import stickerImg from '../assets/stickerImg.png'

const Products = () => {
    const wrap = [
        { src: wrapImg, objct: "Pick up", price: "Price starts at Php 50,000.00" },
        { src: wrapImg, objct: "Pick up", price: "Price starts at Php 50,000.00" },
        { src: wrapImg, objct: "Pick up", price: "Price starts at Php 50,000.00" },
        { src: wrapImg, objct: "Pick up", price: "Price starts at Php 50,000.00" },
    ];

    const decal = [
        { src: decalImg, objct: "SUV", price: "Price starts at Php 50,000.00" },
        { src: decalImg, objct: "SUV", price: "Price starts at Php 50,000.00" },
        { src: decalImg, objct: "SUV", price: "Price starts at Php 50,000.00" },
        { src: decalImg, objct: "SUV", price: "Price starts at Php 50,000.00" },
    ];

    const signage = [
        { src: signageImg, objct: "Neon Lights", price: "Price starts at Php 4,000.00" },
        { src: signageImg, objct: "Neon Lights", price: "Price starts at Php 4,000.00" },
        { src: signageImg, objct: "Neon Lights", price: "Price starts at Php 4,000.00" },
        { src: signageImg, objct: "Neon Lights", price: "Price starts at Php 4,000.00" },
    ];

    const sticker = [
        { src: stickerImg, objct: "Glossy", price: "Price starts at Php 200.00" },
        { src: stickerImg, objct: "Glossy", price: "Price starts at Php 200.00" },
        { src: stickerImg, objct: "Glossy", price: "Price starts at Php 200.00" },
        { src: stickerImg, objct: "Glossy", price: "Price starts at Php 200.00" },
    ];

    const categories = [
        { title: "Wrap", items: wrap },
        { title: "Decal", items: decal },
        { title: "Signage", items: signage },
        { title: "Sticker", items: sticker },
    ];

    return (
        <>
            {categories.map((category, catIdx) => (
                <div key={catIdx} className="bg-white mx-[95px] mb-[20px] rounded-xl">
                    <div className="flex justify-between border-b border-[#E1E1E1] p-4 font-bold">
                        <h2 className="text-lg">{category.title}</h2>
                        <a href="#" className="cursor-pointer">
                        <p className="text-[#1877F2]">View all</p>
                        </a>
                    </div>

                    <div className="flex overflow-x-auto p-4 pb-[20px] custom-scroll gap-4 rounded-b-xl">
                        {category.items.map((item, idx) => (
                        <div key={idx} className="rounded-xl min-w-[360px] flex-shrink-0">
                            <img src={item.src} alt={item.objct} className="rounded-xl h-[320px] w-auto mb-3"/>
                            <p className="font-medium">{item.objct}</p>
                            <p className="text-[15px]">{item.price}</p>
                            <button className="bg-[#FDE31E] border text-black font-semibold px-8 py-2 rounded-lg hover:bg-yellow-400 transition w-[360px] mt-4">Inquire now</button>
                        </div>
                        ))}
                    </div>
                </div>
            ))}
        </>
    );
};

export default Products;
