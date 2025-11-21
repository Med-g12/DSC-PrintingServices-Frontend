import React from 'react'
import customerl from '../assets/customerl.png'
import customerll from '../assets/customerll.png'
import customerlll from '../assets/customerlll.png'
import customerVl from '../assets/customerVl.png'

const Testimonials = () => {
  return (
    <div>

        <h1 className="flex justify-center mt-10 mb-10 text-2xl sm:text-3xl md:text-4xl font-bold text-center px-4">What our Customers Say</h1>

        <div>
            <div className="flex gap-4 justify-between pb-8">
                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">“The service was<br/> outstanding! Everything went<br/> smoothly, and I couldn’t be<br/> happier with the results.”</p>
                    <img
                    src={customerl}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>

                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">"Fantastic service from start<br/> to finish! The team was very<br/> helpful and made the whole<br/> process so easy."</p>
                    <img
                    src={customerlll}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>

                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">“Their attention to detail and<br/> commitment to quality truly<br/> stand out. I highly<br/> recommend them!”</p>
                    <img
                    src={customerll}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>

            </div>

            <div className='flex gap-4 justify-between'>
                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">
                    “The service was<br/> outstanding! Everything went<br/> smoothly, and I couldn’t be<br/> happier with the results.”
                    </p>
                    <img
                    src={customerVl}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>

                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">
                    "Fantastic service from start<br/> to finish! The team was very<br/> helpful and made the whole<br/> process so easy."
                    </p>
                    <img
                    src={customerl}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>

                <div className="flex flex-col items-center justify-center w-full max-w-[433px] h-[600px] bg-white shadow-lg rounded-[24px] overflow-hidden">
                    <p className="text-center pb-[90px] text-lg text-[#5A5A5A]">
                    "Their attention to detail and<br/> commitment to quality truly<br/> stand out. I highly<br/> recommend them!"
                    </p>
                    <img
                    src={customerVl}
                    alt="customer1"
                    className="rounded-[100px] h-[175px] w-auto border-4 border-[#FFE100] my-4"
                    />
                    <h2 className="text-center pt-7 text-xl font-bold">Carla T.</h2>
                    <p className="text-center text-sm">Customer</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Testimonials