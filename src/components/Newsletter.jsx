import React from 'react';

const Newsletter = () => {
    return (
        <section className="px-5 md:px-20 py-20 relative">
            <div className="bg-indigo-50/50 rounded-tl-[8rem] rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-text-light font-poppins font-semibold text-2xl md:text-3xl leading-snug mb-10 text-text-dark">
                        Subscribe to get information, latest news and other interesting offers about Jadoo
                    </h2>

                    <div className="flex flex-col md:flex-row items-center gap-4 justify-center">
                        <div className="bg-white px-6 py-4 rounded-xl flex items-center shadow-sm w-full md:w-96">
                            <span className="text-gray-400 mr-3">✉️</span>
                            <input type="email" placeholder="Your email" className="bg-transparent border-none outline-none w-full text-text-light placeholder-text-light/50" />
                        </div>
                        <button className="bg-jadoo-orange text-white font-poppins font-medium px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition w-full md:w-auto">
                            Subscribe
                        </button>
                    </div>
                </div>
                {/* Decorative circles would go here */}
            </div>
        </section>
    );
};

export default Newsletter;
