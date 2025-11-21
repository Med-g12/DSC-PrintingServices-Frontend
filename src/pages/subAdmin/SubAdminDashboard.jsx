import React, { useState, useEffect } from "react";
import hologram from "../../assets/hologram.png";
import decal from "../../assets/decal.png";
import mug from "../../assets/mug.png";
import signageProd from "../../assets/signageProd.png";
import { Bar } from "react-chartjs-2";
import totalOrders from "../../assets/totalOrders.svg";
import pendingOrders from "../../assets/pendingOrders.svg";
import delivered from "../../assets/delivered.svg";
import returns from "../../assets/returns.svg";
import addNote from "../../assets/addNote.svg";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Customer images
import colet from "../../assets/customersImg/colet.png";
import gwen from "../../assets/customersImg/gwen.png";
import jhoanna from "../../assets/customersImg/jhoanna.png";
import sheena from "../../assets/customersImg/sheena.png";

const customerImages = {
    Colet: colet,
    Gwen: gwen,
    Sheena: sheena,
    Jhoanna: jhoanna
};

// Sample orders data
// Replace with API fetch when backend is ready
const sampleOrders = [
    { id: 1, productName: "Hologram Sticker", productImg: hologram, customerName: "Aiah", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "8 Nov 2025", status: "Pending" },
    { id: 2, productName: "Decal", productImg: decal, customerName: "Colet", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "27 May 2025", status: "Canceled" },
    { id: 3, productName: "Mug", productImg: mug, customerName: "Maloi", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "13 Jul 2025", status: "Shipped" },
    { id: 4, productName: "Signage", productImg: signageProd, customerName: "Gwen", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "27 Jan 2025", status: "Installed" },
    { id: 5, productName: "Signage", productImg: signageProd, customerName: "Stacey", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "27 Jan 2025", status: "Installed" },
    { id: 6, productName: "Signage", productImg: signageProd, customerName: "Mikha", address: "R. Castillo St., Brgy. Ubalde, Ag...", amount: "Php 600.00", date: "27 Jan 2025", status: "Installed" },
];

// Status color mapping
const statusColor = (status) => {
    switch (status) {
        case "Pending": return "text-yellow-500";
        case "Canceled": return "text-red-500";
        case "Shipped": return "text-green-500";
        case "Installed": return "text-green-600";
        default: return "text-gray-500";
    }
};

// Dashboard Chart Component
const DashboardChart = ({ chartData }) => {
    if (!chartData) return null;

    const data = {
        labels: chartData.labels,
        datasets: [
            { label: "Orders", data: chartData.orders, backgroundColor: "#00B731" },
            { label: "Income Growth", data: chartData.income, backgroundColor: "#00681C" }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: true } },
        scales: {
            y: {
                beginAtZero: true,
                max: 100000,
                ticks: { stepSize: 20000, callback: value => value / 1000 + "k" }
            }
        }
    };

    return <Bar data={data} options={options} height={250} />;
};

// Generate sample chart data
const generateChartData = (filter) => {
    const now = new Date();
    let labels = [], ordersCount = [], incomeValues = [];

    if (filter === "Last 7 days" || filter === "Last 30 days") {
        const days = filter === "Last 7 days" ? 7 : 30;
        for (let i = days - 1; i >= 0; i--) {
            const d = new Date();
            d.setDate(now.getDate() - i);
            labels.push(`${d.toLocaleString("en-US", { month: "short" })} ${String(d.getDate()).padStart(2, "0")}`);
            ordersCount.push(Math.floor(Math.random() * 10) + 1);
            incomeValues.push(Math.floor(Math.random() * 1000) + 100);
        }
    } else if (filter === "This month") {
        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        for (let d = 1; d <= daysInMonth; d++) {
            labels.push(`${now.toLocaleString("en-US", { month: "short" })} ${String(d).padStart(2, "0")}`);
            ordersCount.push(Math.floor(Math.random() * 10) + 1);
            incomeValues.push(Math.floor(Math.random() * 1000) + 100);
        }
    } else if (filter === "This year") {
        for (let i = 0; i < 12; i++) {
            const monthName = new Date(0, i).toLocaleString("en-US", { month: "short" });
            labels.push(monthName);
            ordersCount.push(Math.floor(Math.random() * 50) + 10);
            incomeValues.push(Math.floor(Math.random() * 5000) + 1000);
        }
    }

    return { labels, orders: ordersCount, income: incomeValues };
};

const SubAdminDashboard = () => {
    const [chartData, setChartData] = useState(generateChartData("Last 7 days"));
    const [filter, setFilter] = useState("Last 7 days");

    const [note, setNote] = useState("");
    const [notesList, setNotesList] = useState([]);
    const [orders, setOrders] = useState(sampleOrders); // ✅ replace with API call
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddNote = () => {
        if (!note.trim()) return;
        setNotesList([note, ...notesList]);
        setNote("");
        setIsModalOpen(false);
        // TODO: POST note to backend
    };

    // Fetch chart data from API
    useEffect(() => {
        const fetchChartData = async () => {
            try {
                const res = await fetch(`/api/dashboard?filter=${filter}`);
                if (!res.ok) throw new Error("Failed to fetch");
                const data = await res.json();
                setChartData(data);
            } catch (err) {
                console.error(err);
                setChartData(generateChartData(filter)); // fallback
            }
        };
        fetchChartData();
    }, [filter]);

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5">
            <div className="flex flex-col h-full lg:flex-row gap-3">
                <div className="flex-1 flex flex-col gap-3 min-w-0">
                    {/* Orders summary */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full">
                        <div className="flex justify-between px-3 py-2 rounded-lg bg-[#ECF5E9]">
                            <div>
                                <p className="text-[15px] font-medium">Total orders</p>
                                <p className="text-[15px] font-bold">100,000k</p>
                                <p className="text-[10px] text-[#B3B3B3]">Overall</p>
                            </div>
                            <div className="flex h-6">
                                <img src={totalOrders} alt="totalOrders" />
                            </div>
                        </div>
                        <div className="flex justify-between px-3 py-2 rounded-lg bg-[#FFE0E0]">
                            <div>
                                <p className="text-[15px] font-medium">Pending orders</p>
                                <p className="text-[15px] font-bold">10</p>
                                <p className="text-[10px] text-[#B3B3B3]">Oct 1 - Oct 31 2025</p>
                            </div>
                            <div className="flex h-6">
                                <img src={pendingOrders} alt="pendingOrders" />
                            </div>
                        </div>
                        <div className="flex justify-between px-3 py-2 rounded-lg bg-[#E9F0FE]">
                            <div>
                                <p className="text-[15px] font-medium">Delivered</p>
                                <p className="text-[15px] font-bold">30</p>
                                <p className="text-[10px] text-[#B3B3B3]">Oct 1 - Oct 31 2025</p>
                            </div>
                            <div className="flex h-6">
                                <img src={delivered} alt="delivered" />
                            </div>
                        </div>
                        <div className="flex justify-between px-3 py-2 rounded-lg bg-[#F5ECED]">
                            <div>
                                <p className="text-[15px] font-medium">Returns</p>
                                <p className="text-[15px] font-bold">5</p>
                                <p className="text-[10px] text-[#B3B3B3]">Oct 1 - Oct 31 2025</p>
                            </div>
                            <div className="flex h-6">
                                <img src={returns} alt="returns" />
                            </div>
                        </div>

                    </div>

                   
                    <div className="bg-white border border-[#DCDCDC] rounded-lg p-3 w-full">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-800">Summary</h2>
                            <select
                                className="border border-gray-300 rounded px-3 py-1 text-sm text-gray-700"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option>Last 7 days</option>
                                <option>Last 30 days</option>
                                <option>This month</option>
                                <option>This year</option>
                            </select>
                        </div>
                        <div className="h-64 w-full">
                            {chartData ? <DashboardChart chartData={chartData} /> : <div className="flex items-center justify-center h-full text-gray-400 text-sm">No data available</div>}
                        </div>
                    </div>


                    <div className="border border-[#DCDCDC] rounded-[12px] flex-1 min-w-0">
                        <div className="flex border-b border-[#DCDCDC] items-center justify-between mb-2 p-3">
                            <h4 className="font-semibold text-[17px]">Recent orders</h4>
                            <button className="text-[14px] text-blue-600 font-semibold bg-[#F4F4F4] border border-[#DCDCDC] p-1 px-2 rounded-[6px] cursor-pointer">
                                View all
                            </button>
                        </div>
                        <div className="overflow-y-auto rounded-[20px] max-h-[260px]">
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
                                                <img src={order.productImg} alt={order.productName} className="w-10 h-10 rounded-lg object-cover" />
                                                <span className="font-medium">{order.productName}</span>
                                            </td>
                                            <td className="truncate max-w-[200px] px-3">{order.address}</td>
                                            <td className="px-3">{order.amount}</td>
                                            <td className="px-3">{order.date}</td>
                                            <td className={`${statusColor(order.status)} px-3 font-medium`}>{order.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

          
                <div className="flex flex-col w-full lg:w-96 flex-shrink-0 gap-3">
           
                    <div className="border rounded-lg p-3 border-[#DCDCDC] h-60 flex flex-col">
                        <p className="font-semibold mb-3">Most selling products</p>
                        <div className="flex-1 overflow-y-auto flex flex-col gap-2">
                            {orders.length > 0 ? (() => {
                                const productCountMap = {};
                                orders.forEach(o => productCountMap[o.productName] = productCountMap[o.productName] ? { ...productCountMap[o.productName], count: productCountMap[o.productName].count + 1 } : { name: o.productName, img: o.productImg, count: 1 });
                                return Object.values(productCountMap).sort((a, b) => b.count - a.count).slice(0, 5).map((p, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <img src={p.img} alt={p.name} className="rounded w-10 h-10 object-cover" />
                                            <p>{p.name}</p>
                                        </div>
                                        <div className="border border-[#DCDCDC] py-1 px-2 rounded-lg">
                                            <p className="text-[13px] font-semibold">{p.count} orders</p>
                                        </div>
                                    </div>
                                ));
                            })() : <p className="text-gray-400">No products available</p>}
                        </div>
                    </div>

            
                    <div className="border rounded-lg p-3 border-[#DCDCDC] h-60 flex flex-col">
                        <p className="font-semibold mb-3">Top Customers</p>
                        <div className="flex-1 overflow-y-auto flex flex-col gap-2">
                            {orders.length > 0 ? (() => {
                                const customerCountMap = {};
                                orders.forEach(o => customerCountMap[o.customerName] = customerCountMap[o.customerName] ? { ...customerCountMap[o.customerName], count: customerCountMap[o.customerName].count + 1 } : { name: o.customerName, count: 1, img: customerImages[o.customerName] || o.productImg });
                                return Object.values(customerCountMap).sort((a, b) => b.count - a.count).slice(0, 5).map((c, i) => (
                                    <div key={i} className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <img src={c.img} alt={c.name} className="rounded w-10 h-10 object-cover" />
                                            <p className="truncate max-w-[150px]">{c.name}</p>
                                        </div>
                                        <div className="border border-[#DCDCDC] py-1 px-2 rounded-lg">
                                            <p className="text-[13px] font-semibold">{c.count} orders</p>
                                        </div>
                                    </div>
                                ));
                            })() : <p className="text-gray-400">No customers available</p>}
                        </div>
                    </div>

                    {/* note */}
                    <div className="border rounded-lg p-3 flex flex-col bg-[#FFFCE2] border-[#DCDCDC] h-full overflow-y-auto">
                        <div className="flex justify-between items-center mb-2">
                            <p className="font-semibold">Notes</p>
                            <img src={addNote} alt="Add Note" className="w-6 h-6 cursor-pointer" onClick={() => setIsModalOpen(true)} />
                        </div>
                        <div className="flex-1 overflow-y-auto">
                            {notesList.length === 0 ? <p className="flex justify-center mt-20 text-gray-400 text-sm">No notes yet.</p> :
                                notesList.map((n, i) => (
                                    <div key={i} onClick={() => setNotesList(notesList.filter((_, idx) => idx !== i))} className="p-1 rounded text-sm cursor-pointer hover:bg-yellow-100 transition" title="Click to remove">
                                        • {n}
                                    </div>
                                ))
                            }
                        </div>
                    </div>

           
                    {isModalOpen && (
                        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
                            <div className="bg-white p-5 rounded-lg w-96 shadow-lg">
                                <h2 className="font-semibold text-lg mb-3">Add Note</h2>
                                <textarea
                                    className="border border-gray-300 rounded-md p-2 mb-3 w-full h-28 resize-none focus:outline-none"
                                    placeholder="Write your note..."
                                    value={note}
                                    onChange={(e) => setNote(e.target.value)}
                                />
                                <div className="flex justify-end gap-2">
                                    <button className="px-3 py-1 rounded border border-gray-300 text-gray-700" onClick={() => setIsModalOpen(false)}>Cancel</button>
                                    <button className="px-3 py-1 rounded bg-[#FDE31E]" onClick={handleAddNote}>Save</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SubAdminDashboard;
