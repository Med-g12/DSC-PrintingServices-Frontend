import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function LandingLayout() {
    return (
        <>
            <Navbar />
                <main className="mx-[65px]">
                    <Outlet />
                </main>
            <Footer />
        </>
    );
}
