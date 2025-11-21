import React, { useState } from 'react';
import addImg from '../assets/servicesImgIcon/stickers/addImg.png';

const ModalSignage = ({ signage, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [width, setWidth] = useState(1);
    const [height, setHeight] = useState(1);
    const [subtotal, setSubtotal] = useState(0);

    const increment = () => setQuantity(prev => prev + 1);
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));


    const calculateSubtotal = () => {
        const sqftPrice = parseFloat(signage.sqft.replace(/[^0-9.-]+/g, ''));
        const total = sqftPrice * width * height * quantity;
        setSubtotal(total);
    };


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-6 relative" onClick={e => e.stopPropagation()}>
          
                <div className="flex justify-end mb-7 w-full">
                    <button onClick={onClose} className="text-black text-2xl font-bold hover:text-gray-600">&times;</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                    <div>
                        <label htmlFor="file-upload" className="flex flex-col items-center justify-center border border-dashed border-[2px] h-full border-[#CCCCCC] p-6 rounded-xl w-full cursor-pointer hover:bg-gray-50">
                            <img src={addImg} alt="" className='h-7' />
                            <span className="text-gray-500">Drop your image here</span>
                            <span className="text-sm text-gray-500 mt-1">.jpg .jpeg .png</span>
                            <span className="text-sm text-gray-500 mt-1">(For optimal images use a minimum size of 700 x 700 px).</span>
                        </label>
                        <input id="file-upload" type="file" className="hidden" />
                    </div>

                  
                    <div className="flex flex-col justify-between">
                        
                        <div className="mb-10">
                            <div className='flex flex-col leading-4'>
                                <p className="text-lg font-semibold">{signage.category}</p>

                             
                                {signage.category !== "Neon Lights" && signage.types && (
                                    <div className='flex flex-col text-[13px] text-gray-600 leading-tight'>
                                        {Array.isArray(signage.types)
                                            ? signage.types.map((type, index) => <span key={index}>{type}</span>)
                                            : <span>{signage.types}</span>
                                        }
                                    </div>
                                )}

                                {signage.category === "Neon Lights" && signage.colors && (
                                    <div className='flex flex-col text-[13px] text-gray-600 leading-tight mt-1'>
                                        <span>{signage.colors} {signage.colors === 1 ? "color" : "colors"}</span>
                                    </div>
                                )}

                                <p className="text-[13px] text-gray-500">{signage.sqft} per sqft</p>
                            </div>
                        </div>


                        <div className="mb-14 space-y-4">
                            <div className='flex flex-col gap-2'>
                                <div className="flex justify-between items-center font-semibold">
                                    <span>Width</span>
                                    <div className='flex items-end text-sm gap-2'>
                                        <p className='text-[#848484]'>feet</p>
                                        <input
                                            type="number"
                                            value={width}
                                            onChange={(e) => setWidth(Number(e.target.value))}
                                            className="w-8 border rounded text-end"
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-between items-center font-semibold">
                                    <span>Height</span>
                                    <div className='flex items-end text-sm gap-2'>
                                        <p className='text-[#848484]'>feet</p>
                                        <input
                                            type="number"
                                            value={height}
                                            onChange={(e) => setHeight(Number(e.target.value))}
                                            className="w-8 border rounded text-end"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='flex w-full justify-end'>
                                <button
                                    className='bg-black text-white text-[13px] font-semibold px-2 py-1 rounded-sm cursor-pointer'
                                    onClick={calculateSubtotal}
                                >
                                    Get Subtotal
                                </button>
                            </div>
                        </div>

                   
                        <div className="flex justify-between mb-2 font-semibold text-lg">
                            <span>Subtotal</span>
                            <span>₱ {subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</span>
                        </div>

                 
                        <p className="text-xs text-gray-400 mb-4">
                            Note: Free installment for areas around Davao City. For outside Davao City, Installment fee may vary based on your location.
                        </p>

                 
                        <div className="flex justify-between font-semibold text-lg mb-4">
                            <span>Total</span>
                            <span>₱ {subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button className="bg-yellow-400 hover:bg-yellow-300 border text-black font-bold py-3 rounded-lg">
                                Buy Now
                            </button>
                            <button className="border border-black hover:bg-gray-100 font-bold py-3 rounded-lg">
                                Message to Customize
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModalSignage;
