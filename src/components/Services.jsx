import React from 'react';
import Icon1 from '../assets/icon1.png';
import Icon2 from '../assets/icon2.png';
import Icon3 from '../assets/icon3.png';
import Icon4 from '../assets/icon4.png';
import PlusGroup from '../assets/plusGroup.png';

const Services = () => {
    const services = [
        { id: 1, img: Icon1, title: "Calculated Weather", desc: "Built Wicket longer admire do barton vanity itself do in it." },
        { id: 2, img: Icon2, title: "Best Flights", desc: "Engrossed listening. Park gate sell they west hard for the." },
        { id: 3, img: Icon3, title: "Local Events", desc: "Barton vanity itself do in it. Preferred to men it engrossed listening." },
        { id: 4, img: Icon4, title: "Customization", desc: "We deliver outsourced aviation services for military customers." },
    ];

    return (
        <section className="px-5 md:px-20 py-24 text-center relative">
            {/* Decor */}
            <div className="absolute top-0 right-10 opacity-80 pointer-events-none hidden md:block">
                <img src={PlusGroup} alt="Decor" className="w-24" />
            </div>

            <h3 className="text-text-light font-poppins font-medium text-lg uppercase mb-2 tracking-wider">Category</h3>
            <h2 className="text-text-dark font-volkhov font-bold text-4xl md:text-5xl mb-16">We Offer Best Services</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                {services.map((item) => (
                    <div key={item.id} className="p-10 rounded-[2.5rem] hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] transition duration-300 bg-white group cursor-pointer relative z-10 flex flex-col items-center">
                        <div className="h-24 mb-6 flex items-center justify-center relative">
                            <img src={item.img} alt={item.title} className="max-h-full w-auto relative z-10" />
                            {/* Orange blob under icon on hover could go here */}
                        </div>
                        <h4 className="text-text-dark font-poppins font-semibold text-xl mb-4">{item.title}</h4>
                        <p className="text-text-light font-poppins text-base leading-relaxed px-2 font-medium">
                            {item.desc}
                        </p>
                        {/* Hover effect decor */}
                        <div className="absolute bottom-0 left-0 -z-10 w-24 h-24 bg-jadoo-orange rounded-tl-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-br-[2.5rem] transform translate-x-[-10px] translate-y-[10px]"></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
