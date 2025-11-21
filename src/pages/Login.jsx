import React, { useState, useMemo } from 'react';
import googleIcon from '../assets/google-icon.svg';
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [warning, setWarning] = useState('');

    // Temporary users
    const mockUsers = useMemo(() => [
        { email: "customer@test.com", password: "123456", role: "customer" },
        { email: "subadmin@test.com", password: "123456", role: "sub-admin" },
        { email: "superadmin@test.com", password: "123456", role: "super-admin" },
    ], []);

    // Dashboard routing based on role
    const redirectByRole = (role) => {
        switch (role) {
            case "customer":
                navigate("/customer-dashboard");
                break;
            case "sub-admin":
                navigate("/sub-admin-dashboard");
                break;
            case "super-admin":
                navigate("/super-admin-dashboard");
                break;
            default:
                break;
        }
    };

    const handleLogin = () => {
        if (!email || !password) {
            setWarning("⚠ Please fill in both email and password.");
            setTimeout(() => setWarning(""), 500);
            return;
        }

        // TODO: Replace this with API call to /login
        const account = mockUsers.find(
            (u) => u.email === email && u.password === password
        );

        if (!account) {
            setWarning("⚠ Invalid email or password.");
            setTimeout(() => setWarning(""), 1000);
            return;
        }

        // TODO: Save token from backend
        // localStorage.setItem("token", response.token)

        redirectByRole(account.role);
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="relative flex flex-col items-center p-8 rounded-lg bg-white shadow-md h-[500px] w-full max-w-md">
                <h1 className="text-center text-2xl font-bold m-6">Welcome to Stickify</h1>

                {warning && (
                    <div className="absolute top-[130px] left-0 right-0 flex justify-center">
                        <p className="text-red-500 text-sm font-medium bg-opacity-80 px-3 py-1 rounded-md pt-30">
                            {warning}
                        </p>
                    </div>
                )}

                <div className="space-y-4 w-full">
                    <input
                        type="text"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 mt-4 border rounded border-[#BBBBBB] focus:outline-none focus:ring-2 focus:ring-black"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-4 py-3 border rounded border-[#BBBBBB] focus:outline-none focus:ring-2 focus:ring-black"
                    />

                    <button
                        onClick={handleLogin}
                        className="w-full bg-black text-white py-3 rounded-[100px] mt-10 font-bold cursor-pointer hover:bg-gray-800 transition"
                    >
                        Login
                    </button>

                    <div className="flex items-center justify-center my-2">
                        <div className="flex-grow h-px bg-gray-400"></div>
                        <span className="p-4 px-3 text-gray-500 text-sm font-serif">or</span>
                        <div className="flex-grow h-px bg-gray-400"></div>
                    </div>

                    <button
                        className="w-full bg-white text-black py-3 rounded-[100px] flex items-center justify-center space-x-3 border cursor-pointer hover:bg-gray-100 transition"
                    >
                        <img src={googleIcon} alt="Google" className="h-5 w-5" />
                        <span className="font-medium">Continue with Google</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;

