import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useDebounce } from "react-use";

// Layouts
import LandingLayout from "./layouts/LandingLayout";
import CustomerDBLayout from "./layouts/CustomerDBLayout";
import SubAdminDBLayout from "./layouts/SubAdminDBLayout.jsx";
import SuperAdminDBLayout from "./layouts/SuperAdminDBLayout.jsx";
import LoginLayout from "./layouts/LoginLayout.jsx";
import LoginNavBar from "./components/LoginNavBar.jsx";

// Landing pages
import LandingPage from "./pages/LandingPage";
import StickerLP from "./pages/LPServices/Sticker.jsx";
import DecalnWrapLP from "./pages/LPServices/DecalnWrap.jsx";
import SignageLP from "./pages/LPServices/Signage.jsx";
import GraphicServicesLP from "./pages/LPServices/GraphicServices.jsx";
import GiveawaysLP from "./pages/LPServices/Giveaways.jsx";
import AboutUs from "./pages/AboutUs.jsx";

// Auth pages
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

// Customer pages
import CustomerDashboard from "./pages/customer/CustomerDashboard.jsx";
import CustomerInbox from "./pages/customer/CustomerInbox.jsx";
import CustomerCart from "./pages/customer/CustomerCart.jsx";
import CustomerOrders from "./pages/customer/CustomerOrders.jsx";
import Sticker from "./pages/customer/products/Sticker.jsx";
import DecalnWrap from "./pages/customer/products/DecalnWrap.jsx";
import Signage from "./pages/customer/products/Signage.jsx";
import GraphicServices from "./pages/customer/products/GraphicServices.jsx";
import Giveaways from "./pages/customer/products/Giveaways.jsx";

// SubAdmin pages
import SubAdminDashboard from "./pages/subAdmin/SubAdminDashboard.jsx";
import SubAdminInbox from "./pages/subAdmin/SubAdminInbox.jsx";
import SubAdminOffers from "./pages/subAdmin/SubAdminOffers.jsx";
import SubAdminOrders from "./pages/subAdmin/SubAdminOrders.jsx";
import SubAdminProducts from "./pages/subAdmin/SubAdminProducts.jsx";
import SubAdminSalesInvoice from "./pages/subAdmin/SubAdminSalesInvoice.jsx";
import SubAdminPromotions from "./pages/subAdmin/SubAdminPromotions.jsx";
import SubAdminReports from "./pages/subAdmin/SubAdminReports.jsx";
import SubAdminUsers from "./pages/subAdmin/SubAdminUsers.jsx";
import SubAdminAccountSettings from "./pages/subAdmin/SubAdminAccountSettings.jsx";

// SuperAdmin pages
import SuperAdminDashboard from "./pages/superAdmin/SuperAdminDashboard.jsx";
import SuperAdminOffers from "./pages/superAdmin/SuperAdminOffers.jsx";
import SuperAdminOrders from "./pages/superAdmin/SuperAdminOrders.jsx";
import SuperAdminProducts from "./pages/superAdmin/SuperAdminProducts.jsx";
import SuperAdminSalesInvoice from "./pages/superAdmin/SuperAdminSalesInvoice.jsx";
import SuperAdminUsers from "./pages/superAdmin/SuperAdminUsers.jsx";

const AppContent = () => {
    const [searchText, setSearchText] = useState('');
    const [debouncedSearchText, setDebouncedSearchText] = useState('');
    const location = useLocation();

    useDebounce(() => {
        setDebouncedSearchText(searchText);
    }, 500, [searchText]);

    const showLoginNavBar = location.pathname === "/login" || location.pathname === "/register";

    return (
        <>
            {showLoginNavBar && <LoginNavBar />}

            <Routes>
                <Route element={<LandingLayout />}>
                    <Route path="/" element={<LandingPage searchText={searchText} setSearchText={setSearchText} debouncedSearchText={debouncedSearchText} />} />
                    <Route path="/services/sticker" element={<StickerLP />} />
                    <Route path="/services/decal-wrap" element={<DecalnWrapLP />} />
                    <Route path="/services/signage" element={<SignageLP />} />
                    <Route path="/services/graphic-services" element={<GraphicServicesLP />} />
                    <Route path="/services/giveaways" element={<GiveawaysLP />} />
                    <Route path="/about-us" element={<AboutUs />} />
                </Route>

                <Route element={<LoginLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

                <Route element={<CustomerDBLayout />}>
                    <Route path="/customer-dashboard" element={<CustomerDashboard />} />
                    <Route path="/customer-inbox" element={<CustomerInbox />} />
                    <Route path="/customer-cart" element={<CustomerCart />} />
                    <Route path="/customer-orders" element={<CustomerOrders />} />
                    <Route path="/products/sticker" element={<Sticker />} />
                    <Route path="/products/decal-wrap" element={<DecalnWrap />} />
                    <Route path="/products/signage" element={<Signage />} />
                    <Route path="/products/graphic-services" element={<GraphicServices />} />
                    <Route path="/products/giveaways" element={<Giveaways />} />
                </Route>

                <Route element={<SuperAdminDBLayout />}>
                    <Route path="/super-admin-dashboard" element={<SuperAdminDashboard />} />
                    <Route path="/super-admin-offers" element={<SuperAdminOffers />} />
                    <Route path="/super-admin-orders" element={<SuperAdminOrders />} />
                    <Route path="/super-admin-products" element={<SuperAdminProducts />} />
                    <Route path="/super-admin-sales-invoices" element={<SuperAdminSalesInvoice />} />
                    <Route path="/super-admin-users" element={<SuperAdminUsers />} />
                </Route>

                <Route element={<SubAdminDBLayout />}>
                    <Route path="/sub-admin-dashboard" element={<SubAdminDashboard />} />
                    <Route path="/sub-admin-offers" element={<SubAdminOffers />} />
                    <Route path="/sub-admin-inbox" element={<SubAdminInbox />} />
                    <Route path="/sub-admin-orders" element={<SubAdminOrders />} />
                    <Route path="/sub-admin-products" element={<SubAdminProducts />} />
                    <Route path="/sub-admin-sales-invoices" element={<SubAdminSalesInvoice />} />
                    <Route path="/sub-admin-promotions" element={<SubAdminPromotions />} />
                    <Route path="/sub-admin-reports" element={<SubAdminReports />} />
                    <Route path="/sub-admin-users" element={<SubAdminUsers />} />
                    <Route path="/sub-admin-account-settings" element={<SubAdminAccountSettings />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    );
};

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
