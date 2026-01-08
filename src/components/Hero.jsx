import React from 'react';
import HeroVector from '../assets/HeroVector.png';
import HeroImg from '../assets/hero-img.png';

const Hero = () => {
    return (
        <section className="relative px-5 md:px-20 py-10 md:py-20 flex flex-col md:flex-row items-center justify-between overflow-hidden">

            {/* Text Content */}
            <div className="md:w-1/2 z-10">
                <h3 className="text-jadoo-orange font-bold font-poppins text-lg md:text-xl uppercase mb-4">
                    Best Destinations around the world
                </h3>
                <h1 className="text-text-dark font-volkhov font-bold text-4xl md:text-6xl leading-tight mb-6">
                    Travel, enjoy and live a new and full life
                </h1>
                <p className="text-text-light font-poppins text-base md:text-lg mb-8 max-w-md leading-relaxed">
                    Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
                </p>

                <div className="flex items-center space-x-6">
                    <button className="bg-jadoo-yellow text-white font-poppins font-medium py-4 px-8 rounded-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1">
                        Find out more
                    </button>
                    <button className="flex items-center space-x-4 text-text-light font-poppins font-medium hover:text-text-dark transition group">
                        <span className="bg-jadoo-orange text-white rounded-full p-4 shadow-lg group-hover:shadow-xl transition flex items-center justify-center">
                            ▶
                        </span>
                        <span className="text-gray-500 group-hover:text-gray-800">Play Demo</span>
                    </button>
                </div>
            </div>

            {/* Image Content */}
            <div className="md:w-1/2 relative mt-16 md:mt-0">
                <div className="w-full relative z-10">
                    <img src={HeroImg} alt="Traveler" className="w-full h-auto object-contain transform scale-110 hover:scale-115 transition duration-500" />
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 -z-10 w-full h-full pointer-events-none flex justify-end">
                <img src={HeroVector} alt="Background Decor" className="h-full object-contain opacity-100" />
            </div>

        </section>
    );
};

export default Hero;
