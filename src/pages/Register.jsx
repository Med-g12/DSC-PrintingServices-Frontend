import React, { useState, useMemo } from 'react';
import backIcon from '../assets/backIcon.svg';
import nextIcon from '../assets/nextIcon.svg';
import PersonalDetails from '../components/PersonalDetails.jsx';
import AccountSetup from '../components/AccountSetup.jsx';
import ReviewYourAccount from '../components/ReviewYourAccount.jsx';
import success from '../assets/success.svg';
import x from '../assets/x.svg';
import { useNavigate } from "react-router-dom";

const Register = () => {

    // Temporary Form Template (simulating API structure)
 
    const formTemplate = useMemo(() => ({
        fName: '',
        lName: '',
        mName: '',
        dob: '',
        mobileNo: '',
        street: '',
        barangay: '',
        block: '',
        lot: '',
        city: '',
        province: '',
        zipC: '',
        country: '',
        email: '',
        uName: '',
        password: '',
        cPassword: '',
    }), []);

    // Set local form state using the template
    const [formData, setFormData] = useState(formTemplate);

    const [step, setStep] = useState(1);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    // -------------------------------------------------------------
    // Handle frontend field changes (will be replaced by API mutation)
    // -------------------------------------------------------------
    const handleChange = (e) => {
        const { name, value } = e.target;

        // TODO: sendUpdateToBackend(name, value);
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // -------------------------------------------------------------
    // Placeholder: Where form submission API will go
    // -------------------------------------------------------------
    const handleSubmitToBackend = async () => {
        /*
            TODO: Replace with actual registration API POST call
            await api.register(formData)
                .then(...)
                .catch(...)
        */
        setShowModal(true);
    };

    const handleNext = () => {
        let requiredFields = [];

        if (step === 1) {
            requiredFields = [
                'fName', 'lName', 'dob', 'mobileNo',
                'street', 'barangay', 'block', 'lot',
                'city', 'province', 'zipC', 'country'
            ];
        } else if (step === 2) {
            requiredFields = ['uName', 'password', 'cPassword'];
        }

        const emptyFields = requiredFields.filter(field => !formData[field]?.trim());
        if (emptyFields.length > 0) {
            alert('Please fill in all required fields before proceeding.');
            return;
        }

        if (step < 3) {
            setStep(step + 1);
        } else {
            handleSubmitToBackend(); // backend-ready
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <PersonalDetails
                        formData={formData}
                        onChange={handleChange}
                    />
                );
            case 2:
                return (
                    <AccountSetup
                        formData={formData}
                        onChange={handleChange}
                    />
                );
            case 3:
                return (
                    <ReviewYourAccount
                        formData={formData}
                    />
                );
            default:
                return null;
        }
    };

    const handleLogin = () => navigate('/customer-dashboard');

    return (
        <div className="flex flex-col">
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center bg-black/70 justify-center">
                    <div className="flex flex-col items-center bg-white rounded-[10px] shadow-lg max-w-[450px] w-full relative py-20">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 cursor-pointer"
                        >
                            <img src={x} alt="" />
                        </button>

                        <div className="flex flex-col gap-20 items-center">
                            <div className="flex gap-3 justify-center">
                                <h2 className="text-xl font-bold mb-4 text-[25px]">
                                    Registration Successful!
                                </h2>
                                <img src={success} alt="" className="h-7 w-auto flex mt-1" />
                            </div>

                            <button
                                onClick={handleLogin}
                                className="cursor-pointer bg-[#00B731] hover:bg-green-600 text-white p-2 px-5 w-45 rounded-[7px] font-semibold"
                            >
                                Login to Stickify
                            </button>
                        </div>
                    </div>
                </div>
            )}


            <div className="text-center mt-30 mb-5">
                <h1 className="text-2xl font-bold">Let's get you started</h1>
                <p className="text-gray-600">Enter the details to get going</p>
            </div>

            <div className="flex items-center justify-center space-x-2.5">
                <div className="flex items-center space-x-2">
                    <div className={`flex items-center justify-center w-6 h-6 border-2 p-3 rounded-full font-medium ${step >= 1 ? 'border-[#413491] text-black' : 'border-gray-400 text-gray-400'}`}>1</div>
                    <p className={`text-sm font-semibold ${step >= 1 ? 'text-[#413491]' : 'text-gray-400'}`}>Personal Details</p>
                </div>

                <div className="flex items-center space-x-2">
                    <div className={`w-32 h-[2px] ${step >= 2 ? 'bg-[#413491]' : 'bg-gray-400'}`}></div>
                    <div className={`flex items-center justify-center w-6 h-6 border-2 p-3 rounded-full font-medium ${step >= 2 ? 'border-[#413491] text-black' : 'border-gray-400 text-gray-400'}`}>2</div>
                    <p className={`text-sm font-semibold ${step >= 2 ? 'text-[#413491]' : 'text-gray-400'}`}>Account Setup</p>
                </div>

                <div className="flex items-center space-x-2">
                    <div className={`w-32 h-[2px] ${step === 3 ? 'bg-[#413491]' : 'bg-gray-400'}`}></div>
                    <div className={`flex items-center justify-center w-6 h-6 border-2 p-3 rounded-full font-medium ${step === 3 ? 'border-[#413491] text-black' : 'border-gray-400 text-gray-400'}`}>3</div>
                    <p className={`text-sm font-semibold ${step === 3 ? 'text-[#413491]' : 'text-gray-400'}`}>Review your account</p>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center py-10 bg-gray-100">
                {renderStep()}

                <div className="flex justify-between mt-9 w-full max-w-[1020px]">
                    <button
                        onClick={handleBack}
                        className="flex items-center gap-2 text-white font-semibold bg-black p-2.5 px-5 rounded-[8px] cursor-pointer"
                        disabled={step === 1}
                    >
                        <img src={backIcon} alt="Back" className="w-5 h-5" />Back
                    </button>

                    <button
                        onClick={handleNext}
                        className="flex items-center gap-2 text-white font-semibold bg-black p-2.5 px-5 rounded-[8px] cursor-pointer"
                    >
                        {step === 3 ? 'Finish' : 'Next'}
                        <img src={nextIcon} alt="Next" className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Register;
