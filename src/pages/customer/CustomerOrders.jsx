import React, { useState } from 'react'
import { categories } from '../../components/ProductsData'
import next from '../../assets/next.svg'

const tabs = ['All', 'In progress', 'Delivered', 'Cancelled']

const generateOrders = () => {
    // sample
    const allItems = categories.flatMap((cat) => cat.items)
    return allItems.map((item, index) => {
        const status = index % 3 === 0 ? 'Delivered' : index % 2 === 0 ? 'Cancelled' : 'In progress'
        const statusColor =
            status === 'Delivered' ? 'bg-green-100 text-green-600'
                : status === 'Cancelled' ? 'bg-red-100 text-red-600'
                    : 'bg-orange-100 text-orange-600'

        return {
            id: index + 1,
            status,
            date: item.orderDate,
            product: item.objct,
            qty: 1,
            price: item.price,
            image: item.src,
            statusColor,
        }
    })
}

const CustomerOrders = () => {
    const [activeTab, setActiveTab] = useState('All')
    const orders = generateOrders()

    const filteredOrders = activeTab === 'All' ? orders : orders.filter((order) => order.status === activeTab)
    return (
        <div className="p-3 bg-white rounded-3xl shadow-md m-5">
            <div className="sticky top-0 -mx-3 px-3 z-10 rounded-2xl bg-white">

                <h2 className="py-3 font-semibold text-[23px] flex-shrink-0">Orders</h2>

                <div className="flex gap-3 mb-4">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2 rounded-full transition ${activeTab === tab
                                ? 'bg-[#FDE31E] text-black'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
                <div className="w-full h-px bg-gray-300 my-4"></div>
            </div>

            <div className="space-y-4">
                {filteredOrders.length > 0 ? (
                    filteredOrders.map((order) => (
                        <div
                            key={order.id}
                            className="flex items-center justify-between p-4 bg-gray-100 hover:bg-gray-200 hover:shadow-sm transition"
                        >
                            <div className="flex flex-col items-start gap-4">
                                <div className='flex items-center mx-0'>
                                    <div className={`px-3 py-1 text-sm rounded-full ${order.statusColor}`}>
                                        {order.status}
                                    </div>
                                    <p className='mx-5'>|</p>
                                    <div className="text-sm text-gray-500">{order.date}</div>
                                </div>
                                <div className='flex flex-row gap-2'>

                                    <img
                                        src={order.image}
                                        alt={order.product}
                                        className="w-30 h-30 object-cover rounded"
                                    />
                                    <div className='flex flex-col justify-between'>
                                        <div>
                                            <div className="font-lg text-2xl">{order.product}</div>
                                            <div className="text-[12px] text-gray-500">Qty: {order.qty}</div>
                                        </div>
                                        <div className="flex items-start gap-4">
                                            <div className="font-semibold text-xl text-black">₱ {order.price}</div>
                                        </div>
                                    </div>

                                </div>

                            </div>
                            <button className="justify-end text-gray-400 cursor-pointer"><img src={next} alt="next" className=' h-10' /></button>
                        </div>
                    ))
                ) : (
                    <div className="text-center text-gray-500 py-8">No orders found.</div>
                )}
            </div>
        </div>
    )
}

export default CustomerOrders
