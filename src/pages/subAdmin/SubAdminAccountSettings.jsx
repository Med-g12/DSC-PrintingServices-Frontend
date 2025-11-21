import React from 'react'

const SubAdminAccountSettings = () => {
    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5">
            <div className="w-full font-bold text-lg mb-3">
                <p>Account Settings</p>
            </div>
            <div className='border border-gray-300 h-fit rounded-lg px-6 py-4 mb-8 ml-3'>
                <h1 className=' mb-5 font-semibold'>Personal Information</h1>
                <div className='w-fit mb-9'>
                    <div className='flex gap-3 mb-3'>
                        <div>
                            <p className='text-[13px] text-gray-700 font-semibold'>Full Name</p>
                            <input type="text" className='border border-gray-300 rounded-lg w-70 p-1 text-sm bg-gray-50' />
                        </div>
                        <div>
                            <p className='text-[13px] text-gray-700 font-semibold'>Contact Number</p>
                            <input type="text" className='border border-gray-300 rounded-lg w-70 p-1 text-sm bg-gray-50' />
                        </div>

                    </div>
                    <p className='text-[13px] text-gray-700 font-semibold'>Email Address</p>
                    <input type="text" className='border w-full border-gray-300 rounded-lg p-1 text-sm bg-gray-50' />
                </div>
            </div>
            <div className='border border-gray-300 h-fit rounded-lg px-6 py-4 ml-3'>
                <h1 className=' mb-5 font-semibold'>Change Password</h1>
                <div className='w-fit mb-9'>
                    <p className='text-[13px] text-gray-700 font-semibold'>Current Password</p>
                    <input type="text" className='border border-gray-300 rounded-lg p-1 w-full text-sm bg-gray-50 mb-3' />
                    <div className='flex gap-3'>
                        <div>
                            <p className='text-[13px] text-gray-700 font-semibold'>New Password</p>
                            <input type="text" className='border border-gray-300 rounded-lg w-70 p-1 text-sm bg-gray-50' />
                        </div>
                        <div>
                            <p className='text-[13px] text-gray-700 font-semibold'>Confirm New Password</p>
                            <input type="text" className='border w-70 border-gray-300 w-70 rounded-lg p-1 text-sm bg-gray-50' />
                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default SubAdminAccountSettings