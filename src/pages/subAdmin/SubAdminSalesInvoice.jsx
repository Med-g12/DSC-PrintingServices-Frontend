import React, { useState } from 'react';
import add from '../../assets/add.svg';
import print from '../../assets/print.svg';
import hologram from '../../assets/hologram.png';
import decal from '../../assets/decal.png';
import mug from '../../assets/mug.png';
import signageProd from '../../assets/signageProd.png';
import AddSalesInvoice from '../../components/AddSalesInvoice.jsx';

const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
};

// Sample invoice data
const sampleInvoices = [
    { id: 1, product: 'Hologram Sticker', category: 'Sticker', name: 'Aiah', address: 'R. Castillo St., Brgy. Ubalde, Ag', date: '2025-11-08', dueDate: '2025-11-15', quantity: 10, price: 'Php 600.00', productImg: hologram },
    { id: 2, product: 'Decal', category: 'Sticker', name: 'Colet', address: 'R. Castillo St., Brgy. Ubalde, Ag', date: '2025-05-27', dueDate: '2025-06-03', quantity: 5, price: 'Php 500.00', productImg: decal },
    { id: 3, product: 'Mug', category: 'Drinkware', name: 'Maloi', address: 'R. Castillo St., Brgy. Ubalde, Ag', date: '2025-07-13', dueDate: '2025-07-20', quantity: 3, price: 'Php 350.00', productImg: mug },
];

const SubAdminSalesInvoice = () => {
    const [invoices, setInvoices] = useState(sampleInvoices);
    const [searchTerm, setSearchTerm] = useState('');
    const [showInvoice, setShowInvoice] = useState(false);

    // Add new invoice to state
    const handleAddInvoice = (newInvoice) => {
        const nextId = invoices.length + 1;
        // Add a default image if none is selected
        const productImgMap = {
            'Hologram Sticker': hologram,
            Decal: decal,
            Mug: mug,
            Signage: signageProd,
        };
        const invoiceWithId = {
            ...newInvoice,
            id: nextId,
            productImg: productImgMap[newInvoice.product] || hologram,
            name: newInvoice.customerName || 'N/A',
        };
        setInvoices(prev => [...prev, invoiceWithId]);
        setShowInvoice(false);
    };

    const filteredInvoices = invoices.filter(invoice => {
        const term = searchTerm.toLowerCase();
        return (
            invoice.id.toString().includes(term) ||
            invoice.product.toLowerCase().includes(term) ||
            invoice.category.toLowerCase().includes(term) ||
            invoice.name.toLowerCase().includes(term)
        );
    });

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5 flex flex-col">
            <h1 className="text-2xl font-semibold mt-1 mb-5">Sales Invoices</h1>
            {showInvoice ? (
                <AddSalesInvoice onClose={() => setShowInvoice(false)} onAddInvoice={handleAddInvoice} />
            ) : (
                <>
                    <div className='flex justify-between items-center mb-3'>
                        <input
                            type="text"
                            placeholder="Search by ID, product, category, or name"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className='border border-[#DCDCDC] rounded px-2 py-1 w-80 text-sm'
                        />
                        <div className='flex gap-3 items-center'>
                            <button
                                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#F4F4F4] cursor-pointer"
                                onClick={() => setShowInvoice(true)}
                            >
                                <div className="border border-2 p-1 rounded-full">
                                    <img src={add} alt="Add" className="w-2 h-2" />
                                </div>
                                <p className="text-[13px] font-semibold">Create new invoice</p>
                            </button>
                            <button className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#F4F4F4] cursor-pointer">
                                <div>
                                    <img src={print} alt="Print" className="w-5 h-5" />
                                </div>
                                <p className="text-[13px] font-semibold">Print preview</p>
                            </button>
                        </div>
                    </div>


                    <div className='flex flex-col w-full overflow-y-auto flex-1 rounded-[12px] border border-[#DCDCDC] mt-2'>
                        <div className='border-b w-full border-[#DCDCDC] p-3'>
                            <p className='text-sm py-2 font-medium text-gray-500'>{filteredInvoices.length} orders found</p>
                        </div>
                        <div className="p-3 overflow-x-auto">
                            <div className="h-full overflow-y-auto">
                                <table className="w-full table-auto border-collapse">
                                    <thead className="bg-white sticky top-0 z-10">
                                        <tr className="text-left border-b border-gray-300">
                                            <th className="px-3 py-2 font-semibold">ID</th>
                                            <th className="px-3 py-2 font-semibold">Product</th>
                                            <th className="px-3 py-2 font-semibold">Category</th>
                                            <th className="px-3 py-2 font-semibold">Name</th>
                                            <th className="px-3 py-2 font-semibold">Address</th>
                                            <th className="px-3 py-2 font-semibold">Date</th>
                                            <th className="px-3 py-2 font-semibold">Due Date</th>
                                            <th className="px-3 py-2 font-semibold">Quantity</th>
                                            <th className="px-3 py-2 font-semibold">Price</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredInvoices.map(invoice => (
                                            <tr key={invoice.id} className="border-gray-200 hover:bg-gray-50">
                                                <td className="px-3 py-2">0000{invoice.id}</td>
                                                <td className="px-3 py-2 flex items-center gap-2">
                                                    <img src={invoice.productImg} alt={invoice.product} className="w-8 h-8 rounded object-cover" />
                                                    {invoice.product}
                                                </td>
                                                <td className="px-3 py-2">{invoice.category}</td>
                                                <td className="px-3 py-2">{invoice.name}</td>
                                                <td className="px-3 py-2 truncate max-w-[200px]">{invoice.address}</td>
                                                <td className="px-3 py-2">{formatDate(invoice.date)}</td>
                                                <td className="px-3 py-2">{formatDate(invoice.dueDate)}</td>
                                                <td className="px-3 py-2">{invoice.quantity}</td>
                                                <td className="px-3 py-2">Php {parseFloat(invoice.price.replace(/^PHP\s*/i, '') || 0).toFixed(2)}</td>

                                            </tr>
                                        ))}
                                        {filteredInvoices.length === 0 && (
                                            <tr>
                                                <td colSpan="10" className="text-center text-gray-500 py-4">No invoices found.</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default SubAdminSalesInvoice;
