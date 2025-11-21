import React, { useState } from 'react';
import CustDBProductsLayout from '../../../layouts/CustDBProductsLayout.jsx';

import bg from '../../../assets/servicesImgIcon/stickers/servicesBG.png';
import setA from '../../../assets/servicesImgIcon/stickers/setA.png';
import setB from '../../../assets/servicesImgIcon/stickers/setB.png';
import setC from '../../../assets/servicesImgIcon/stickers/setC.png';
import cart from '../../../assets/servicesImgIcon/stickers/cart.svg';

import glossy from '../../../assets/servicesImgIcon/stickers/glossy.png';
import hologram from '../../../assets/servicesImgIcon/stickers/hologram.png';
import matte from '../../../assets/servicesImgIcon/stickers/matte.png';
import transparent from '../../../assets/servicesImgIcon/stickers/transparent.png';
import glitter from '../../../assets/servicesImgIcon/stickers/glitter.png';
import scratch from '../../../assets/servicesImgIcon/stickers/scratch.png';
import cutout from '../../../assets/servicesImgIcon/stickers/cutout.png';
import visor from '../../../assets/servicesImgIcon/stickers/visor.png';

import ModalAssortedHologram from '../../../components/ModalAssortedHologram.jsx';
import ModalMoreStickers from '../../../components/ModalMoreStickers.jsx';

const assortedHolograms = [
    { id: 1, image: setA, title: "Set A - Street", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
    { id: 2, image: setB, title: "Set B - Anime", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
    { id: 3, image: setC, title: "Set C - Anime x Street", qty: "100 pcs", price: "₱ 3,000.00", modalType: "assorted" },
];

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
        <CustDBProductsLayout>
            {/* TOP BANNER */}
            <div className="relative w-full overflow-hidden rounded-2xl">
                {/* Background Image */}
                <img src={bg} className="w-full h-90 object-cover" />

                {/* Text Overlay */}
                <div className="absolute top-0 left-0 p-10 text-white mt-10">
                    <h1 className="font-bold text-[45px] leading-none">Stick Your Story</h1>

                    <p className="mt-4 text-[15px]">
                        Express yourself, business, or organization with custom-made<br />
                        stickers that bring your ideas to life.
                    </p>

                    <p className="font-bold text-[20px] italic mt-10">
                        <span className="text-[#FFE100]">+1 sheet free</span> for every 5 sheets of purchase!
                    </p>
                </div>
            </div>


            {/* ASSORTED HOLOGRAM */}
            <div className='my-10'>
                <h2 className='font-bold text-3xl'>Assorted Hologram Stickers</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {assortedHolograms.map(item => (
                        <div className="w-full" key={item.id}>
                            <img src={item.image} className='rounded-2xl' />
                            <div className='font-semibold mt-2'>
                                <p className='text-lg'>{item.title}</p>
                                <p className='text-gray-600'>{item.qty}</p>
                                <div className='flex justify-between items-center mt-1'>
                                    <p className='text-2xl'>{item.price}</p>
                                    <div
                                        className='rounded-full border p-2 cursor-pointer'
                                        onClick={() => setSelectedSticker(item)}
                                    >
                                        <img src={cart} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* MORE STICKERS */}
            <div className='my-10'>
                <h2 className='font-bold text-3xl'>More Stickers</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {moreStickers.map(item => (
                        <div key={item.id}>
                            <img src={item.image} className='rounded-2xl' />
                            <div className='font-semibold mt-2'>
                                <p className='text-lg'>{item.title}</p>
                                <div className='flex justify-between items-center'>
                                    <p className='text-2xl'>{item.price}</p>
                                    <div
                                        className='rounded-full border p-2 cursor-pointer'
                                        onClick={() => setSelectedSticker(item)}
                                    >
                                        <img src={cart} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modals */}
            {selectedSticker?.modalType === "assorted" && (
                <ModalAssortedHologram
                    sticker={selectedSticker}
                    onClose={() => setSelectedSticker(null)}
                />
            )}

            {selectedSticker?.modalType === "more" && (
                <ModalMoreStickers
                    sticker={selectedSticker}
                    onClose={() => setSelectedSticker(null)}
                />
            )}
        </CustDBProductsLayout>
    );
};

export default Sticker;
