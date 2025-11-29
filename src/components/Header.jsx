import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    return (
        <nav className="fixed w-full z-50 bg-slate-900/80 backdrop-blur-md">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <a href="#" className="text-2xl font-bold gradient-text">Portfolio</a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex space-x-8">
                    <a href="#home" className="nav-link text-gray-300 hover:text-white">Home</a>
                    <a href="#about" className="nav-link text-gray-300 hover:text-white">About</a>
                    <a href="#skills" className="nav-link text-gray-300 hover:text-white">Skills</a>
                    <a href="#projects" className="nav-link text-gray-300 hover:text-white">Projects</a>
                    <a href="#contact" className="nav-link text-gray-300 hover:text-white">Contact</a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white focus:outline-none"
                    onClick={() => setMobileMenuOpen(true)}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4
12h16M4 18h16"></path>
                    </svg>
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        className="fixed top-0 right-0 h-full w-64 bg-slate-800 z-50 p-6 shadow-lg"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                    >
                        <div className="flex justify-end">
                            <button className="text-white focus:outline-none" onClick={() =>
                                setMobileMenuOpen(false)}>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6
6l12 12"></path>
                                </svg>
                            </button>
                        </div>
                        <div className="flex flex-col space-y-4 mt-8">
                            <a href="#home" className="text-gray-300 hover:text-white py-2" onClick={() =>
                                setMobileMenuOpen(false)}>Home</a>
                            <a href="#about" className="text-gray-300 hover:text-white py-2" onClick={() =>
                                setMobileMenuOpen(false)}>About</a>
                            <a href="#skills" className="text-gray-300 hover:text-white py-2" onClick={() =>
                                setMobileMenuOpen(false)}>Skills</a>
                            <a href="#projects" className="text-gray-300 hover:text-white py-2" onClick={() =>
                                setMobileMenuOpen(false)}>Projects</a>
                            <a href="#contact" className="text-gray-300 hover:text-white py-2" onClick={() =>
                                setMobileMenuOpen(false)}>Contact</a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
export default Header;