import React from 'react';
import CustDBProductsLayout from '../../../layouts/CustDBProductsLayout.jsx';

import bg from '../../../assets/servicesImgIcon/decalsnwrap/decalnwrapBG.png';
import pickupPrc from '../../../assets/servicesImgIcon/decalsnwrap/pickupPrc.png';
import hatchbackPrc from '../../../assets/servicesImgIcon/decalsnwrap/hatchbackPrc.png';
import sedanPrc from '../../../assets/servicesImgIcon/decalsnwrap/sedanPrc.png';
import suvPrc from '../../../assets/servicesImgIcon/decalsnwrap/suvPrc.png';
import dechromingPrc from '../../../assets/servicesImgIcon/decalsnwrap/dechromingPrc.png';

import pickup from '../../../assets/servicesImgIcon/decalsnwrap/pickup.png';
import hatchback from '../../../assets/servicesImgIcon/decalsnwrap/hatchback.png';
import sedan from '../../../assets/servicesImgIcon/decalsnwrap/sedan.png';
import suv from '../../../assets/servicesImgIcon/decalsnwrap/suv.png';
import dechroming from '../../../assets/servicesImgIcon/decalsnwrap/dechroming.png';

import StoreLocation from '../../../components/StoreLocation.jsx';

const motorcycle = [
    {
        model: "Yamaha Mio Gear",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://imgcdn.zigwheels.ph/medium/gallery/color/86/2887/yamaha-mio-gear-color-732047.jpg" // example image page  
    },
    {
        model: "Yamaha Mio Fazzio",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://images.topgear.com.ph/topgear/images/2022/06/13/yamaha-mio-fazzio-ph-launch-05-1655091398.jpg" // Fazzio images :contentReference[oaicite:1]{index=1}  
    },
    {
        model: "Yamaha Sniper 155",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://d1hv7ee95zft1i.cloudfront.net/custom/motorcycle-model-photo/original/yamaha-sniper-155-6656d394e4388.jpg" // Sniper 155 gallery :contentReference[oaicite:2]{index=2}  
    },
    {
        model: "Honda ADV160",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://d1hv7ee95zft1i.cloudfront.net/custom/motorcycle-model-photo/original/honda-adv-160-69117c2622557.png" // official Honda PH ADV160 page :contentReference[oaicite:3]{index=3}  
    },
    {
        model: "Suzuki Raider FI",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://motortrade.com.ph/wp-content/uploads/2018/09/3-20.jpg" // example page  
    },
    {
        model: "Honda XRM",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://motortrade.com.ph/wp-content/uploads/2018/09/XRM125-MOTARD.jpg" // (you can find exact XRM image on Honda’s site)  
    },
    {
        model: "Honda CRF",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/honda-crf250rx-69129e260da64.png" // example CRF model  
    },
    {
        model: "Suzuki Skydrive Sport",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://motortrade.com.ph/wp-content/uploads/2018/09/2-42.jpg" // example page  
    },
    {
        model: "Yamaha NMAX",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://www.yamaha-motor.com.au/-/media/products/motorcycle/road/scooter/2026/gpd155at/overview-panel/2026_nmax155_mdnm9_aus_stu_003_450x375.ashx" // official site  
    },
    {
        model: "Honda Click",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://motortrade.com.ph/wp-content/uploads/2023/07/CLICK-125i-3.jpg" // you can pick the correct page  
    },
    {
        model: "Yamaha XMAX",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/mobile/gallery/yamaha-xmax-690adf3758291.png"
    },
    {
        model: "Kawasaki Dominar 400",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://motortrade.com.ph/wp-content/uploads/2018/09/1-26-1.webp" // Dominar 400 images :contentReference[oaicite:4]{index=4}  
    },
    {
        model: "Yamaha Mio i125",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4S-UMk6FLne14vY_CSQVo2KXigcxRgvLQWg&s"
    },
    {
        model: "Kawasaki KLX",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU04vvml81OETQjtLKtEQewIFq58EI7soL1A&s"
    },
    {
        model: "KTM",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://d29c80i09kxy2a.cloudfront.net/custom/motorcycle-model-photo/standard/ktm-450-sx-f-63213e7644a26.jpeg" // you can pick a specific KTM model  
    },
    {
        model: "Yamaha Mio Sporty",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTT9cOScjRoDVKaY0UCrfy3ESrSX5TU6fcG7Q&s"
    },
    {
        model: "Honda Click 125",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://motortrade.com.ph/wp-content/uploads/2025/10/Click125i-ACB125CBFTII-OB.jpg"
    },
    {
        model: "Suzuki Burgman Street",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://motortrade.com.ph/wp-content/uploads/2023/11/3-1.jpg" // Burgman Street gallery :contentReference[oaicite:5]{index=5}  
    },
    {
        model: "Yamaha YZF‑R3",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://motortrade.com.ph/wp-content/uploads/2021/09/2-6.jpg"
    },
    {
        model: "Kawasaki Ninja 400",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-E0GHm5qKt2jD10ci7saA4FJ7Y08a0oRB7g&s"
    },
    {
        model: "Honda TMX",
        decals: { glossy: 2000, hologram: 2500 },
        wrap: 6000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQijuZ4T8HwAeNH3UmC2_T_HM016RMsNOXWpg&s"
    },
    {
        model: "Yamaha Aerox",
        decals: { glossy: 3000, hologram: 4000 },
        wrap: 12000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDuqHvccyOwGe00eL0AehW17vC9NrUsf4n9g&s"
    },
    {
        model: "Suzuki Burgman 400",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhSS2WICuc_y9TzgTaExQOQ9Ix7r3VHA9myw&s"
    },
    {
        model: "Yamaha MT‑03",
        decals: { glossy: 2500, hologram: 3000 },
        wrap: 8000,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuYedLl2VZKQ_6s5PyvodP3g1VmPm7idcrPg&s"
    }
];

const cars = [
    { id: 1, price: pickupPrc, carImage: pickup },
    { id: 2, price: hatchbackPrc, carImage: hatchback },
    { id: 3, price: sedanPrc, carImage: sedan },
    { id: 4, price: suvPrc, carImage: suv },
    { id: 5, price: dechromingPrc, carImage: dechroming },
];

const DecalnWrap = () => {
    return (
        <CustDBProductsLayout categoryName="Decal">

            {/* TOP BANNER (Same style as Sticker page) */}
            <div className="relative w-full overflow-hidden bg-[#F8FAFB] rounded-2xl">
                <img src={bg} className="w-full h-90 object-scale-down" />

                {/* Text Overlay */}
                <div className="absolute top-16 left-165">
                    <h1 className="font-bold text-[20px] leading-tight">
                        Customize <br />
                        <span className='mr-3'></span>Your Ride with <br />
                        <span className='mr-6'></span>Decals & Wraps
                    </h1>
                </div>
            </div>

            {/* CAR WRAPPING */}
            <div className='flex flex-col gap-7 my-10 '>
                <h2 className='font-bold text-3xl'>Car Wrapping</h2>
                {cars.map(item => (
                    <div key={item.id} className="flex items-center h-219 gap-9 mb-10">
                        <div className=''>
                            <img src={item.price} alt="price" className='rounded-xl' />
                        </div>

                        <div className="flex items-center flex-col relative h-full justify-center">
                            <img src={item.carImage} alt="carImage" className="w-full object-contain" />

                            <button className="bg-[#FFE100] absolute bottom-0 left-0 w-full hover:bg-yellow-400 text-black font-bold py-3 rounded-lg">
                                Inquire Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>


            {/* MOTORBIKE WRAP & DECALS */}
            <div className="my-10">
                <h2 className="font-bold text-3xl mb-6">Motorbike Wrap & Decals</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {motorcycle.map((bike, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 flex flex-col"
                        >
                            <div className="flex h-60 justify-center items-center">
                                <img
                                    src={bike.image}
                                    className="object-contain h-full w-full p-4"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="font-semibold text-sm">{bike.model}</h3>

                                <div className="flex justify-between font-semibold text-xl mt-2">
                                    <p>Wrap</p>
                                    <p>₱{bike.wrap.toLocaleString()}</p>
                                </div>

                                <p className="text-[#5A5A5A] font-semibold mt-2">Decals</p>

                                <div className="flex justify-between font-semibold text-xl">
                                    <p>Glossy</p>
                                    <p>₱{bike.decals.glossy.toLocaleString()}</p>
                                </div>

                                <div className="flex justify-between font-semibold text-xl">
                                    <p>Hologram</p>
                                    <p>₱{bike.decals.hologram.toLocaleString()}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


        </CustDBProductsLayout>
    );
};

export default DecalnWrap;
