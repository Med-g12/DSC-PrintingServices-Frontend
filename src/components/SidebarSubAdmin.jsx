import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import dscLogo from '../assets/dscLogo.png'
import dashboardIcn from '../assets/sidebarAdminsIcons/dashboard.svg'
import logout from '../assets/sidebarAdminsIcons/logout.svg'
import shrink from '../assets/sidebarExpand/shrink.svg'
import expand from '../assets/sidebarExpand/expand.svg'
import offers from '../assets/sidebarAdminsIcons/offers.svg'
import orders from '../assets/sidebarAdminsIcons/orders.svg'
import products from '../assets/sidebarAdminsIcons/products.svg'
import salesIn from '../assets/sidebarAdminsIcons/salesIn.svg'
import inbox from '../assets/sidebarAdminsIcons/inbox.svg'
import users from '../assets/sidebarAdminsIcons/users.svg'


const SidebarSubAdmin = ({ expanded, setExpanded }) => {
    const navigate = useNavigate()
    const location = useLocation()

    const navPages = [
        { label: 'Dashboard', icon: dashboardIcn, path: '/sub-admin-dashboard' },
        { label: 'Inbox', icon: inbox, path: '/sub-admin-inbox' },
        { label: 'Offers', icon: offers, path: '/sub-admin-offers' },
        { label: 'Orders', icon: orders, path: '/sub-admin-orders' },
        { label: 'Products', icon: products, path: '/sub-admin-products' },
        { label: 'Sales Invoices', icon: salesIn, path: '/sub-admin-sales-invoices' },
        { label: 'Promotions', icon: salesIn, path: '/sub-admin-promotions' },
        { label: 'Reports', icon: salesIn, path: '/sub-admin-reports' },
        { label: 'Users', icon: users, path: '/sub-admin-users' },
        { label: 'Account Settings', icon: users, path: '/sub-admin-account-settings' },
    ]

    return (
        <aside
            className={`flex flex-col ml-3 h-screen bg-[#F1F3F7] p-2 transition-all duration-300 ease-in-out ${
                expanded ? 'w-64' : 'w-20'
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
                        className={`transition-all duration-300 object-contain ${
                            expanded ? 'h-[60px]' : 'h-[35px]'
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
                            className={`flex items-center gap-3 w-full p-2 rounded-md text-sm font-medium transition-colors ${
                                isActive ? 'bg-[#c0d8ff]' : 'text-gray-700 hover:bg-gray-200'
                            } ${expanded ? 'justify-start' : 'justify-center'}`}
                        >
                            <img src={icon} alt={label} className="w-5 h-5" />
                            {expanded && <span>{label}</span>}
                        </button>
                    )
                })}
            </nav>

   
            <div className="p-4 pb-6 px-2.5 mt-auto transition-all duration-300 ease-in-out">
                <div className="flex flex-col items-start gap-3">
                    <div className={`flex items-center ml-0 gap-2 transition-all duration-300 ${expanded ? 'justify-start' : 'justify-center'}`}>
                        <div className="w-11 h-11 rounded-full bg-gray-200 flex items-center justify-center">
                            JD
                        </div>

                        <div className={`overflow-hidden transition-all duration-300 ${expanded ? 'opacity-100 max-w-[200px]' : 'opacity-0 max-w-0'}`}>
                            <div className="text-sm font-medium">John Cena</div>
                            <div className="text-xs text-gray-500">Sub Admin</div>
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

export default SidebarSubAdmin
