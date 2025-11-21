import React, { useState } from 'react';

const AddSalesInvoice = ({ onClose, onAddInvoice }) => {
    const productOptions = ['Hologram Sticker', 'Decal', 'Mug', 'Signage'];
    const categoryOptions = ['Sticker', 'Drinkware', 'Display'];

    const [formData, setFormData] = useState({
        product: '',
        category: '',
        price: '',
        size: '',
        quantity: '',
        discount: '',
        subtotal: '',
        shippingFee: '',
        totalAmount: '',
        date: '',
        dueDate: '',
        invoiceNo: '',
        customerName: '',
        address: '',
        tin: '',
        businessName: '',
    });

    const placeholders = {
        price: '600.00',
        size: 'Medium',
        quantity: '5',
        discount: '10%',
        subtotal: '3000.00',
        shippingFee: '50.00',
        totalAmount: '3050.00',
        date: '2025-11-08',
        dueDate: '2025-11-15',
        invoiceNo: 'INV-0001',
        customerName: 'John Doe',
        address: '123 Main St, Manila',
        tin: '123-456-789',
        businessName: 'ABC Corp',
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onAddInvoice) {
            onAddInvoice(formData); 
        }
        onClose();
    };

    return (
        <form className="flex flex-col h-full" onSubmit={handleSubmit}>

            <div className="flex gap-2 justify-end py-3">
                <button
                    type="submit"
                    className="text-[14px] w-20 text-blue-600 font-semibold border bg-[#f0f0f0] rounded-[6px] h-8"
                >
                    Add
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    className="text-[14px] w-20 text-red-500 font-semibold border bg-[#f0f0f0] rounded-[6px] h-8"
                >
                    Cancel
                </button>
            </div>

            <div className="flex gap-8">
        
                <div className="flex flex-col gap-4">
                
                    <div className="flex gap-3 items-center">
                        <p className="w-50 text-end font-medium text-[14px]">Product</p>
                        <select
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                            className="border pl-2 h-8 border-[#DCDCDC] rounded w-50"
                        >
                            <option value="">Select Product</option>
                            {productOptions.map((p) => (
                                <option key={p} value={p}>{p}</option>
                            ))}
                        </select>
                    </div>

                   
                    <div className="flex gap-3 items-center">
                        <p className="w-50 text-end font-medium text-[14px]">Category</p>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="border pl-2 h-8 border-[#DCDCDC] rounded w-50"
                        >
                            <option value="">Select Category</option>
                            {categoryOptions.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>

             
                    {['price', 'size', 'quantity', 'discount', 'subtotal', 'shippingFee', 'totalAmount', 'date', 'dueDate'].map(field => (
                        <div key={field} className="flex gap-3 items-center">
                            <p className="w-50 text-end font-medium text-[14px]">{field.replace(/([A-Z])/g, ' $1')}</p>
                            <input
                                type={field === 'date' || field === 'dueDate' ? 'date' : 'text'}
                                name={field}
                                value={formData[field]}
                                onChange={handleChange}
                                placeholder={placeholders[field]}
                                className="border pl-2 h-8 border-[#DCDCDC] rounded w-50"
                            />
                        </div>
                    ))}
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-4">
                    {['invoiceNo', 'customerName', 'address', 'tin', 'businessName'].map(field => (
                        <div key={field} className="flex gap-3 items-center">
                            <p className="w-50 text-end font-medium text-[14px]">{field.replace(/([A-Z])/g, ' $1')}</p>
                            <input
                                type="text"
                                name={field}
                                value={formData[field]}
                                onChange={handleChange}
                                placeholder={placeholders[field]}
                                className="border pl-2 h-8 border-[#DCDCDC] rounded w-50"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </form>
    );
};

export default AddSalesInvoice;
