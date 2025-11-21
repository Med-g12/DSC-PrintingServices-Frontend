import React, { useState, useMemo, useEffect } from 'react';
// ✅ TODO: Replace this import with API call or backend fetch when ready
import { categories } from '../../components/ProductsData.jsx';

// Helper: format ISO date to "Aug 5 2025"
const formatDate = (isoString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const dateObj = new Date(isoString);
    return isNaN(dateObj) ? isoString : dateObj.toLocaleDateString('en-US', options);
};

// Temporary data simulating backend orders
// TODO: Replace `initialOrders` with API fetch results
const initialOrders = categories.flatMap((category, catIndex) =>
    category.items.map((item, index) => {
        const dateObj = new Date(item.orderDate);
        const normalizedDate = isNaN(dateObj)
            ? new Date().toISOString().split('T')[0]
            : dateObj.toISOString();

        const statuses = ["Pending", "Cancelled", "Shipped", "Installed"];
        const status = statuses[Math.floor(Math.random() * statuses.length)];

        return {
            id: catIndex * 1000 + index, // stable unique ID
            product: item.objct,
            category: category.title,
            name: "John Doe",
            address: "123 Main St, City",
            date: normalizedDate,
            price: item.price,
            status,
        };
    })
);

const statusColors = {
    Pending: "text-yellow-500",
    Cancelled: "text-red-500",
    Shipped: "text-green-500",
    Installed: "text-green-600",
};

//for display
const displayStatus = (status) => status;

const SubAdminOrders = () => {
    const [statusFilter, setStatusFilter] = useState('All');
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');

    //  Filtered orders using temporary data; replace `initialOrders` with API data
    const filteredOrders = useMemo(() => {
        return initialOrders
            .filter(order => {
                if (statusFilter === 'All') return true;
                if (statusFilter === 'Completed') {
                    
                    return order.status === 'Shipped' || order.status === 'Installed';
                }
                return order.status === statusFilter;
            })
            .filter(order => {
                const orderYMD = order.date.split('T')[0];
                let match = true;
                if (fromDate) match = match && orderYMD >= fromDate;
                if (toDate) match = match && orderYMD <= toDate;
                return match;
            })
            .sort((a, b) => new Date(b.date) - new Date(a.date)); 
    }, [statusFilter, fromDate, toDate]);

    

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5 flex flex-col">
            <h1 className="text-2xl font-semibold mt-1 mb-5">Orders</h1>

            <div className="flex justify-between items-center">
             
                <div className="flex gap-10 font-semibold">
                    {['All', 'Pending', 'Cancelled', 'Shipped', 'Completed'].map(status => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`cursor-pointer ${statusFilter === status ? 'text-blue-600 font-bold' : ''}`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

               
                <div className="flex items-center gap-2">
                    <div className="flex items-center space-x-2 border border-gray-300 rounded-md px-3 py-2 w-fit bg-white shadow-sm">
                        <input
                            type="date"
                            value={fromDate}
                            onChange={e => setFromDate(e.target.value)}
                            className="appearance-none bg-transparent w-24 text-sm focus:outline-none"
                        />
                    </div>
                    <p>to</p>
                    <div className="flex items-center space-x-2 border border-gray-300 rounded-md px-3 py-2 w-fit bg-white shadow-sm">
                        <input
                            type="date"
                            value={toDate}
                            onChange={e => setToDate(e.target.value)}
                            className="appearance-none bg-transparent w-24 text-sm focus:outline-none"
                        />
                    </div>
                </div>
            </div>

     
            <div className='flex flex-col w-full overflow-y-auto flex-1 rounded-[12px] border border-[#DCDCDC] mt-3'>
                <div className='border-b w-full border-[#DCDCDC] p-3'>
                    <p className='text-sm py-2 font-medium text-gray-500'>{filteredOrders.length} orders found</p>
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
                                    <th className="px-3 py-2 font-semibold">Price</th>
                                    <th className="px-3 py-2 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map(order => (
                                    <tr key={order.id} className="border-gray-200">
                                        <td className="px-3 py-2">#{order.id}</td>
                                        <td className="px-3 py-2">{order.product}</td>
                                        <td className="px-3 py-2">{order.category}</td>
                                        <td className="px-3 py-2">{order.name}</td>
                                        <td className="px-3 py-2">{order.address}</td>
                                        <td className="px-3 py-2">{formatDate(order.date)}</td>
                                        <td className="px-3 py-2">{order.price}</td>
                                        <td className={`px-3 py-2 font-semibold ${statusColors[order.status] || "text-gray-500"}`}>
                                            {displayStatus(order.status)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SubAdminOrders;
    