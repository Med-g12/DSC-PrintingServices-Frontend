import React from "react";
<<<<<<< HEAD
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function LandingLayout({ children }) {
  return (
    <>
      <Navbar />
        <main>{children}</main>
      <Footer />
    </>
  );
=======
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
>>>>>>> origin/front-end
}
