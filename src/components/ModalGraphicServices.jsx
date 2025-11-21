import React, { useState } from "react";
import addImg from '../assets/servicesImgIcon/stickers/addImg.png';
import check from '../assets/servicesImgIcon/graphicservices/check.svg';

const ModalGraphicServices = ({ product, onClose }) => {
    const [quantity, setQuantity] = useState(1);

    const increment = () => setQuantity(prev => prev + 1);
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const subtotal = product.price
        ? parseFloat(product.price.replace(/[^0-9.-]+/g, "")) * quantity
        : 0;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-6 relative overflow-y-auto max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="flex justify-end mb-7 w-full">
                    <button
                        onClick={onClose}
                        className="text-black text-2xl font-bold hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <div className="mb-5">
                    <label
                        htmlFor="file-upload"
                        className="flex flex-col items-center justify-center border border-dashed border-[2px] h-full border-[#CCCCCC] p-6 rounded-xl w-full cursor-pointer hover:bg-gray-50"
                    >
                        <img src={addImg} alt="" className='h-7' />
                        <span className="text-gray-500">Drop your image here</span>
                        <span className="text-sm text-gray-500 mt-1">.jpg .jpeg .png</span>
                        <span className="text-sm text-gray-500 mt-1">(For optimal images use a minimum size of 700 x 700 px).</span>
                    </label>
                    <input id="file-upload" type="file" className="hidden" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="flex border h-full rounded-xl p-2">
                        <div className="flex flex-col gap-4">
                           
                            <div>
                                <h6 className="font-semibold mb-1">Package Inclusion</h6>
                                <div className="text-sm text-gray-600 space-y-1">
                                    {product.packageInclusions?.map((item, index) => (
                                        <p key={index}>
                                            <img src={check} alt="" className="inline mr-1" />
                                            {item}
                                        </p>
                                    ))}
                                </div>
                            </div>

                       
                            <div>
                                <h6 className="font-semibold mb-1">Timeline</h6>
                                <div className="text-sm text-gray-600 space-y-1">
                                    {product.timeline?.map((item, index) => (
                                        <p key={index}>
                                            <img src={check} alt="" className="inline mr-1" />
                                            {item}
                                        </p>
                                    ))}
                                </div>
                            </div>

                            {/* Payment */}
                            <div>
                                <h6 className="font-semibold mb-1">Payment</h6>
                                <div className="text-sm text-gray-600 space-y-1">
                                    {product.Payment?.map((item, index) => (
                                        <p key={index} className="flex items-srt">
                                            <img src={check} alt="" className="inline mr-1" />
                                            <div>
                                                {item}
                                            </div>
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between">
                        
                    
                        <div className="flex justify-between font-semibold text-lg mb-4">
                            <span>Total</span>
                            <span>
                                ₱ {subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}
                            </span>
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

export default ModalGraphicServices;
