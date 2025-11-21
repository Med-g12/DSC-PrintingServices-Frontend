import React, { useState, useEffect, useMemo } from 'react';
import edit from '../../assets/edit.svg';
import del from '../../assets/delete.svg';
import EditUserModal from '../../components/EditUser.jsx'; 

const SuperAdminUsers = () => {
    // Sample
    const [employees, setEmployees] = useState([
        {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
            address: '123 Main St, Quezon City',
            role: 'Admin',
            department: 'Operations',
            dob: '1990-05-15',
            gender: 'Male',
            contact: '09171234567',
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
            address: '45 Pine Ave, Makati',
            role: 'Employee',
            department: 'Marketing',
            dob: '1995-09-22',
            gender: 'Female',
            contact: '09982345678',
        },
    ]);

    // sample
    const [customers, setCustomers] = useState([
        {
            id: 101,
            name: 'Carlos Mendoza',
            email: 'carlos.mendoza@gmail.com',
            address: '789 Palm St, Manila',
            dateJoined: '2024-12-10',
            gender: 'Male',
            contact: '09171234567',
        },
        {
            id: 102,
            name: 'Liza Cruz',
            email: 'liza.cruz@yahoo.com',
            address: '12 Orchid Ave, Pasig',
            dateJoined: '2025-01-20',
            gender: 'Female',
            contact: '09987654321',
        },
    ]);

    const [userType, setUserType] = useState('Employees');
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // Placeholder: Fetch data from backend later
    useEffect(() => {
        // TODO: Replace with actual API call:
        // fetch(`/api/${userType.toLowerCase()}`)
        //   .then(res => res.json())
        //   .then(data => userType === 'Employees' ? setEmployees(data) : setCustomers(data));
    }, [userType]);

    const displayedData = useMemo(() => {
        return userType === 'Employees' ? employees : customers;
    }, [userType, employees, customers]);

    // Placeholder delete function
    const handleDelete = (id) => {
        // TODO: Replace with backend DELETE call
        if (userType === 'Employees') {
            setEmployees((prev) => prev.filter((user) => user.id !== id));
        } else {
            setCustomers((prev) => prev.filter((user) => user.id !== id));
        }
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
        setShowModal(true);
    };

    const handleSave = (updatedUser) => {
        // TODO: Replace with backend PUT/PATCH call
        if (userType === 'Employees') {
            setEmployees((prev) =>
                prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
            );
        } else {
            setCustomers((prev) =>
                prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
            );
        }
    };

    return (
        <div className="p-3 bg-white rounded-3xl h-[calc(104.8vh-80px)] shadow-md m-5 flex flex-col">
            <h1 className="text-2xl font-semibold mt-1 mb-5">Users</h1>

            <select
                name="workers"
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg bg-[#F4F4F4] w-31 cursor-pointer"
            >
                <option value="Employees">Employees</option>
                <option value="Customers">Customers</option>
            </select>

            {/* Table container with scroll */}
            <div className="flex flex-col w-full overflow-x-auto overflow-y-auto flex-1 rounded-[12px] border border-[#DCDCDC] mt-2">
                <table className="w-full table-auto border-collapse whitespace-nowrap min-w-max">
                    <thead className="bg-white sticky top-0 z-10">
                        <tr className="text-left">
                            {userType === 'Employees' ? (
                                <>
                                    <th className="px-3 py-2 font-semibold">Name</th>
                                    <th className="px-3 py-2 font-semibold">Email</th>
                                    <th className="px-3 py-2 font-semibold">Address</th>
                                    <th className="px-3 py-2 font-semibold">Roles</th>
                                    <th className="px-3 py-2 font-semibold">Department</th>
                                    <th className="px-3 py-2 font-semibold">Date of Birth</th>
                                    <th className="px-3 py-2 font-semibold">Gender</th>
                                    <th className="px-3 py-2 font-semibold">Contact No.</th>
                                    <th className="px-3 py-2 font-semibold text-center"></th>
                                </>
                            ) : (
                                <>
                                    <th className="px-3 py-2 font-semibold">Name</th>
                                    <th className="px-3 py-2 font-semibold">Email</th>
                                    <th className="px-3 py-2 font-semibold">Address</th>
                                    <th className="px-3 py-2 font-semibold">Date Joined</th>
                                    <th className="px-3 py-2 font-semibold">Gender</th>
                                    <th className="px-3 py-2 font-semibold">Contact No.</th>
                                    <th className="px-3 py-2 font-semibold text-center"></th>
                                </>
                            )}
                        </tr>
                    </thead>

                    <tbody>
                        {displayedData.length > 0 ? (
                            displayedData.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                    {userType === 'Employees' ? (
                                        <>
                                            <td className="px-3 py-2">{user.name}</td>
                                            <td className="px-3 py-2">{user.email}</td>
                                            <td className="px-3 py-2">{user.address}</td>
                                            <td className="px-3 py-2">{user.role}</td>
                                            <td className="px-3 py-2">{user.department}</td>
                                            <td className="px-3 py-2">{user.dob}</td>
                                            <td className="px-3 py-2">{user.gender}</td>
                                            <td className="px-3 py-2">{user.contact}</td>
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-3 py-2">{user.name}</td>
                                            <td className="px-3 py-2">{user.email}</td>
                                            <td className="px-3 py-2">{user.address}</td>
                                            <td className="px-3 py-2">{user.dateJoined}</td>
                                            <td className="px-3 py-2">{user.gender}</td>
                                            <td className="px-3 py-2">{user.contact}</td>
                                        </>
                                    )}
                                    <td className="px-3 py-2 text-center flex justify-center gap-9">
                                        <button
                                            onClick={() => handleEdit(user)}
                                            className="hover:scale-110 transition-transform"
                                        >
                                            <img src={edit} alt="Edit" className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="hover:scale-110 transition-transform"
                                        >
                                            <img src={del} alt="Delete" className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="9"
                                    className="text-center py-4 text-gray-500"
                                >
                                    No {userType.toLowerCase()} found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && selectedUser && (
                <EditUserModal
                    user={selectedUser}
                    onClose={() => setShowModal(false)}
                    onSave={(data) => handleSave(data)}
                />
            )}
        </div>
    );
};

export default SuperAdminUsers;
