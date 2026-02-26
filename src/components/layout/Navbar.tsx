"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "#about" },
        { name: "Brands", href: "#brands" },
        { name: "Products", href: "#products" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#EBF4FC] shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20">
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-3">
                            <Image
                                src="/img/favicon/favicon.svg"
                                alt="Malabar Drugs Logo"
                                width={40}
                                height={40}
                                className="w-10 h-10 object-contain"
                            />
                            <div className="flex flex-col">
                                <span className="font-bold text-xl md:text-2xl text-[#0A4275] leading-none">
                                    Malabar Drugs
                                </span>
                                <span className="text-[10px] md:text-xs text-[#2ecc71] font-medium mt-1 uppercase tracking-wider">
                                    Wholesale Distributor
                                </span>
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-600 hover:text-[#0A4275] font-medium transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+919544090558"
                            className="inline-flex items-center gap-2 bg-[#0A4275] text-white px-5 py-2.5 rounded-full font-medium hover:bg-[#0A4275]/90 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
                        >
                            <Phone className="w-4 h-4" />
                            <span>Call Now</span>
                        </a>
                    </div>

                    <div className="flex items-center md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-gray-600 hover:text-[#0A4275] focus:outline-none p-2"
                            aria-label="Toggle Navigation"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-100 absolute w-full left-0">
                    <div className="px-4 pt-2 pb-6 space-y-2 shadow-lg">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-[#0A4275] hover:bg-[#EBF4FC]/50 rounded-lg transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a
                            href="tel:+919544090558"
                            className="mt-4 flex items-center justify-center gap-2 w-full bg-[#0A4275] text-white px-5 py-3 rounded-xl font-medium shadow-md"
                        >
                            <Phone className="w-5 h-5" />
                            <span>Call Now</span>
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
