import React from 'react';
import BookingImage1 from '../assets/bookingImage1.jpeg';
// Icons
import { FaLeaf, FaMap, FaPaperPlane } from 'react-icons/fa';
import { BsBuilding } from 'react-icons/bs';

const BookTrip = () => {
    return (
        <section className="px-5 md:px-20 py-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="md:w-1/2">
                <h3 className="text-text-light font-poppins font-medium text-lg uppercase mb-4">Easy and Fast</h3>
                <h2 className="text-text-dark font-volkhov font-bold text-4xl md:text-5xl mb-12 capitalize leading-snug">Book your next trip <br /> in 3 easy steps</h2>

                <div className="space-y-8">
                    <div className="flex items-center space-x-6">
                        <div className="min-w-[48px] h-12 bg-jadoo-yellow rounded-[13px] flex items-center justify-center text-white text-xl">
                            <span className="text-sm font-bold">I</span> {/* Icon Placeholder */}
                        </div>
                        <div>
                            <h4 className="text-text-text-dark font-poppins font-bold text-base mb-1">Choose Destination</h4>
                            <p className="text-text-light font-poppins text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="min-w-[48px] h-12 bg-jadoo-orange rounded-[13px] flex items-center justify-center text-white text-xl">
                            <span className="text-sm font-bold">II</span> {/* Icon Placeholder */}
                        </div>
                        <div>
                            <h4 className="text-text-text-dark font-poppins font-bold text-base mb-1">Make Payment</h4>
                            <p className="text-text-light font-poppins text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="min-w-[48px] h-12 bg-[#006380] rounded-[13px] flex items-center justify-center text-white text-xl">
                            <span className="text-sm font-bold">III</span> {/* Icon Placeholder */}
                        </div>
                        <div>
                            <h4 className="text-text-text-dark font-poppins font-bold text-base mb-1">Reach Airport on Selected Date</h4>
                            <p className="text-text-light font-poppins text-sm leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Cards */}
            <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative">
                {/* Decorative Blur */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400 opacity-30 blur-[100px] -z-10 rounded-full"></div>

                <div className="p-6 bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] w-80 relative z-10">
                    <div className="h-40 rounded-3xl mb-6 overflow-hidden">
                        <img src={BookingImage1} alt="Greece" className="w-full h-full object-cover" />
                    </div>
                    <h4 className="font-poppins font-bold text-text-dark text-lg mb-2">Trip To Greece</h4>
                    <p className="text-text-light font-medium text-sm mb-6 flex items-center">
                        <span className="mr-2 text-gray-400">14-29 June</span>
                        <span className="mx-2 text-gray-300">|</span>
                        <span className="text-gray-400">by Robbin joseph</span>
                    </p>

                    <div className="flex space-x-4 mb-8">
                        <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition"> <FaLeaf /> </div>
                        <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition"> <FaMap /> </div>
                        <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200 transition"> <FaPaperPlane /> </div>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center space-x-3 text-text-light text-sm font-medium">
                            <BsBuilding className="text-lg" />
                            <span>24 people going</span>
                        </div>
                        <span className="text-xl text-indigo-500">♡</span>
                    </div>

                    {/* Floating Start Card */}
                    <div className="absolute -bottom-16 -right-16 bg-white p-4 rounded-2xl shadow-xl flex items-start gap-3 w-64 z-20 hidden md:flex">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-red-100">
                            {/* Usually a small generic image or mosque icon */}
                            <img src={BookingImage1} alt="Rome" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <span className="text-gray-400 text-sm block mb-1">Ongoing</span>
                            <h5 className="font-poppins font-bold text-text-dark text-base mb-2">Trip to Rome</h5>
                            <p className="text-text-dark text-sm mb-1"><span className="text-purple-500 font-bold">40%</span> completed</p>
                            <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-purple-500 h-full w-[40%]"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookTrip;
