import React from 'react';

const Footer = () => {
    return (
        <footer className="px-5 md:px-20 py-10">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-10">
                <div className="col-span-1 md:col-span-2">
                    <h2 className="text-text-dark font-poppins font-bold text-3xl mb-4">Jadoo.</h2>
                    <p className="text-text-light font-poppins text-sm max-w-xs">
                        Book your trip in minute, get full Control for much longer.
                    </p>
                </div>

                <div>
                    <h3 className="font-poppins font-bold text-text-dark text-lg mb-4">Company</h3>
                    <ul className="space-y-2 text-text-light font-poppins">
                        <li>About</li>
                        <li>Careers</li>
                        <li>Mobile</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-poppins font-bold text-text-dark text-lg mb-4">Contact</h3>
                    <ul className="space-y-2 text-text-light font-poppins">
                        <li>Help/FAQ</li>
                        <li>Press</li>
                        <li>Affiliates</li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-poppins font-bold text-text-dark text-lg mb-4">More</h3>
                    <ul className="space-y-2 text-text-light font-poppins">
                        <li>Airlinefees</li>
                        <li>Airline</li>
                        <li>Low fare tips</li>
                    </ul>
                </div>
            </div>

            <div className="text-center pt-8 mt-8">
                <p className="text-text-light font-poppins text-sm">All rights reserved@jadoo.co</p>
            </div>
        </footer>
    );
};

export default Footer;
