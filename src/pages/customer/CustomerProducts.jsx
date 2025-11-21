import { Outlet } from "react-router-dom";

const CustomerProducts = () => {
    return (
        <div className="p-5">
            <h2 className="text-xl font-bold mb-4">Our Products</h2>
            <Outlet />
        </div>
    );
};

export default CustomerProducts;
