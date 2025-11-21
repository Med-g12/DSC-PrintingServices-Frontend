import React, { useState, useEffect } from 'react';
import addImg from '../assets/servicesImgIcon/stickers/addImg.png';
import selected from '../assets/servicesImgIcon/giveaways/selected.svg';
import notSelected from '../assets/servicesImgIcon/giveaways/notSelected.svg';

const ModalGiveawayMore = ({ giveaways, onClose }) => {
    const [quantity, setQuantity] = useState(1);
    const [subtotal, setSubtotal] = useState(parseFloat(giveaways.price || 0));
    const [selectedOption, setSelectedOption] = useState(null);

    useEffect(() => {
        setSubtotal(parseFloat(giveaways.price || 0) * quantity);
    }, [quantity, giveaways.price]);

    const defaultOptions = {
        Keychain: [
            { pcs: 10, price: 60 },
            { pcs: 25, price: 50 },
            { pcs: 50, price: 45 },
            { pcs: 100, price: 40 },
            { pcs: 200, price: 35 },
            { pcs: 500, price: 25 },
        ],
        IDLace: [
            { pcs: 10, price: 100 },
            { pcs: 25, price: 90 },
            { pcs: 50, price: 80 },
            { pcs: 100, price: 70 },
            { pcs: 200, price: 60 },
            { pcs: 500, price: 45 },
            { pcs: 1000, price: 40 },
        ],
        Tshirt: [
            { pcs: 1, price: 700 },
            { pcs: 10, price: 400 },
            { pcs: 50, price: 350 },
            { pcs: 100, price: 300 },
            { pcs: 500, price: 250 },
        ],
        CallingCards: [
            { pcs: 100, price: 500, type: "Front Print" },
            { pcs: 100, price: 700, type: "Front & Back Print" }, ,
        ],
        Caps: [
            { pcs: 1, price: 450 },
            { pcs: 10, price: 250 },
            { pcs: 25, price: 220 },
            { pcs: 50, price: 210 },
            { pcs: 100, price: 200 },
            { pcs: 500, price: 120 },
        ],
        Mugs: [
            { pcs: 1, price: 550 },
            { pcs: 10, price: 300 },
            { pcs: 50, price: 250 },
            { pcs: 100, price: 200 },
            { pcs: 500, price: 150 },
        ],
    };

    const options = defaultOptions[giveaways.title] || [];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-6 relative overflow-y-auto max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
            >

                <div className="flex justify-end mb-6">
                    <button
                        onClick={onClose}
                        className="text-black text-2xl font-bold hover:text-gray-600"
                    >
                        &times;
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

                    <div className="flex flex-col gap-5 ">
                        
                        <div>
                            <label
                                htmlFor="file-upload"
                                className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-xl p-6 cursor-pointer hover:bg-gray-50"
                            >
                                <img src={addImg} alt="Add" className="h-7 mb-2" />
                                <span className="text-gray-500">Drop your image here</span>
                                <span className="text-sm text-gray-500 mt-1">.jpg .jpeg .png</span>
                                <span className="text-sm text-gray-500 mt-1">
                                    (For optimal images use a minimum size of 700 x 700 px)
                                </span>
                            </label>
                            <input id="file-upload" type="file" className="hidden" />
                        </div>

                        <div className="border border-gray-300 rounded-2xl px-4 py-3">
                            <h2 className="text-xl font-bold mb-3">{giveaways.category}</h2>
                            <table className="w-full text-sm">
                                <thead>
                                    <tr>
                                        <th className="py-1 text-start">No. of Pieces</th>
                                        <th className="py-1 text-end">Price</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {options.map((item, idx) => (
                                        <tr key={idx}>
                                            <td className="py-1">
                                                {item.pcs}
                                            </td>
                                            <td className="py-1">
                                                <div className="flex items-end justify-end gap-3">
                                                    ₱ {item.price}
                                                    {giveaways.title === 'CallingCards' && item.type ? (
                                                        <span className="text-gray-500 font-semibold text-[12px]">{item.type}</span>
                                                    ) : null}
                                                    <div
                                                        className="flex items-center space-x-2 cursor-pointer"
                                                        onClick={() => setSelectedOption(`${giveaways.title}-${item.pcs}-${item.type || ''}`)}
                                                    >
                                                        <img
                                                            src={
                                                                selectedOption === `${giveaways.title}-${item.pcs}-${item.type || ''}`
                                                                    ? selected
                                                                    : notSelected
                                                            }
                                                            alt={
                                                                selectedOption === `${giveaways.title}-${item.pcs}-${item.type || ''}`
                                                                    ? 'Selected'
                                                                    : 'Not Selected'
                                                            }
                                                            className="w-4 h-4"
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-2xl pl-4">
                        <div>
                            <h2 className="text-xl font-semibold">{giveaways.category}</h2>
                            <p className="text-gray-500 text-sm">{giveaways.type}</p>
                            <p className="text-gray-500 text-sm mb-4">Minimum of 100 pcs purchase order</p>
                        </div>

                        <div className="flex flex-col gap-2 mb-4">
                            <div className="flex justify-between font-semibold w-full">
                                <span>Quantity</span>
                                <select
                                    className="border px-2 rounded text-center"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                >
                                    <option value={1}>1</option>
                                    <option value={10}>10</option>
                                    <option value={50}>50</option>
                                    <option value={100}>100</option>
                                    <option value={500}>500+</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-between font-semibold mb-4">
                            <span>Subtotal</span>
                            <span>
                                ₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                            </span>
                        </div>

                        <div className="mb-4">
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
                            <div className="flex justify-between font-semibold text-lg">
                                <span>Total</span>
                                <span>
                                    ₱ {subtotal.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3">
                            <button className="bg-yellow-400 hover:bg-yellow-300 font-bold py-3 rounded-lg">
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

export default ModalGiveawayMore;
