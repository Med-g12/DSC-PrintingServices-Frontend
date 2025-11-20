import React, { useState, useEffect } from 'react';
import remove from '../../assets/delete.svg';
import publish from '../../assets/publish.svg';
import upublish from '../../assets/upublish.svg';

// Sample
// TODO: Replace this with an API fetch to get promos from your backend
const initialPromos = [
    { id: 1, title: "Sticker Sale", product: "Sticker", category: "Car", message: "Get 20% off stickers!", validUntil: "2025-12-01", discount: "20%", dateCreated: "2025-11-01", published: false },
    { id: 2, title: "Decal Madness", product: "Decal", category: "Spaceship", message: "Buy 2 get 1 free decals!", validUntil: "2025-11-20", discount: "33%", dateCreated: "2025-11-02", published: false },
    { id: 3, title: "Wrap It Up", product: "Wrap", category: "Car", message: "50% off wraps this month!", validUntil: "2025-11-30", discount: "50%", dateCreated: "2025-11-03", published: false },
    { id: 4, title: "Signage Boost", product: "Signage", category: "Submarine", message: "Custom signage 10% off!", validUntil: "2025-12-10", discount: "10%", dateCreated: "2025-11-05", published: false },
];

const SuperAdminOffers = () => {
    // Replace this state with API data once backend is integrated
    const [promos, setPromos] = useState(initialPromos);

    const [filter, setFilter] = useState("");
    const [newPromo, setNewPromo] = useState({
        product: "",
        category: "",
        unitCount: "",
        validUntil: "",
        title: "",
        message: "",
        discount: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewPromo((prev) => ({ ...prev, [name]: value }));
    };

    const handleAddPromo = () => {
        if (!newPromo.title || !newPromo.product || !newPromo.category || !newPromo.validUntil || !newPromo.discount) {
            alert("Please fill out all required fields!");
            return;
        }

        const newPromoData = {
            id: promos.length + 1,
            title: newPromo.title,
            product: newPromo.product,
            category: newPromo.category,
            message: newPromo.message,
            validUntil: newPromo.validUntil,
            discount: newPromo.discount + "%",
            dateCreated: new Date().toISOString().split("T")[0],
            published: false,
        };

        // Asample
        setPromos([...promos, newPromoData]);
        setNewPromo({
            product: "",
            category: "",
            unitCount: "",
            validUntil: "",
            title: "",
            message: "",
            discount: "",
        });
    };

    const handleTogglePublish = (id) => {
        setPromos((prev) =>
            prev.map((promo) =>
                promo.id === id ? { ...promo, published: !promo.published } : promo
            )
        );

        // TODO: Replace with API PATCH request to update published status
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this promo?")) {
            setPromos((prev) => prev.filter((promo) => promo.id !== id));

            // TODO: Replace with API DELETE request
        }
    };

    const filteredPromos = filter ? promos.filter(promo => promo.product === filter) : promos;

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5 flex flex-col">
            <h1 className="text-2xl font-semibold mt-1 mb-5">Create a promo</h1>

            <div className='flex gap-3 flex-wrap'>
                <div>
                    <p className='text-sm font-semibold mb-1'>Product*</p>
                    <select
                        name="product"
                        value={newPromo.product}
                        onChange={handleChange}
                        className="border border-gray-300 rounded pl-1 text-sm w-70 h-10 text-gray-700"
                    >
                        <option value="">Select product</option>
                        <option>Sticker</option>
                        <option>Decal</option>
                        <option>Wrap</option>
                        <option>Signage</option>
                        <option>Graphic Services</option>
                    </select>
                </div>

                <div>
                    <p className='text-sm font-semibold mb-1'>Category*</p>
                    <select
                        name="category"
                        value={newPromo.category}
                        onChange={handleChange}
                        className="border border-gray-300 rounded pl-1 text-sm w-70 h-10 text-gray-700"
                    >
                        <option value="">Select category</option>
                        <option>Car</option>
                        <option>Spaceship</option>
                        <option>UFO</option>
                        <option>Submarine</option>
                        <option>E-Bike</option>
                    </select>
                </div>

                <div>
                    <p className='text-sm font-semibold mb-1'>Unit count*</p>
                    <input
                        type="number"
                        name="unitCount"
                        value={newPromo.unitCount}
                        onChange={handleChange}
                        placeholder="e.g. 50"
                        className='border border-gray-300 rounded pl-1 text-sm w-40 h-10 text-gray-700'
                    />
                </div>

                <div>
                    <p className='text-sm font-semibold mb-1'>Valid until*</p>
                    <input
                        type="date"
                        name="validUntil"
                        value={newPromo.validUntil}
                        onChange={handleChange}
                        className='border border-gray-300 rounded pl-1 text-sm w-70 h-10 text-gray-700'
                    />
                </div>

                <div>
                    <p className='text-sm font-semibold mb-1'>Discount %*</p>
                    <input
                        type="number"
                        name="discount"
                        value={newPromo.discount}
                        onChange={handleChange}
                        placeholder="e.g. 20"
                        className='border border-gray-300 rounded pl-1 text-sm w-40 h-10 text-gray-700'
                    />
                </div>
            </div>

            <div>
                <p className='text-sm font-semibold mb-1 mt-3'>Promo title*</p>
                <input
                    type="text"
                    name="title"
                    value={newPromo.title}
                    onChange={handleChange}
                    placeholder="Enter promo title"
                    className='border border-gray-300 rounded pl-1 text-sm w-80 h-10 text-gray-700'
                />
            </div>

            <div>
                <p className='text-sm font-semibold mb-1 mt-3'>Message*</p>
                <textarea
                    name="message"
                    value={newPromo.message}
                    onChange={handleChange}
                    className='p-1 border border-gray-300 rounded text-sm w-150 h-20 text-gray-700 resize-none'
                ></textarea>
            </div>

            <button
                onClick={handleAddPromo}
                className="text-[14px] w-20 text-blue-600 font-semibold mt-5 bg-[#F4F4F4] border border-[#DCDCDC] p-1 px-2 rounded-[6px] cursor-pointer"
            >
                Add
            </button>

            <div className="border border-[#DCDCDC] rounded-[12px] flex-1 min-w-0 mt-3 flex flex-col overflow-hidden">
                <div className="flex border-b border-[#DCDCDC] items-center justify-between mb-2 p-3 flex-shrink-0">
                    <h4 className="font-semibold text-[17px]">Promo List</h4>
                    <select
                        className="text-[14px] font-semibold bg-[#F4F4F4] border border-[#DCDCDC] p-1 px-2 rounded-[6px] cursor-pointer"
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="">All promos</option>
                        <option value="Sticker">Sticker</option>
                        <option value="Decal">Decal</option>
                        <option value="Wrap">Wrap</option>
                        <option value="Signage">Signage</option>
                        <option value="Graphic Services">Graphic Services</option>
                    </select>
                </div>

                <div className="overflow-y-auto flex-1 rounded-[12px]">
                    <table className="min-w-full border-collapse text-sm">
                        <thead className="sticky bg-white top-0">
                            <tr>
                                <th className="px-3 py-2 text-left font-semibold">Promo Title</th>
                                <th className="px-3 py-2 text-left font-semibold">Product Category</th>
                                <th className="px-3 py-2 text-left font-semibold">Date Created</th>
                                <th className="px-3 py-2 text-left font-semibold">Valid Until</th>
                                <th className="px-3 py-2 text-left font-semibold">Discount Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPromos.map(promo => (
                                <tr key={promo.id} className="hover:bg-gray-50">
                                    <td className="px-3 py-2">{promo.title}</td>
                                    <td className="px-3 py-2">{promo.product} {promo.category}</td>
                                    <td className="px-3 py-2">{promo.dateCreated}</td>
                                    <td className="px-3 py-2">{promo.validUntil}</td>
                                    <td className="px-3 py-2">{promo.discount}</td>
                                    <td className="px-3 py-2 flex justify-start gap-10">
                                        {/*  Replace handlers with backend calls once API is ready */}
                                        <button onClick={() => handleDelete(promo.id)}>
                                            <img src={remove} alt="Delete" />
                                        </button>
                                        <button onClick={() => handleTogglePublish(promo.id)}>
                                            <img
                                                src={promo.published ? publish : upublish}
                                                alt={promo.published ? "Published" : "Unpublished"}
                                                className="h-5 w-5 object-contain"
                                            />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {filteredPromos.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center text-gray-500 py-4">No promos found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminOffers;
