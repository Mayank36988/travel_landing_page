import React from 'react';
import City1 from '../assets/gallery1.jpeg';
import City2 from '../assets/gallery2.jpeg';
import City3 from '../assets/gallery3.jpeg';
// Used navigation icon from react-icons
import { FaLocationArrow } from 'react-icons/fa';

const Destinations = () => {
    const destinations = [
        { id: 1, city: "Rome, Italy", price: "$5,42k", days: "10 Days Trip", img: City1 },
        { id: 2, city: "London, UK", price: "$4.2k", days: "12 Days Trip", img: City2 },
        { id: 3, city: "Full Europe", price: "$15k", days: "28 Days Trip", img: City3 },
    ];

    return (
        <section className="px-5 md:px-20 py-16 mb-10">
            <div className="text-center mb-16">
                <h3 className="text-text-light font-poppins font-medium text-lg uppercase mb-2">Top Selling</h3>
                <h2 className="text-text-dark font-volkhov font-bold text-4xl md:text-5xl">Top Destinations</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-14 px-4 md:px-0">
                {destinations.map(dest => (
                    <div key={dest.id} className="bg-white rounded-[2rem] shadow-[0_10px_40px_-5px_rgba(0,0,0,0.1)] overflow-hidden hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] transition duration-300 cursor-pointer group pb-8">
                        <div className="h-96 overflow-hidden">
                            <img src={dest.img} alt={dest.city} className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-in-out" />
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-center text-text-light font-poppins font-medium text-lg mb-4">
                                <span className="text-text-dark">{dest.city}</span>
                                <span className="text-text-light">{dest.price}</span>
                            </div>
                            <div className="flex items-center text-text-light font-poppins font-medium">
                                <FaLocationArrow className="mr-3 text-black" /> {dest.days}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Destinations;
