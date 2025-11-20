import React, { useState } from "react";
import SidebarCustomer from "../components/SidebarCustomer";
import { Outlet } from "react-router-dom";

export default function CustomerDBLayout() {
    const [expanded, setExpanded] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);

    return (
        <div className="flex bg-[#F1F3F7] h-screen overflow-hidden">
            <SidebarCustomer
                expanded={expanded}
                setExpanded={setExpanded}
                setSelectedCategory={setSelectedCategory}
            />

            <main className="flex-1 overflow-y-auto transition-all duration-300 ">
                <Outlet context={{ selectedCategory }} />
            </main>
        </div>
    );
}
