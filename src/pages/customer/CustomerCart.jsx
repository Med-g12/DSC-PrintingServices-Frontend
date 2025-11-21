import React, { useState } from 'react';
import { wrap, decal, signage, sticker } from '../../components/ProductsData.jsx';
import QuantitySelector from '../../components/QuantitySelector.jsx';

const CustomerCart = () => {
    const initialCart = [
        { ...wrap[0], id: 'wrap-0', quantity: 1, styles: "Gamer Life" },
        { ...decal[1], id: 'decal-1', quantity: 2, styles: "Pinoy Pride" },
        { ...signage[0], id: 'signage-0', quantity: 1, styles: "Dirty White" },
        { ...sticker[2], id: 'sticker-2', quantity: 3, styles: "Retro Vibes" },
        { ...wrap[0], id: 'wrap-0', quantity: 1, styles: "Gamer Life" },
        { ...decal[1], id: 'decal-1', quantity: 2, styles: "Pinoy Pride" },
        { ...signage[0], id: 'signage-0', quantity: 1, styles: "Dirty White" },
        { ...sticker[2], id: 'sticker-2', quantity: 3, styles: "Retro Vibes" },
        { ...wrap[0], id: 'wrap-0', quantity: 1, styles: "Gamer Life" },
        { ...decal[1], id: 'decal-1', quantity: 2, styles: "Pinoy Pride" },
        { ...signage[0], id: 'signage-0', quantity: 1, styles: "Dirty White" },
        { ...sticker[2], id: 'sticker-2', quantity: 3, styles: "Retro Vibes" },
    ];

    const [cartItems, setCartItems] = useState(initialCart);

    const handleQuantityChange = (id, newQuantity) => {
        setCartItems(prev =>
        prev.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        )
        );
    };

    const handleRemove = (id) => {
        setCartItems(prev => prev.filter(item => item.id !== id));
    };

    const totalCost = cartItems.reduce((acc, item) => {
        const price = parseFloat(item.price.replace(/,/g, ''));
        return acc + price * item.quantity;
    }, 0);

    return (
        <div className="rounded-3xl  m-5 h-[calc(104.8vh-80px)] flex">
            <div className="flex gap-2  rounded-2xl w-full">
                
                <div className="flex-1 border bg-white border-gray-300 p-4 rounded-2xl rounded-r-none flex flex-col">
                    <h1 className="text-2xl font-semibold mt-1 mb-5">Shopping Cart</h1>
                    <div className="w-full rounded-full rounded h-[2.5px] bg-gray-300 mt-5"></div>
                    <p className="text-gray-500">{cartItems.length} Items</p>
                    
                    
                    <div className="flex-1 flex flex-col pt-4 overflow-y-auto">
                        <table className="min-w-full text-left">
                        <thead className="border-b">
                            <tr>
                            <th className="px-4 py-2">Product</th>
                            <th className="px-4 py-2">Quantity</th>
                            <th className="px-4 py-2 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cartItems.map(item => (
                            <tr key={item.id} className="border-b border-gray-300 hover:bg-gray-50">
                                <td className="px-4 py-3 flex items-center gap-3">
                                <img src={item.src} alt={item.objct} className="w-auto h-18" />
                                <div>
                                    <p className="font-semibold">{item.objct}</p>
                                    <p className="text-[12px] text-gray-500">{item.styles}</p>
                                    <button
                                    onClick={() => handleRemove(item.id)}
                                    className="text-red-400 text-sm mt-1 bg-red-100 p-1 py-[2px] rounded border border-red-300 cursor-pointer"
                                    >
                                    Remove
                                    </button>
                                </div>
                                </td>

                                <td className="px-4 py-3">
                                <QuantitySelector
                                    initial={item.quantity}
                                    min={1}
                                    max={99}
                                    onChange={(newQty) => handleQuantityChange(item.id, newQty)}
                                />
                                </td>

                                <td className="px-4 py-3 text-right font-semibold">
                                ₱{(parseFloat(item.price.replace(/,/g, '')) * item.quantity).toLocaleString()}
                                </td>
                            </tr>
                            ))}
                        </tbody>
                        </table>
                    </div>
                    </div>

                    <div className="w-96 border-gray-300 bg-white border p-5 rounded-2xl rounded-l-none flex flex-col justify-center gap-40">
                    <div>
                        <h2 className="text-xl font-semibold">Order Summary</h2>
                        <div className="w-full h-px bg-gray-300 my-4"></div>

                        <div className="flex flex-col gap-6">
                            
                        <div className="flex justify-between">
                            <p>Items</p>
                            <p>{cartItems.length}</p>
                        </div>
                        <div className="flex justify-between">
                            <p>Shipping</p>
                            <select className="border rounded px-2 py-1">
                            <option>Standard Delivery - ₱50.00</option>
                            <option>Express Delivery - ₱100.00</option>
                            </select>
                        </div>
                        <div>
                            <p className="mb-1">Promo Code</p>
                            <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Enter your code"
                                className="border rounded px-2 py-1 flex-1"
                            />
                            <button className="bg-red-400 text-white px-3 py-1 text-sm rounded hover:bg-red-500">
                                Apply
                            </button>
                            </div>
                        </div>
                        </div>

                        <div className="w-full h-px bg-gray-300 my-4"></div>

                        <div className="flex justify-between font-semibold text-lg">
                        <p>Total Cost</p>
                        <p>₱{totalCost.toLocaleString()}</p>
                        </div>
                    </div>

                    <button className="mt-4 bg-[#FDE31E] text-black py-2 rounded-lg font-semibold hover:bg-yellow-400">
                        Checkout
                    </button>
                </div>
            </div>
        </div>

    );
};

export default CustomerCart;
