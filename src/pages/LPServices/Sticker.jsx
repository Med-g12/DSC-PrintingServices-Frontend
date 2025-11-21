import React, { useState } from 'react';
import bg from '../../assets/servicesImgIcon/stickers/servicesBG.png';
import setA from '../../assets/servicesImgIcon/stickers/setA.png';
import setB from '../../assets/servicesImgIcon/stickers/setB.png';
import setC from '../../assets/servicesImgIcon/stickers/setC.png';
import cart from '../../assets/servicesImgIcon/stickers/cart.svg';

import glossy from '../../assets/servicesImgIcon/stickers/glossy.png';
import hologram from '../../assets/servicesImgIcon/stickers/hologram.png';
import matte from '../../assets/servicesImgIcon/stickers/matte.png';
import transparent from '../../assets/servicesImgIcon/stickers/transparent.png';
import glitter from '../../assets/servicesImgIcon/stickers/glitter.png';
import scratch from '../../assets/servicesImgIcon/stickers/scratch.png';
import cutout from '../../assets/servicesImgIcon/stickers/cutout.png';
import visor from '../../assets/servicesImgIcon/stickers/visor.png';

import ModalAssortedHologram from '../../components/ModalAssortedHologram.jsx';
import ModalMoreStickers from '../../components/ModalMoreStickers.jsx';

import StoreLocation from '../../components/StoreLocation.jsx';
// sample
const assortedHolograms = [
    { id: 1, image: setA, title: "Set A - Street", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
    { id: 2, image: setB, title: "Set B - Anime", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
    { id: 3, image: setC, title: "Set C - Anime x Street", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
];

// sample
const moreStickers = [
    { id: 1, image: glossy, title: "Glossy", price: "₱200.00", modalType: "more" },
    { id: 2, image: hologram, title: "Hologram", price: "₱250.00", modalType: "more" },
    { id: 3, image: matte, title: "Matte", price: "₱250.00", modalType: "more" },
    { id: 4, image: transparent, title: "Transparent", price: "₱200.00", modalType: "more" },
    { id: 5, image: glitter, title: "Glitter", price: "₱250.00", modalType: "more" },
    { id: 6, image: scratch, title: "Scratch", price: "₱150.00", modalType: "more" },
    { id: 7, image: cutout, title: "Cut out", price: "₱150.00", modalType: "more" },
    { id: 8, image: visor, title: "Visor", price: "₱50.00", modalType: "more" },
];




const Sticker = () => {
    const [selectedSticker, setSelectedSticker] = useState(null);

    return (
        <>
            <div className="relative left-1/2 right-1/2 w-screen -ml-[50.5vw] -mr-[50vw]">
                <img src={bg} alt="" className='w-full h-full   -cover' />
            </div>

            <div className='flex flex-col mt-75 text-white absolute top-0'>
                <h1 className='font-bold text-[85px]'>Stick Your Story</h1>
                <p className='mt-[10px] text-[20px]'>
                    Express yourself, business, or organization with custom-made<br />
                    stickers that bring your ideas to life.
                </p>
                <p className='font-bold text-[28px] italic mt-[74px]'>
                    <span className='text-[#FFE100]'>+1 sheet free</span> for every 5 sheets of purchase!
                </p>
            </div>

            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Assorted Hologram Stickers</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 w-full'>
                    {assortedHolograms.map(item => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-lg'>{item.title}</p>
                                    <p className='mt-[1px] mb-[6px]'>{item.qty}</p>
                                    <div className='flex justify-between items-center'>
                                        <p className='text-2xl'>{item.price}</p>
                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedSticker(item)}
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
                <h2 className='font-bold text-4xl'>More Stickers</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {moreStickers.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-lg'>{item.title}</p>
                                    <div className='flex justify-between items-end'>
                                        <p className='text-2xl'>{item.price}</p>
                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedSticker(item)}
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

            <div className=''>
                <h2 className='font-semibold'>Visit our physical store for retail purchases</h2>
                <StoreLocation />
            </div>

            {selectedSticker && (
                <>
                    {selectedSticker.modalType === "assorted" && (
                        <ModalAssortedHologram
                            sticker={selectedSticker}
                            onClose={() => setSelectedSticker(null)}
                        />
                    )}
                    {selectedSticker.modalType === "more" && (
                        <ModalMoreStickers
                            sticker={selectedSticker}
                            onClose={() => setSelectedSticker(null)}
                        />
                    )}
                </>
            )}

        </>
    );
};

export default Sticker;
