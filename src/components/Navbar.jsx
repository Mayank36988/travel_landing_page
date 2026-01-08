import React, { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="absolute w-full z-10 p-5 md:px-20 md:py-8 flex justify-between items-center bg-transparent">
            <div className="logo cursor-pointer text-text-dark font-bold text-2xl font-poppins">
                {/* Placeholder for Logo if no image */}
                Jadoo
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
                <button onClick={() => setIsOpen(!isOpen)} className="text-text-dark focus:outline-none">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                    </svg>
                </button>
            </div>

            {/* Desktop Menu */}
            <ul className="hidden md:flex space-x-10 items-center font-medium font-poppins text-text-dark text-sm">
                <li className="cursor-pointer hover:text-jadoo-orange">Destinations</li>
                <li className="cursor-pointer hover:text-jadoo-orange">Hotels</li>
                <li className="cursor-pointer hover:text-jadoo-orange">Flights</li>
                <li className="cursor-pointer hover:text-jadoo-orange">Bookings</li>
                <li className="cursor-pointer hover:text-jadoo-orange">Login</li>
                <li>
                    <button className="border border-text-dark rounded-md px-4 py-1 hover:bg-jadoo-orange hover:text-white hover:border-transparent transition">Sign up</button>
                </li>
                <li className="cursor-pointer">
                    EN <span className="text-xs">▼</span>
                </li>
            </ul>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <ul className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col items-center space-y-4 py-4 md:hidden font-poppins text-text-dark">
                    <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Destinations</li>
                    <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Hotels</li>
                    <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Flights</li>
                    <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Bookings</li>
                    <li className="cursor-pointer" onClick={() => setIsOpen(false)}>Login</li>
                    <li>
                        <button className="border border-text-dark rounded-md px-4 py-1">Sign up</button>
                    </li>
                </ul>
            )}
        </nav>
    );
};

export default Navbar;
