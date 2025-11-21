import React, { useState } from 'react';
import addImg from '../assets/servicesImgIcon/stickers/addImg.png';

const ModalGiveawaysMugnShirt = ({ giveaways, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [subtotal, setSubtotal] = useState(parseFloat(giveaways.price));

    const increment = () => setQuantity(prev => prev + 1);
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const calculateSubtotal = () => {
        setSubtotal(parseFloat(giveaways.price) * quantity);
    };
    //sample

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
        
                    <div className='flex flex-col gap-5'>
                        <div>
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
                        <div className='border border-[#CCCCCC] rounded-2xl px-4'>
                            {giveaways.spec && (
                                <h2 className="text-xl font-bold my-5">{giveaways.spec}</h2>
                            )}
                            <hr className="border-t border-gray-300 mb-4 -mx-4" />
                            <table className="w-full text-sm mb-5">

                                <thead>
                                    <tr>
                                        <th className="py-1 text-start">No. of Pieces</th>
                                        <th className="py-1 text-start">Price</th>
                                    </tr>
                                </thead>

                                {giveaways.spec === "Magic Mug" ? (
                                    <tbody>
                                        <tr>
                                            <td className="text-start py-1">1</td>
                                            <td className="text-start py-1">₱ 550.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">10</td>
                                            <td className="text-start py-1">₱ 300.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">50</td>
                                            <td className="text-start py-1">₱ 250.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">100</td>
                                            <td className="text-start py-1">₱ 200.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">500+</td>
                                            <td className="text-start py-1">₱ 150.00</td>
                                        </tr>
                                    </tbody>
                                ) : (
                                    <tbody>
                                        <tr>
                                            <td className="text-start py-1">1</td>
                                            <td className="text-start py-1">₱ 500.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">10</td>
                                            <td className="text-start py-1">₱ 300.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">50</td>
                                            <td className="text-start py-1">₱ 250.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">100</td>
                                            <td className="text-start py-1">₱ 200.00</td>
                                        </tr>
                                        <tr>
                                            <td className="text-start py-1">500+</td>
                                            <td className="text-start py-1">₱ 150.00</td>
                                        </tr>
                                    </tbody>
                                )}
                            </table>
                        </div>
                    </div>

                    <div className='flex flex-col rounded-2xl pl-4 justify-between'>
                        <h2 className="text-xl font-semibold mb-7">{giveaways.type || giveaways.category}</h2>

             
                        <div className="flex flex-col gap-2 justify-between items-center mb-4font-semibold">
                            <div className='flex justify-between font-semibold w-full'>
                                <span>Quantity</span>
                                <div className="flex items-center space-x-2">
                                    <select
                                        className="w-23 text-center border rounded px-2 "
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
                            </div>

                            <div className='flex w-full justify-end'>
                                <button
                                    className='bg-black w-23 justify-end text-white text-[13px] font-semibold px-2 py-1 rounded-sm cursor-pointer'
                                    onClick={calculateSubtotal}
                                >
                                    Get Subtotal
                                </button>
                            </div>
                        </div>

                       
                        <div className="flex justify-between my-4 font-semibold">
                            <span>Subtotal</span>
                            <span>₱ {subtotal.toLocaleString("en-PH", { minimumFractionDigits: 2 })}</span>
                        </div>

                        <div>
                            <div className="flex justify-between mb-1 font-semibold">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-gray-400 text-sm mb-1">
                                <span>Original shipping fee</span>
                                <span>₱ 100.00</span>
                            </div>
                            <div className="flex justify-between text-green-500 text-sm mb-4">
                                <span>Shipping discount</span>
                                <span>- ₱ 100.00</span>
                            </div>
                            <hr className="border-t border-gray-300 mb-4" />

                            <div className="flex justify-between font-semibold text-lg mb-4">
                                <span>Total</span>
                                <span>₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</span>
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
        </div >
    );
};

export default ModalGiveawaysMugnShirt;
