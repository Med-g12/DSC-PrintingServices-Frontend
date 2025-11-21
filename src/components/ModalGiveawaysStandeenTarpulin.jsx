import React, { useState } from 'react';
import addImg from '../assets/servicesImgIcon/stickers/addImg.png';

const ModalGiveawaysStandeenTarpulin = ({ giveaways, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [width, setWidth] = useState(1);
    const [height, setHeight] = useState(1);
    const [subtotal, setSubtotal] = useState(parseFloat(giveaways.price));

    const calculateSubtotal = () => {
        const pricePerFoot = parseFloat(giveaways.price);
        setSubtotal(pricePerFoot * width * height * quantity);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-6 relative overflow-y-auto max-h-[90vh]"
                onClick={e => e.stopPropagation()}
            >
 
                <div className="flex justify-end mb-7 w-full">
                    <button
                        onClick={onClose}
                        className="text-black text-2xl font-bold hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2">
     
                    <div className="flex flex-col h-full gap-5">
                        <div className="flex-1">
                            <label
                                htmlFor="file-upload"
                                className="flex flex-col items-center justify-center border-[#CCCCCC] border border-dashed border-[2px] h-full w-full p-6 rounded-xl cursor-pointer hover:bg-gray-50"
                            >
                                <img src={addImg} alt="" className="h-7" />
                                <span className="text-gray-500">Drop your image here</span>
                                <span className="text-sm text-gray-500 mt-1">.jpg .jpeg .png</span>
                                <span className="text-sm text-gray-500 mt-1">(For optimal images use a minimum size of 700 x 700 px).</span>
                            </label>
                            <input id="file-upload" type="file" className="hidden" />
                        </div>
                    </div>


        
                    <div className='flex flex-col rounded-2xl px-4 justify-between'>
                        <div>
                            <h2 className="text-xl font-semibold">{giveaways.category}</h2>
                            <p className="text-[15px] text-[#848484]">{giveaways.type}</p>
                            <p className="text-[15px] text-[#848484] mb-7">₱ {giveaways.price} per feet</p>
                        </div>

                        <div className='flex flex-col gap-2 mb-4'>
                            <div className="flex justify-between items-center font-semibold">
                                <span>Width</span>
                                <div className='flex items-end text-sm gap-2'>
                                    <p className='text-[#848484]'>feet</p>
                                    <div className="flex items-center justify-center">
                                        <input
                                            type="number"
                                            value={width}
                                            onChange={(e) => setWidth(Number(e.target.value))}
                                            className="w-19 h-6 text-center border rounded"
                                        />
                                    </div>

                                </div>
                            </div>
                            <div className="flex justify-between items-center font-semibold">
                                <span>Height</span>
                                <div className='flex items-end text-sm gap-2'>
                                    <p className='text-[#848484]'>feet</p>
                                    <div className="flex items-center justify-center">
                                        <input
                                            type="number"
                                            value={height}
                                            onChange={(e) => setHeight(Number(e.target.value))}
                                            className="w-19 h-6 text-center border rounded"
                                        />
                                    </div>

                                </div>
                            </div>

                          
                            <div className='w-12 flex justify-between font-semibold w-full'>
                                <span>Quantity</span>
                                <select
                                    className="text-center border rounded px-2"
                                    value={quantity}
                                    onChange={e => setQuantity(Number(e.target.value))}
                                >
                                    <option value={1}>1</option>
                                    <option value={10}>10</option>
                                    <option value={50}>50</option>
                                    <option value={100}>100</option>
                                    <option value={500}>500+</option>
                                </select>
                            </div>

                            <div className='flex w-full justify-end mt-2'>
                                <button
                                    className='bg-black text-white text-[13px] font-semibold px-3 py-1 rounded-sm cursor-pointer'
                                    onClick={calculateSubtotal}
                                >
                                    Get Subtotal
                                </button>
                            </div>
                        </div>


                      
                        <div>
                            <hr className="border-t border-gray-300 mb-4" />
                            <div className="flex justify-between font-semibold text-lg mb-4">
                                <span>Total</span>
                                <span>₱ {subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</span>
                            </div>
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

export default ModalGiveawaysStandeenTarpulin;
