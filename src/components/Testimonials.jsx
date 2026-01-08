import React from 'react';
import Profile2 from '../assets/profile2.jpeg'; // Mike Taylor (Index 0 in logic)

const Testimonials = () => {
    // Hardcoded for now to match the "clone" request of the visible state
    return (
        <section className="px-5 md:px-20 py-24 flex flex-col md:flex-row justify-between gap-10">
            <div className="md:w-1/2 mb-10 md:mb-0">
                <h3 className="text-text-light font-poppins font-medium text-lg uppercase mb-2">Testimonials</h3>
                <h2 className="text-text-dark font-volkhov font-bold text-4xl md:text-5xl mb-12 capitalize leading-snug">What people say <br /> about Us.</h2>

                <div className="flex space-x-4 mt-16">
                    <div className="w-3 h-3 bg-text-dark rounded-full cursor-pointer"></div>
                    <div className="w-3 h-3 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition"></div>
                    <div className="w-3 h-3 bg-gray-300 rounded-full cursor-pointer hover:bg-gray-400 transition"></div>
                </div>
            </div>

            <div className="md:w-1/2 relative flex justify-center md:block">
                {/* Testimonial Card */}
                <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-[0_30px_60px_-10px_rgba(0,0,0,0.1)] relative z-20 w-full max-w-lg">
                    <div className="w-16 h-16 rounded-full absolute -top-8 -left-8 overflow-hidden border-4 border-white shadow-lg hidden md:block">
                        <img src={Profile2} alt="Mike Taylor" className="w-full h-full object-cover" />
                    </div>

                    {/* Mobile Image */}
                    <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4 md:hidden mx-auto">
                        <img src={Profile2} alt="Mike Taylor" className="w-full h-full object-cover" />
                    </div>

                    <p className="text-text-light font-poppins text-base leading-loose mb-8 font-medium">
                        "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no."
                    </p>
                    <h4 className="font-poppins font-bold text-text-dark text-lg mb-1">Mike taylor</h4>
                    <p className="text-text-light text-sm font-medium">Lahore, Pakistan</p>
                </div>

                {/* Back Card Decor */}
                <div className="bg-white border md:block hidden border-gray-100 p-10 rounded-[2rem] absolute top-12 left-12 w-full max-w-lg -z-10 shadow-lg opacity-40">
                    <div className="h-full w-full"></div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
