import React, { useState, useEffect } from "react";
import promoImg from "../../assets/promo.png";
import newItem from "../../assets/newItem.svg";
import searchB from "../../assets/search.svg";
import TopProducts from "../../components/TopProducts";
import cImg1 from "../../assets/cImg1.png";

import { categories } from "../../components/ProductsData.jsx";


const generateStatus = () => {
    const statuses = ["Pending", "Canceled", "Shipped", "Installed"];
    return statuses[Math.floor(Math.random() * statuses.length)];
};

const statusColor = (status) => {
    switch (status) {
        case "Pending":
            return "text-yellow-500";
        case "Canceled":
            return "text-red-500";
        case "Shipped":
            return "text-green-500";
        case "Installed":
            return "text-green-600";
        default:
            return "text-gray-500";
    }
};

let orders = categories.flatMap((category) =>
    category.items.map((item, index) => ({
        id: `${category.title}-${index}`,
        productName: item.objct,
        productImg: item.src,
        address: "R. castillo st., Brgy. Ubalde, Ag...",
        amount: `Php ${item.price}`,
        date: item.orderDate,
        status: generateStatus(),
    }))
);

orders = orders
    .map((order) => ({ ...order, dateObj: new Date(order.date) }))
    .sort((a, b) => b.dateObj - a.dateObj) 
    .slice(0, 10);

const CustomerDashboard = () => {
    const cImgs = Array(6).fill({ src: cImg1, alt: "cImg1" });
    const [current, setCurrent] = useState(0);
    const length = cImgs.length;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
        }, 2500);
        return () => clearInterval(timer);
    }, [length]);

    return (
        <div className="p-3 bg-white rounded-3xl shadow-md m-5 mr-1">
            <div className="flex gap-3 flex-col md:flex-row">

                <div className="relative w-full md:w-[500px]">
                    <img src={promoImg} alt="promoImg" className="rounded-[16px] w-full" />
                    <div className="absolute inset-0 m-3 flex flex-col items-start justify-end text-white text-center rounded-[16px]">
                        <div className="font-bold text-[24px] leading-tight">
                            <p>SPRING BREAK SALE</p>
                            <p>GET UP TO 50% OFF</p>
                        </div>
                        <p className="mt-[13px] font-semibold text-[10px]">
                            PRICE AS MARKED <span className="mx-2">|</span> NO CODE NEEDED
                        </p>
                        <button className="flex justify-between items-center gap-2 w-25 bg-black p-2 py-2 mt-[20px] rounded-[8px] text-[12px] font-semibold cursor-pointer">
                            New Items <img src={newItem} alt="" className="h-4.5" />
                        </button>
                    </div>
                </div>

                <div className="border border-[#DCDCDC] rounded-[12px] flex-1">
                    <div className="flex border-b border-[#DCDCDC] items-center justify-between mb-2 p-3">
                        <h4 className="font-semibold text-[17px]">Recent orders</h4>
                        <button className="text-[14px] text-blue-600 font-semibold bg-[#F4F4F4] border border-[#DCDCDC] p-1 px-2 rounded-[6px] cursor-pointer">
                            View all
                        </button>
                    </div>

                    <div className="overflow-x-auto rounded-[8px] max-h-[210px]">
                        <table className="min-w-full text-sm text-left border-collapse">
                            <thead className="bg-white sticky top-0 z-10">
                                <tr>
                                    <th className="py-2 px-3 font-semibold">Product</th>
                                    <th className="py-2 px-3 font-semibold">Shipping Address</th>
                                    <th className="py-2 px-3 font-semibold">Amount</th>
                                    <th className="py-2 px-3 font-semibold">Date</th>
                                    <th className="py-2 px-3 font-semibold">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order.id}>
                                        <td className="py-1 flex items-center gap-3 px-3">
                                            <img
                                                src={order.productImg}
                                                alt={order.productName}
                                                className="w-10 h-10 rounded-lg object-cover"
                                            />
                                            <span className="font-medium">{order.productName}</span>
                                        </td>
                                        <td className="truncate max-w-[200px] px-3">{order.address}</td>
                                        <td className="px-3">{order.amount}</td>
                                        <td className="px-3">{order.date}</td>
                                        <td className={`${statusColor(order.status)} px-3 font-medium`}>
                                            {order.status}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            <div className="flex justify-center my-5 items-center w-full">
                <div className="flex items-center border border-[#464646] rounded-[8px] h-[40px] w-full sm:w-[550px] px-[20px]">
                    <input
                        type="text"
                        placeholder="Search your style"
                        className="flex-grow bg-transparent outline-none text-gray-700 placeholder-gray-500"
                    />
                    <img src={searchB} alt="Search Icon" className="h-[20px] w-[20px] ml-2 cursor-pointer" />
                </div>
            </div>


            <div className="relative overflow-hidden rounded-[16px] h-60 mt-5">
                <div
                    className="flex transition-transform ease-in-out duration-700"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {cImgs.map((item, index) => (
                        <div
                            key={index}
                            className="min-w-full h-[350px] flex items-center justify-center bg-gray-200"
                        >
                            <img src={item.src} alt={item.alt} className="object-cover w-full h-full rounded-[16px]" />
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex justify-center mt-3 gap-1">
                {cImgs.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`w-2 h-2 rounded-full transition ${index === current ? "bg-black" : "bg-gray-500"}`}
                    />
                ))}
            </div>
    
            <div className="border rounded-xl border-[#E1E1E1] mt-6">
                <TopProducts />
            </div>
        </div>
    );
};

export default CustomerDashboard;
