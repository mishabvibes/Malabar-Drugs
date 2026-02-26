import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1F2937] text-white pt-16 pb-8 border-t-4 border-[#2ecc71]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <Image
                                src="/img/favicon/favicon.svg"
                                alt="Malabar Drugs Logo"
                                width={48}
                                height={48}
                                className="w-12 h-12 object-contain brightness-0 invert"
                            />
                            <h3 className="text-2xl font-bold text-[#EBF4FC]">
                                Malabar Drugs
                            </h3>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Trusted pharmaceutical wholesale distributor in Mannarkkad, providing genuine medicines to pharmacies and hospitals across Palakkad District.
                        </p>
                        <div className="flex space-x-4">
                            {/* Social icons if any */}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6 text-[#2ecc71] uppercase tracking-wider">
                            Quick Links
                        </h4>
                        <ul className="space-y-3">
                            {["Home", "About Us", "Brands We Distribute", "Product Categories", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                                        className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#0A4275] group-hover:bg-[#2ecc71] transition-colors" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="lg:col-span-2">
                        <h4 className="text-lg font-semibold mb-6 text-[#2ecc71] uppercase tracking-wider">
                            Contact Information
                        </h4>
                        <div className="grid sm:grid-cols-2 gap-6">
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4 text-gray-400">
                                    <MapPin className="w-6 h-6 text-[#0A4275] shrink-0 mt-1" />
                                    <span>
                                        <strong className="block text-white mb-1">Office Address</strong>
                                        13/667 First Floor,
                                        <br />Near Govt Taluk Hospital,
                                        <br />Mannarkkad (PO), Palakkad,
                                        <br />Kerala – 678582
                                    </span>
                                </li>
                            </ul>
                            <ul className="space-y-6">
                                <li className="flex items-start gap-4 text-gray-400">
                                    <Phone className="w-5 h-5 text-[#0A4275] shrink-0 mt-1" />
                                    <span className="flex flex-col">
                                        <strong className="text-white mb-1">Phone Enquiries</strong>
                                        <a href="tel:+919544090558" className="hover:text-white transition-colors">+91 95440 90558</a>
                                    </span>
                                </li>
                                <li className="flex items-start gap-4 text-gray-400">
                                    <Mail className="w-5 h-5 text-[#0A4275] shrink-0 mt-1" />
                                    <span className="flex flex-col">
                                        <strong className="text-white mb-1">Email Us</strong>
                                        <a href="mailto:mkdmalabardrugs@gmail.com" className="hover:text-white transition-colors">mkdmalabardrugs@gmail.com</a>
                                    </span>
                                </li>
                                <li className="flex items-start gap-4 text-gray-400">
                                    <Clock className="w-5 h-5 text-[#0A4275] shrink-0 mt-1" />
                                    <span className="flex flex-col">
                                        <strong className="text-white mb-1">Business Hours</strong>
                                        Mon - Sat: 9:00 AM - 6:00 PM
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Malabar Drugs. All rights reserved.
                    </p>
                    <div className="flex gap-4 text-sm text-gray-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
