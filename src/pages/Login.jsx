import React from 'react'
import navLogo from '../assets/dsclogo.png';
import googleIcon from '../assets/google-icon.svg';

const Login = () => {
    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 h-[95px] border-b border-[#5A5A5A] bg-white/90 backdrop-blur-md">
                <div className="mx-auto h-full px-6 sm:px-10 md:px-[95px] flex items-center justify-between">
                    <div className="flex items-center space-x-6 sm:space-x-10 md:space-x-[58px]">
                        <a href="/" className="cursor-pointer">
                            <img src={navLogo} alt="Logo" className="h-[50px] sm:h-[58px] md:h-[63px] w-auto" />
                        </a>
                    </div>
                    <div >
                        <a href="#" className='pr-5'> Not yet a member?</a>
                        <button onClick={() => navigate("/register")} className="font-bold bg-black text-white px-5 py-3 rounded-[8.93px] cursor-pointer">
                            Register
                        </button>      
                    </div>
                </div>
            </nav>

            <div className="flex items-center justify-center min-h-screen h-[600px] bg-gray-100">
                <div className="flex flex-col items-center  p-8 rounded-lg bg-white shadow-md h-[500px] w-full max-w-md">
                    <h1 className="text-center text-2xl font-bold m-6">Welcome to Stickify</h1>

                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Email"
                            className="w-full px-4 py-3 mt-4 border rounded border-[#BBBBBB]"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 border rounded border-[#BBBBBB]"
                        />
                        <div>
                            <button className="w-full bg-black text-white py-3 rounded-[100px] mt-5 font-bold cursor-pointer">Login</button>
                            <div className="flex items-center justify-center w-full -6">
                                <div className="flex-grow h-px bg-gray-400"></div>
                                <span className="p-4 px-3 text-gray-500 text-sm font-serif">or</span>
                                <div className="flex-grow h-px bg-gray-400"></div>
                            </div>
                            <button className="w-full bg-white text-black py-3 rounded-[100px] flex items-center justify-center space-x-3 border cursor-pointer">
                                <img src={googleIcon} alt="Google" className="h-5 w-5" />
                                <span className="font-medium">Continue with Google</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    );
}

export default Login