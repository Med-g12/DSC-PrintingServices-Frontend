import React from 'react'
import footLogo from '../assets/footer-logo.png';

const Footer = () => {
  return (

    <div className="bg-black h-[550px] mt-30 text-white text-md">
        <div className='mx-[95px]'>
            <div className="py-9 pb-16 border-b border-[#333333] flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-start md:items-center text-sm sm:text-base">
                <img src={footLogo} alt="Logo" className="h-[63px] w-auto" />
                <p className='font-bold'>Stickify: DSC Printing Services</p>
                <div className='text-right'>
                    <p className='font-bold'>+63 123 456 7890</p>
                    <p>davaostickercustom@gmail.com</p>
                </div>
            </div>
            <div className="py-9 pb-16 border-b border-[#333333] grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm sm:text-base">
                <div className='font-bold'>
                    <p className='pb-4'>Home</p>
                    <p className='pb-4'>Services</p>
                    <p className='pb-4'>About Us</p>
                    <p>Blogs</p>
                </div>
                <div>
                    <p className='font-bold pb-4'>Open hours</p>
                    <p>Monday - Saturday: 8am - 5pm</p>
                </div>
                <div>
                    <p className='font-bold pb-4'>Address</p>
                    <p>R. castillo st., Agdao, Davao City, PH</p>
                </div>
                <div>
                    <p className='font-bold pb-4'>Follow Us</p>
                    <p className='pb-4'>Facebook</p>
                    <p className='pb-4'>Instagram</p>
                    <p>Tiktok</p>
                </div>
            </div>
            <div className="py-9 pb-16 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-[120px] text-sm sm:text-base">
                <p>© 2025 Davao Sticker Custom. All Rights Reserved.</p>
                <p className='pr-[250px]'>Est. 2021</p>
                <div className='flex gap-5'>
                    <p>Privacy</p>
                    <p>Terms</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer