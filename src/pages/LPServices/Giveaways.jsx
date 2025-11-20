import React, { useState } from 'react';
import cart from '../../assets/servicesImgIcon/graphicservices/cart.svg';

import standee from '../../assets/servicesImgIcon/giveaways/standee.png';
import tarpulin from '../../assets/servicesImgIcon/giveaways/tarpulin.png';
import magicmug from '../../assets/servicesImgIcon/giveaways/magicmug.png';
import shirt from '../../assets/servicesImgIcon/giveaways/shirt.png';
import ModalGiveawaysMugnShirt from '../../components/ModalGiveawaysMugnShirt.jsx';
import ModalGiveawaysStandeenTarpulin from '../../components/ModalGiveawaysStandeenTarpulin.jsx'
import ModalGiveawayMore from '../../components/ModalGiveawaMore.jsx';
import StoreLocation from '../../components/StoreLocation.jsx';

import m1 from '../../assets/servicesImgIcon/giveaways/m1.png'
import m2 from '../../assets/servicesImgIcon/giveaways/m2.png'
import m3 from '../../assets/servicesImgIcon/giveaways/m3.png'
import m4 from '../../assets/servicesImgIcon/giveaways/m4.png'
import m5 from '../../assets/servicesImgIcon/giveaways/m5.png'
import m6 from '../../assets/servicesImgIcon/giveaways/m6.png'
import m7 from '../../assets/servicesImgIcon/giveaways/m7.png'


const giveaways = [
    { id: 1, image: standee, category: "Sintra board", type: 'Standee', price: "200.00", modalType: "standee-tarpulinModal" },
    { id: 2, image: tarpulin, category: "Tarpulin", price: "30.00", modalType: "standee-tarpulinModal" },
    { id: 3, image: magicmug, category: "Magic Mug", pcs: '50', price: "250.00", spec: 'Magic Mug', modalType: "mug-shirtModal" },
    { id: 4, image: shirt, category: "Sublimation Print DriFit T-Shirt - White", pcs: '500', spec: 'DriFit T-Shirt', price: "150.00", modalType: "mug-shirtModal" },
];
const more = [
    { id: 1, image: m1, title: 'Keychain', category: "Key Holder", pcs: '500', price: "20.00", modalType: "moreModal" },
    { id: 2, image: m2, title: 'IDLace', category: "ID Lace", pcs: '1,000', price: "40.00", modalType: "moreModal" },
    { id: 3, image: m3, title: 'Tshirt', category: "DTF Cotton T-Shirt - White/Colored", pcs: '500', price: "250.00", modalType: "moreModal" },
    { id: 4, image: m4, title: 'CallingCards', category: "Calling Cards Front print only", type: 'Front Only', pcs: '100', price: "500.00", modalType: "moreModal" },
    { id: 5, image: m5, title: 'CallingCards', category: "Calling Cards Front & Back print", type: 'Front & Back', pcs: '100', price: "700.00", modalType: "moreModal" },
    { id: 6, image: m6, title: 'Caps', category: "Cap", pcs: '500', price: "120.00", modalType: "moreModal" },
    { id: 7, image: m7, title: 'Mugs', category: "White Mug", pcs: '500', price: "100.00", modalType: "moreModal" },
];

const Giveaways = () => {
    const [selectedGiveaways, setSelectedGiveaways] = useState(null);

    return (
        <div>
            <h1 className='mt-35 text-center text-[51px] font-bold italic'>
                Everything You Need, Fully Customized
            </h1>

            <p className='text-center text-lg mt-3  mb-20 tracking-widest'>
                Wide range of personalized products including apparel, accessories, marketing materials, and display boards.
            </p>

            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Best Seller</h2>

                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {giveaways.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />

                                <div className="flex flex-col justify-between font-semibold mt-2">
                                    <div>
                                        <p className="text-sm">{item.category}</p>

                                        {/* Type + PCS */}
                                        <p className="text-[14px] min-h-5">
                                            {item.type && <span>{item.type}</span>}
                                            {item.type && item.pcs && " • "}
                                            {item.pcs && <span>{item.pcs} pcs</span>}
                                        </p>
                                    </div>

                                    <div className="flex justify-between items-end">
                                        <p className="text-[20px]">
                                            ₱ {item.price} <span className='text-[15px]'>{item.modalType === "standee-tarpulinModal" ? "per feet" : "each"}</span>
                                        </p>


                                        <div
                                            className="rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer"
                                            onClick={() => setSelectedGiveaways(item)}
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
                <h2 className='font-bold text-4xl'>More</h2>

                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {more.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />

                                <div className="flex flex-col justify-between font-semibold mt-2">
                                    <div>
                                        <p className="text-sm">{item.category}</p>
                                        <p className="text-[15px]">{item.pcs} pcs</p>
                                    </div>

                                    <div className="flex justify-between items-end">

                                        <p className="text-[20px]">₱ {item.price} {item.title === "CallingCards" ? "" : "each"}</p>

                                        <div
                                            className="rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer"
                                            onClick={() => setSelectedGiveaways(item)}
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
            {selectedGiveaways && selectedGiveaways.modalType === "standee-tarpulinModal" && (
                <ModalGiveawaysStandeenTarpulin
                    giveaways={selectedGiveaways}
                    onClose={() => setSelectedGiveaways(null)}
                />
            )}

            {selectedGiveaways && selectedGiveaways.modalType === "mug-shirtModal" && (
                <ModalGiveawaysMugnShirt
                    giveaways={selectedGiveaways}
                    onClose={() => setSelectedGiveaways(null)}
                />
            )}

            {selectedGiveaways && selectedGiveaways.modalType === "moreModal" && (
                <ModalGiveawayMore
                    giveaways={selectedGiveaways}
                    allMore={more}
                    onClose={() => setSelectedGiveaways(null)}
                />
            )}


        </div>
    );
};

export default Giveaways;
