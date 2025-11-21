import React, { useState } from 'react';

const ModalAssortedHologram = ({ sticker, onClose }) => {
    const [quantity, setQuantity] = useState(1);

    const increment = () => setQuantity(prev => prev + 1);
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const subtotal = parseFloat(sticker.price.replace(/[^0-9.-]+/g, '')) * quantity;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center  bg-black/50" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl max-w-120 w-full p-5 relative">


                <div className='flex justify-end items-start'>
                    <button onClick={onClose} className="text-black text-xl font-bold hover:text-gray-600 cursor-pointer" >
                        &times;
                    </button>
                </div>

             
                <div className="flex justify-between font-semibold text-lg mt-4 mb-8">
                    <span>Assorted Hologram Stickers</span>
                    <span>{sticker.title}</span>
                </div>

                <div className="flex justify-between items-center mb-4 font-semibold">
                    <span>Quantity</span>
                    <div className="flex items-center space-x-2">
                        <div className="flex w-5 h-5 border-1 rounded-full text-lg justify-center text-bold items-center">
                            <button onClick={decrement}>−</button>
                        </div>
                        <span>{quantity}</span>
                        <div className="flex w-5 h-5 border-1 rounded-full text-lg justify-center text-bold items-center">
                            <button onClick={increment}>+</button>
                        </div>
                    </div>
                </div>

                <div className="flex justify-between mb-4 font-semibold">
                    <span>Subtotal</span>
                    <span>₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="flex justify-between mb-1 font-semibold">
                    <span>Shipping</span>
                    <span className="font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-gray-400 text-sm mb-1">
                    <span>Original shipping fee</span>
                    <span>₱ 100.00</span>
                </div>
                <div className="flex justify-between text-green-500 text-sm mb-4">
                    <span>Shipping discount</span>
                    <span>- ₱ 100.00</span>
                </div>

                <hr className="my-8" />

                <div className="flex justify-between font-semibold text-lg mb-4">
                    <span>Total</span>
                    <span>₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="flex flex-col gap-3">
                    <button className="border bg-[#FFE100] hover:bg-yellow-400 text-black font-bold py-3 rounded-lg cursor-pointer">
                        Buy Now
                    </button>
                    <button className="border border-black hover:bg-gray-100 font-bold py-3 rounded-lg cursor-pointer">
                        Message to Customize
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ModalAssortedHologram;
