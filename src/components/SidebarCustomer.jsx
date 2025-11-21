import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import dscLogo from '../assets/dscLogo.png'
import dashboardIcn from '../assets/sidebarCustIcons/dashboard.svg'
import inbox from '../assets/sidebarCustIcons/inbox.svg'
import cart from '../assets/sidebarCustIcons/cart.svg'
import orders from '../assets/sidebarCustIcons/orders.svg'
import logout from '../assets/sidebarCustIcons/logout.svg'
import shrink from '../assets/sidebarExpand/shrink.svg'
import expand from '../assets/sidebarExpand/expand.svg'
import products from '../assets/sidebarCustIcons/products.svg'
import up from '../assets/up.svg'
import down from '../assets/down.svg'

const SidebarCustomer = ({ expanded, setExpanded, setSelectedCategory }) => {
    const navigate = useNavigate()
    const location = useLocation()
    const [productsOpen, setProductsOpen] = useState(false)

    const navPages = [
        { label: 'Dashboard', icon: dashboardIcn, path: '/customer-dashboard' },
        { label: 'Inbox', icon: inbox, path: '/customer-inbox' },
        { label: 'Cart', icon: cart, path: '/customer-cart' },
        { label: 'Orders', icon: orders, path: '/customer-orders' },
    ]

    const productCategories = [
        { label: 'Sticker', path: '/products/sticker' },
        { label: 'Decal & Wrap', path: '/products/decal-wrap' },
        { label: 'Signage', path: '/products/signage' },
        { label: 'Graphic Services', path: '/products/graphic-services' },
        { label: 'Giveaways', path: '/products/giveaways' },
    ]

    return (
        <aside
            className={`flex flex-col  ml-3 h-screen bg-[#F1F3F7] p-2 transition-all duration-300 ease-in-out ${expanded ? 'w-64' : 'w-20'
                }`}
        >
            
            <div>
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="mx-auto pb-2 pl-2 rounded-md mt-5 hover:bg-gray-100 transition"
                >
                    <img className="w-5 h-5" alt="Toggle Sidebar" src={expanded ? shrink : expand} />
                </button>
            </div>

       
            <div className={`flex items-center justify-center ${expanded ? 'pb-6' : 'p-3'} transition-all duration-300`}>
                <a href="/">
                    <img
                        src={dscLogo}
                        alt="Logo"
                        className={`transition-all duration-300 object-contain ${expanded ? 'h-[60px]' : 'h-[35px]'
                            }`}
                    />
                </a>
            </div>

    
            <nav className="flex-1 overflow-hidden px-2 py-3">
                {navPages.map(({ label, icon, path }) => {
                    const isActive = location.pathname === path
                    return (
                        <button
                            key={label}
                            onClick={() => navigate(path)}
                            className={`flex items-center justify-center gap-3 w-full p-2 rounded-md text-sm font-medium transition-colors ${location.pathname === path
                                    ? 'bg-[#c0d8ff] '
                                    : 'text-gray-700 hover:bg-gray-200'
                                } ${expanded ? 'justify-start' : 'justify-center'}`} 
                        >
                            <img src={icon} alt={label} className="w-5 h-5" />
                            {expanded && <span>{label}</span>}
                        </button>

                    )
                })}

                
                <div>
                    <button
                        onClick={() => expanded && setProductsOpen(!productsOpen)}
                        className={`flex items-center gap-3 w-full p-2 rounded-md text-sm font-medium cursor-pointer hover:bg-gray-100 ${expanded ? 'justify-start' : 'justify-center'
                            }`}
                    >
                        <img src={products} alt="Products" className="w-5 h-5" />
                        {expanded && <span>Products</span>}
                            {expanded && <img className="ml-auto w-3 h-3" src={productsOpen ? up : down} alt="Toggle Dropdown" />}
                        </button>


                   
                    {productsOpen && expanded && (
                        <div className="ml-5 flex flex-col gap-1 mt-1">
                            {productCategories.map(({ label, path }) => {
                                const isActive = location.pathname === path;
                                return (
                                    <button
                                        key={label}
                                        onClick={() => navigate(path)}
                                        className={`text-gray-700 text-sm p-1 rounded-md text-left ${isActive ? 'bg-[#c0d8ff] text-[#4285F4]' : 'text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        {label}
                                    </button>
                                )
                            })}
                        </div>
                    )}
                </div>
            </nav>

            
            <div className="p-4 pb-6 px-2.5 mt-auto transition-all duration-300 ease-in-out">
                <div className="flex flex-col items-start gap-3">
                    <div className={`flex items-center ml-0 gap-2 transition-all duration-300 ${expanded ? 'justify-start' : 'justify-center'}`}>
                        <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center">
                            JD
                        </div>

                        <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'opacity-100 max-w-[200px]' : 'opacity-0 max-w-0'}`}>
                            <div className="text-sm font-medium">John Doe</div>
                            <div className="text-xs text-gray-500">Customer</div>
                        </div>
                    </div>

                    <div className={`flex items-center gap-2 transition-all duration-300 ${expanded ? 'justify-start' : 'justify-center'}`}>
                        <img src={logout} alt="Logout" className="h-[30px]" />
                        <a href="/" className='cursor-pointer'>
                            <p className={`font-semibold text-md transition-all duration-300 ${expanded ? 'opacity-100 max-w-[200px]' : 'opacity-0 max-w-0'}`}>
                                Logout
                            </p>
                        </a>
                    </div>
                </div>
            </div>
        </aside>
    )
}

export default SidebarCustomer
