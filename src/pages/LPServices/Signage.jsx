import React, { useState } from 'react';
import bg from '../../assets/servicesImgIcon/signage/signageBG.png'
import cart from '../../assets/servicesImgIcon/stickers/cart.svg';

import ModalSignage from '../../components/ModalSignage.jsx';

import ac1 from '../../assets/servicesImgIcon/signage/ac1.png'
import ac2 from '../../assets/servicesImgIcon/signage/ac2.png'
import ac3 from '../../assets/servicesImgIcon/signage/ac3.png'
import ac4 from '../../assets/servicesImgIcon/signage/ac4.png'
import p1 from '../../assets/servicesImgIcon/signage/p1.png'
import p2 from '../../assets/servicesImgIcon/signage/p2.png'
import p3 from '../../assets/servicesImgIcon/signage/p3.png'
import p4 from '../../assets/servicesImgIcon/signage/p4.png'
import nl1 from '../../assets/servicesImgIcon/signage/nl1.png'
import nl2 from '../../assets/servicesImgIcon/signage/nl2.png'
import nl3 from '../../assets/servicesImgIcon/signage/nl3.png'
import nl4 from '../../assets/servicesImgIcon/signage/nl4.png'

import StoreLocation from '../../components/StoreLocation.jsx';

const acrylicSignage = [
    { id: 1, image: ac1, category: "Acrylic Signage", title: "Logo Flat Buildup Single Face", price: "₱ 8,000.00", sqft: "₱ 1,500.00", types: ["Logo Flat Buildup", "Single Face"], modalType: "signageModal" },
    { id: 2, image: ac2, category: "Acrylic Signage", title: "Logo Flat Buildup Double Face", price: "₱ 8,000.00", sqft: "₱ 2,500.00", types: ["Logo Flat Buildup", "Double Face"], modalType: "signageModal" },
    { id: 3, image: ac3, category: "Buildup Letters", title: "Buildup Letters Lighted", price: "₱ 8,000.00", sqft: "₱ 2,000", types: ["Lighted"], modalType: "signageModal" },
    { id: 4, image: ac4, category: "Buildup Letters", title: "Buildup Letters Non Lighted", price: "₱ 8,000.00", sqft: "₱ 1,800", types: ["Non Lighted"], modalType: "signageModal" },
];

const panaflexSignage = [
    { id: 1, image: p1, category: "Panaflex Signage", title: "Change Panaflex only", price: "₱4,000.00", sqft: "₱ 400.00", types: ["Single Face", "Non Lighted"], modalType: "signageModal" },
    { id: 2, image: p2, category: "Panaflex Signage", title: "Print Panaflex only", price: "₱800.00", sqft: "₱ 200.00", types: ["Single Face", "Non Lighted"], modalType: "signageModal" },
    { id: 3, image: p3, category: "Panaflex Signage", title: "Single Face Panaflex with lights", price: "₱ 8,000.00", sqft: "₱ 750", types: ["Single Face", "Lighted"], modalType: "signageModal" },
    { id: 4, image: p4, category: "Panaflex Signage", title: "Double Face Panaflex with lights", price: "₱ 8,000.00", sqft: "₱ 1,000", types: ["Double Face", "Lighted"], modalType: "signageModal" },
];

const neonLightsSignage = [
    { id: 1, image: nl1, category: "Neon Lights", title: "Neon Lights", colors: "1", price: "₱ 6,000.00", sqft: "₱ 1,000.00", modalType: "signageModal" },
    { id: 2, image: nl2, category: "Neon Lights", title: "Neon Lights", colors: "2", price: "₱ 6,000.00", sqft: "₱ 1,500.00", modalType: "signageModal" },
    { id: 3, image: nl3, category: "Neon Lights", title: "Neon Lights", colors: "3", price: "₱ 6,000.00", sqft: "₱ 2,000.00", modalType: "signageModal" },
    { id: 4, image: nl4, category: "Neon Lights", title: "Neon Lights", colors: "4", price: "₱ 6,000.00", sqft: "₱ 2,500.00", modalType: "signageModal" },
];


const Signage = () => {
    const [selectedSignage, setSelectedSignage] = useState(null);

    return (
        <>
            <div className="relative left-1/2 right-1/2 w-screen -ml-[50.5vw] -mr-[50vw]">
                <img src={bg} alt="" className='w-full h-full object-cover' />
                <div className='absolute bottom-0 left-0 text-white w-full flex justify-center'>
                    <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white font-medium text-[25px] italic mb-5">Signage That Makes Your Brand Seen.</p>
                </div>
            </div>

            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Acrylic Signage</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {acrylicSignage.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-sm'>{item.title}</p>
                                    <div className='flex justify-between items-end'>
                                        <div className='flex flex-col mt-2'>
                                            <p className='text-[20px]'>{item.price} <span className='text-sm'>minimum purchase order</span></p>
                                            <p className='text-[20px]'>{item.sqft} <span className='text-sm'>per sqft</span> </p>
                                        </div>

                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedSignage(item)}
                                        >
                                            <img src={cart} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Panaflex Signage</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {panaflexSignage.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-sm'>{item.title}</p>
                                    <div className='flex justify-between items-end'>
                                        <div className='flex flex-col mt-2'>
                                            <p className='text-[20px]'>{item.price} <span className='text-sm'>minimum purchase order</span></p>
                                            <p className='text-[20px]'>{item.sqft} <span className='text-sm'>per sqft</span> </p>
                                        </div>

                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedSignage(item)}
                                        >
                                            <img src={cart} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Neon Lights Signage</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {neonLightsSignage.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-sm'>{item.title}</p>
                                    <p className='text-sm'>{item.colors} {item.colors === 1 ? "color" : "colors"}</p>
                                    <div className='flex justify-between items-end'>
                                        <div className='flex flex-col mt-2'>
                                            <p className='text-[20px]'>{item.price} <span className='text-sm'>minimum purchase order</span></p>
                                            <p className='text-[20px]'>{item.sqft} <span className='text-sm'>per sqft</span> </p>
                                        </div>

                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedSignage(item)}
                                        >
                                            <img src={cart} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex gap-3 my-15 justify-center items-center w-full'>
                    <p className='font-semibold'>Want more colors for your neon lights signage?</p>
                    <div>
                        <button className='bg-black text-white text-[13px] font-semibold px-4 py-2 rounded-sm cursor-pointer hover:bg-gray-800'>Message to Customize</button>
                    </div>
                </div>

                <div className=''>
                    <h2 className='font-semibold'>Visit our physical store for retail purchases</h2>
                    <StoreLocation />
                </div>

            </div>

            {selectedSignage && selectedSignage.modalType === "signageModal" && (
                <ModalSignage
                    signage={selectedSignage}
                    onClose={() => setSelectedSignage(null)}
                />
            )}

        </>
    )
}

export default Signage