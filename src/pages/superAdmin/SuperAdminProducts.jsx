import React, { useState, useMemo, useEffect } from 'react';
import add from '../../assets/add.svg';
import del from '../../assets/delete.svg';

const SuperAdminProducts = () => {
    const [statusFilter, setStatusFilter] = useState('Sticker');

    // Sample
    const [productsData, setProductsData] = useState([
        {
            category: 'Sticker',
            columns: ['Category', 'Price Per Sheet', 'Sheet Size', 'Promo Title', 'Sales'],
            subcategories: ['Hologram', 'Glossy', 'Matte', 'Broken Glass', '3M', 'Glass'].map(type => ({
                type,
                items: [
                    {
                        price: '100.00',
                        sheetSize: 'A4',
                        promo: '5 sheets +1 Promo',
                        sales: '2025-11-01',
                    },
                ],
            })),
        },
        {
            category: 'Decal',
            columns: ['Category', 'Price Per Sheet', 'Sheet Size', 'Promo Title', 'Sales'],
            subcategories: ['Vinyl', 'Reflective', 'Custom'].map(type => ({
                type,
                items: [
                    {
                        price: '150.00',
                        sheetSize: 'A4',
                        promo: '5 sheets +1 Promo',
                        sales: '2025-11-02',
                    },
                ],
            })),
        },
        {
            category: 'Wrap',
            columns: ['Category', 'Price Per Meter', 'Dimensions', 'Promo Title', 'Sales'],
            subcategories: ['Full Car', 'Partial', 'Matte', 'Glossy'].map(type => ({
                type,
                items: [
                    {
                        price: '300.00',
                        dimensions: '2x2m',
                        promo: '5 sheets +1 Promo',
                        sales: '2025-11-03',
                    },
                ],
            })),
        },
        {
            category: 'Giveaways',
            columns: ['Category', 'Price Per Unit', 'Promo Title', 'Sales'],
            subcategories: ['Keychains', 'Stickers', 'Pens'].map(type => ({
                type,
                items: [
                    {
                        price: '50.00',
                        promo: '5 sheets +1 Promo',
                        sales: '2025-11-04',
                    },
                ],
            })),
        },
        {
            category: 'Signage',
            columns: ['Category', 'Price', 'Size', 'Promo Title', 'Sales'],
            subcategories: ['LED', 'Acrylic', 'PVC'].map(type => ({
                type,
                items: [
                    {
                        price: '500.00',
                        size: 'Small',
                        promo: '5 sheets +1 Promo',
                        sales: '2025-11-05',
                    },
                ],
            })),
        },
        {
            category: 'Graphic Services',
            columns: [],
            subcategories: [],
        },
    ]);

    // products displayed by category
    const displayedProducts = useMemo(() => {
        const categoryData = productsData.find(p => p.category === statusFilter);
        return categoryData ? categoryData.subcategories : [];
    }, [statusFilter, productsData]);


    const displayedColumns = useMemo(() => {
        const categoryData = productsData.find(p => p.category === statusFilter);
        return categoryData ? categoryData.columns : [];
    }, [statusFilter, productsData]);

    // 🗑️ Delete
    const handleDelete = (category, subType, index) => {
        setProductsData(prevData =>
            prevData.map(cat => {
                if (cat.category !== category) return cat;
                return {
                    ...cat,
                    subcategories: cat.subcategories.map(sub => {
                        if (sub.type !== subType) return sub;
                        return {
                            ...sub,
                            items: sub.items.filter((_, i) => i !== index),
                        };
                    }),
                };
            })
        );

        // TODO: When connected to your backend (Laravel)
        /*
        await fetch(`/api/products/${productId}`, { 
            method: 'DELETE',
        });
        */
    };

    const handleEdit = (category, subType, index, key, value) => {
        setProductsData(prevData =>
            prevData.map(cat => {
                if (cat.category !== category) return cat;
                return {
                    ...cat,
                    subcategories: cat.subcategories.map(sub => {
                        if (sub.type !== subType) return sub;
                        return {
                            ...sub,
                            items: sub.items.map((item, i) =>
                                i === index ? { ...item, [key]: value } : item
                            ),
                        };
                    }),
                };
            })
        );

        // TODO: Send updated data to backend (Laravel API)
    };

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5 flex flex-col">
            <h1 className="text-2xl font-semibold mt-1 mb-5">Products</h1>

            <div className="flex justify-between items-center">
                <div className="flex gap-10 font-semibold text-sm">
                    {productsData.map(status => (
                        <button
                            key={status.category}
                            onClick={() => setStatusFilter(status.category)}
                            className={`cursor-pointer ${statusFilter === status.category ? 'text-blue-600 font-bold' : ''}`}
                        >
                            {status.category}
                        </button>
                    ))}
                </div>

                <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#F4F4F4] cursor-pointer">
                    {/* TODO: Link button to add product  */}
                    <div className="border border-2 p-1 rounded-full">
                        <img src={add} alt="Add" className="w-2 h-2" />
                    </div>
                    <p className="text-[13px] font-semibold">Add new invoice</p>
                </button>
            </div>

            <div className="flex flex-col w-full overflow-y-auto flex-1 rounded-[12px] border border-[#DCDCDC] mt-3">
                <div className="border-b w-full border-[#DCDCDC] p-3">
                    <p className="text-[24px] py-1 font-semibold">Product Details</p>
                </div>

                <div className="p-3 overflow-x-auto">
                    <div className="h-full overflow-y-auto">
                        <table className="w-full table-auto border-collapse">
                            <thead className="bg-white sticky top-0 z-10">
                                <tr className="text-left border-gray-300">
                                    {displayedColumns.map((col, i) => (
                                        <th key={i} className="px-3 py-2 font-semibold">{col}</th>
                                    ))}
                                    <th className="px-3 py-2 font-semibold text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {displayedProducts.map(subcat =>
                                    subcat.items.map((item, index) => (
                                        <tr key={subcat.type + index} className="border-gray-200">
                                            <td className="px-3 py-2">
                                                <input
                                                    className=" px-1 w-full"
                                                    value={subcat.type}
                                                    onChange={e =>
                                                        handleEdit(statusFilter, subcat.type, index, 'type', e.target.value)
                                                    }
                                                />
                                            </td>

                                            {displayedColumns.slice(1).map((col, i) => {
                                                const key =
                                                    col.toLowerCase().includes('price')
                                                        ? 'price'
                                                        : col.toLowerCase().includes('sheet')
                                                        ? 'sheetSize'
                                                        : col.toLowerCase().includes('size')
                                                        ? 'size'
                                                        : col.toLowerCase().includes('dimension')
                                                        ? 'dimensions'
                                                        : col.toLowerCase().includes('promo')
                                                        ? 'promo'
                                                        : col.toLowerCase().includes('sales')
                                                        ? 'sales'
                                                        : '';
                                                return (
                                                    <td key={i} className="px-3 py-2">
                                                        {item[key] || '-'}
                                                    </td>
                                                );
                                            })}

                                            <td className="px-3 py-2 text-center">
                                                <button
                                                    onClick={() => handleDelete(statusFilter, subcat.type, index)}
                                                    className="text-red-600 font-semibold hover:underline"
                                                >
                                                    <img src={del} alt="delete" className="h-5 w-5 inline-block" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SuperAdminProducts;
