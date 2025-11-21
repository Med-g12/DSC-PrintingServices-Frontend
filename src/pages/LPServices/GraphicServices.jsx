import React, { useState } from 'react';
import cart from '../../assets/servicesImgIcon/graphicservices/cart.svg';
import bg from '../../assets/servicesImgIcon/graphicservices/gsBG.png';
import ModalGraphicServices from '../../components/ModalGraphicServices.jsx';
import StoreLocation from '../../components/StoreLocation.jsx';

// Business Logo images
import bl1 from '../../assets/servicesImgIcon/graphicservices/bl1.png';
import bl2 from '../../assets/servicesImgIcon/graphicservices/bl2.png';
import bl3 from '../../assets/servicesImgIcon/graphicservices/bl3.png';
import bl4 from '../../assets/servicesImgIcon/graphicservices/bl4.png';

// MotoVlog images
import mv1 from '../../assets/servicesImgIcon/graphicservices/mv1.png';
import mv2 from '../../assets/servicesImgIcon/graphicservices/mv2.png';
import mv3 from '../../assets/servicesImgIcon/graphicservices/mv3.png';
import mv4 from '../../assets/servicesImgIcon/graphicservices/mv4.png';

const businessLogo = [
    { id: 1, image: bl1, category: "Starter", price: "₱ 800.00", modal: 'gsModal', packageInclusions: ['35pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 2, image: bl2, category: "Basic", price: "₱ 1,000.00", modal: 'gsModal', packageInclusions: ['35pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 3, image: bl3, category: "Standard", price: "₱ 2,000.00", modal: 'gsModal', packageInclusions: ['60pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 4, image: bl4, category: "Premium", price: "₱ 2,500.00", modal: 'gsModal', packageInclusions: ['70pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
];

const motoVlog = [
    { id: 1, image: mv1, category: "Starter", type: 'Text Icon Logo', price: "₱ 1,000.00", modal: 'gsModal', packageInclusions: ['35pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 2, image: mv2, category: "Basic", type: 'Head Shot', price: "₱ 1,500.00", modal: 'gsModal', packageInclusions: ['45pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 3, image: mv3, category: "Standard", type: 'Half or Whole Body', price: "₱ 1,800.00", modal: 'gsModal', packageInclusions: ['60pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
    { id: 4, image: mv4, category: "Premium", type: 'Whole Body', price: "₱ 2,500.00", modal: 'gsModal', packageInclusions: ['70pcs 2x2 Stickers', 'FB & Youtube Cover Design', 'Profile Design', '.JPG & .PNG'], timeline: ['7-10 Days Process'], payment: ['50% Down payment before we proceed for editing', '50% Full payment upon approval and before i send the design'], },
];

const GraphicServices = () => {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <>
            <div className="relative left-1/2 right-1/2 w-screen -ml-[50.5vw] -mr-[50vw]">
                <img src={bg} alt="" className='w-full h-full object-cover' />
                <div className='absolute bottom-0 left-0 text-white w-full flex justify-center'>
                    <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-white font-medium text-[25px] italic mb-5">
                        Signage That Makes Your Brand Seen.
                    </p>
                </div>
            </div>

            {/* Business Logo Section */}
            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Business Logo</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {businessLogo.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-sm'>{item.category}</p>
                                    <div className='flex justify-between items-end'>
                                        <p className='text-[20px]'>{item.price}</p>
                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedItem(item)}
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

            {/* MotoVlog Section */}
            <div className='my-15'>
                <h2 className='font-bold text-4xl'>Moto Vlog</h2>
                <div className='mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full'>
                    {motoVlog.map((item) => (
                        <div className="relative w-full" key={item.id}>
                            <div className='mt-4 h-fit rounded-[16px]'>
                                <img src={item.image} alt="" className='rounded-2xl' />
                                <div className='font-semibold mt-2'>
                                    <p className='text-sm'>{item.category}</p>
                                    <p className='text-[14px]'>{item.type}</p>
                                    <div className='flex justify-between items-end'>
                                        <p className='text-[20px]'>{item.price}</p>
                                        <div
                                            className='rounded-full border-2 p-2 border-[#5A5A5A] cursor-pointer'
                                            onClick={() => setSelectedItem(item)}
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
            <div className='flex gap-3 my-15 justify-center items-center w-full'>
                <p className='font-semibold'>Got other design in your mind?</p>
                <div>
                    <button className='bg-black text-white text-[13px] font-semibold px-4 py-2 rounded-sm cursor-pointer hover:bg-gray-800'>Message to Customize</button>
                </div>
            </div>

            <div className=''>
                <h2 className='font-semibold'>Visit our physical store for retail purchases</h2>
                <StoreLocation />
            </div>

            {selectedItem && (
                <ModalGraphicServices
                    onClose={() => setSelectedItem(null)}
                    product={{
                        category: selectedItem.category,
                        price: selectedItem.price,
                        packageInclusions: selectedItem.packageInclusions,
                        timeline: selectedItem.timeline,
                        Payment: selectedItem.payment,
                    }}
                />
            )}


        </>
    )
}

export default GraphicServices;
