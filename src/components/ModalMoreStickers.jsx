import React, { useState } from 'react';
import selected from '../assets/servicesImgIcon/stickers/selected.svg'
import notSelected from '../assets/servicesImgIcon/stickers/notSelected.svg'
import addImg from '../assets/servicesImgIcon/stickers/addImg.png'

const ModalMoreStickers = ({ sticker, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [checkedSizes, setCheckedSizes] = useState([]); 

    const increment = () => setQuantity(prev => prev + 1);
    const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

    const subtotal = parseFloat(sticker.price.replace(/[^0-9.-]+/g, '')) * quantity;

    const sizes = [
        { size: '1.5 × 1.5', pieces: 78 },
        { size: '2 × 2', pieces: 40 },
        { size: '2 × 3', pieces: 30 },
        { size: '2.5 x 2.5 ', pieces: 32 },
        { size: '3 × 3', pieces: 21 },
        { size: '3.5 x 3.5 ', pieces: 15 },
        { size: '4 x 4 ', pieces: 10 },
        { size: '4 x 1 ', pieces: 45 },
        { size: '4 x 2 ', pieces: 20 },
        { size: '5 x 5 ', pieces: 8 },
        { size: '6 × 6', pieces: 4 },
        { size: '7 × 7', pieces: 3 },
        { size: '8 × 8', pieces: 2 },
        { size: '9 × 9', pieces: 2 },
    ];

    const toggleSize = (size) => {
        setCheckedSizes(prev =>
            prev.includes(size)
                ? prev.filter(s => s !== size)
                : [...prev, size]
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full p-6 relative" onClick={e => e.stopPropagation()}>
                <div className=" flex justify-end mb-7 w-full">
                    <button onClick={onClose} className="text-black text-2xl font-bold hover:text-gray-600">&times;</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className='border border-[#CCCCCC] rounded-2xl px-4'>
                        <h2 className="text-xl font-bold my-7">{sticker.title}</h2>
                        <hr className="border-t border-gray-300 mb-4 -mx-4" />
                        <table className="w-full text-sm mb-5">
                            <thead >
                                <tr>
                                    <th className="py-1 text-start">Size (inches)</th>
                                    <th className="py-1 text-start">No. of Pieces</th>
                                    <th className="py-1 text-start">Price</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sizes.map(({ size, pieces }, idx) => (
                                    <tr key={idx}>
                                        <td className=" py-1">
                                            <div className="flex items-center justify-start space-x-2 cursor-pointer" onClick={() => toggleSize(size)}>
                                                <img
                                                    src={checkedSizes.includes(size) ? selected : notSelected}
                                                    alt={checkedSizes.includes(size) ? "Selected" : "Not Selected"}
                                                    className="w-4 h-4"
                                                />
                                                <span>{size}</span>
                                            </div>
                                        </td>
                                        <td className="text-sart  py-1">{pieces}</td>
                                        <td className="text-sart  py-1">₱ 250</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

             
                    <div className='flex flex-col justify-between'>
                  
                        <div className="mb-4">
                            <label htmlFor="file-upload" className="flex flex-col items-center justify-center border border-dashed border-[2px] border-[#CCCCCC] p-6 rounded-xl w-full cursor-pointer hover:bg-gray-50">
                                <img src={addImg} alt="" className='h-7' />
                                <span className="text-gray-500">Drop your image here</span>
                                <span className="text-sm text-gray-500 mt-1">.jpg .jpeg .png</span>
                            </label>
                            <input
                                id="file-upload"
                                type="file"
                                className="hidden"
                            />
                            <p className='text-[12px] text-center text-[#5A5A5A]'>(For optimal images use a minimum size of 700 x 700 px).</p>
                        </div>



                    
                        <div>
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

                            <hr className="my-6" />

                           
                            <div className="flex justify-between font-semibold text-lg mb-4">
                                <span>Total</span>
                                <span>₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</span>
                            </div>

                   
                            <div className="flex flex-col gap-3">
                                <button className="bg-[#FFE100] hover:bg-yellow-400 border text-black font-bold py-3 rounded-lg">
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
        </div>
    );
};

export default ModalMoreStickers;
