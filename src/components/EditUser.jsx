import React, { useMemo } from 'react';
import pfp from '../assets/pfp.jpg';

const EditUserModal = ({ onClose, onSave, user }) => {

    const formData = useMemo(() => {
        const [firstName = '', lastName = ''] = user?.name?.split(' ') || [];
        const username = user?.email ? user.email.split('@')[0] : 'N/A';
        return {
            firstName,
            lastName,
            email: user?.email || 'N/A',
            username,
            profilePhoto: user?.profilePhoto || '',
        };
    }, [user]);

    const handleSave = () => {
        // TODO: Integrate PUT/PATCH API call to update user info
        onSave(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/70 bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-fit min-h-[463px] relative">
                <h2 className="text-lg font-semibold mb-4">User Profile</h2>

         
                <div className="mb-5 flex gap-5">
                    <label className="block text-sm font-medium mb-1">Name</label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            disabled
                            className="w-60 border border-[#CCCCCC] rounded-lg px-3 py-2   cursor-not-allowed"
                        />
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            disabled
                            className="w-60 border border-[#CCCCCC] rounded-lg px-3 py-2   cursor-not-allowed"
                        />
                    </div>
                </div>

               
                <div className="flex gap-5 border-gray-200 border-t pt-5 mb-5">
                    <label className="block text-sm  font-medium mb-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        disabled
                        className="w-full border border-[#CCCCCC] rounded-lg px-3 py-2  cursor-not-allowed"
                    />
                </div>

                <div className="flex gap-5 border-gray-200 border-t pt-5 mb-5">
                    <label className="block text-sm border-gray-200 font-medium ">Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        disabled
                        className="w-full border border-[#CCCCCC] rounded-lg px-3 py-2  cursor-not-allowed"
                    />
                </div>

        
                <div className=" flex mb-5 border-t border-gray-200 pt-5 gap-5">
                    <label className="block text-sm font-medium mb-2">Profile photo</label>
                    <input
                        id="profilePhoto"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        // TODO: Handle file upload and API update here
                    />
                    {formData.profilePhoto ? (
                        <img
                            src={formData.profilePhoto}
                            alt="Profile"
                            className="w-20 h-20 rounded-full object-cover"
                        />
                    ) : (
                        <img src={pfp} alt="" className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center"/>
                    )}
                    <label
                        htmlFor="profilePhoto"
                        className="bg-gray-100 border border-[#DCDCDC] font-semibold px-3 h-fit py-2 rounded-md text-sm cursor-pointer hover:bg-gray-200 mb-3"
                    >
                        Click to replace
                    </label>
                </div>

  
                <div className="border-t border-gray-200 mt-4 pt-4 font-semibold flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-1.5 rounded-lg border border-[#DCDCDC] text-red-500 bg-[#F4F4F4] hover:bg-gray-50"
                    >
                        Close
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-1.5 rounded-lg bg-black text-white hover:bg-gray-800"
                    >
                        Save changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditUserModal;
