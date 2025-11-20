import React from 'react'
import { categories } from './ProductsData.jsx';
const Products = () => {
    
    return (
        <>
            {categories.map((category, catIdx) => (
                <div key={catIdx} className="bg-white mb-[20px] rounded-xl">
                   <div className="flex flex-col sm:flex-row sm:justify-between border-b border-[#E1E1E1] py-2 sm:py-4 px-4 sm:px-6 font-bold items-start sm:items-center">
                        <h2 className="text-base sm:text-lg">{category.title}</h2>
                        <a href="#" className="cursor-pointer mt-2 sm:mt-0">
                            <p className="text-[#1877F2] text-sm sm:text-base">View all</p>
                        </a>
                    </div>


                    <div className="flex overflow-x-auto p-4 pb-[20px] custom-scroll gap-4 rounded-b-xl">
                        {category.items.map((item, idx) => (
                        <div key={idx} className="rounded-xl min-w-[360px] flex-shrink-0">
                            <img src={item.src} alt={item.objct} className="rounded-xl h-[320px] w-auto mb-3"/>
                            <p className="font-medium">{item.objct}</p>
                            <p className="text-[15px]">Price starts at Php {item.price}</p>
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
