"use client";

import { MapPin, Phone, MessageCircle } from "lucide-react";

export default function ContactForm() {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Simulate form submission
        alert("Thank you for your enquiry. We will get back to you shortly.");
        (e.target as HTMLFormElement).reset();
    };

    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#2ecc71] font-bold tracking-widest uppercase text-sm mb-4">
                        Get In Touch
                    </h2>
                    <p className="mt-2 text-3xl font-extrabold text-[#0A4275] sm:text-4xl tracking-tight">
                        Ready to Partner with Malabar Drugs?
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info & Map */}
                    <div>
                        <div className="bg-[#EBF4FC] rounded-3xl p-8 mb-8">
                            <h3 className="text-2xl font-bold text-[#0A4275] mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-3 rounded-full text-[#0A4275] shadow-sm mt-1">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <strong className="text-lg text-gray-900 block mb-1">Office Address</strong>
                                        <span className="text-gray-600 font-medium">13/667 First Floor, Near Govt Taluk Hospital, Mannarkkad (PO), Palakkad, Kerala – 678582</span>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-white p-3 rounded-full text-[#0A4275] shadow-sm mt-1">
                                        <Phone className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <strong className="text-lg text-gray-900 block mb-1">Direct Line</strong>
                                        <a href="tel:+919544090558" className="text-gray-600 font-medium hover:text-[#0A4275] transition-colors">+91 95440 90558</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="bg-[#2ecc71] p-3 rounded-full text-white shadow-sm mt-1">
                                        <MessageCircle className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <strong className="text-lg text-gray-900 block mb-1">WhatsApp Fast Enquiry</strong>
                                        <a href="https://wa.me/919544090558" target="_blank" rel="noopener noreferrer" className="text-gray-600 font-medium hover:text-[#2ecc71] transition-colors">Chat With Sales Team</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Embedded Google Map using an iframe. Replace map URL. */}
                        <div className="rounded-3xl overflow-hidden shadow-md h-80 border border-gray-100">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3916.5834932247744!2d76.46239677504506!3d10.99477768916755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTDCsDU5JzQxLjIiTiA3NsKwMjcnNTMuOSJF!5e0!3m2!1sen!2sin!4v1772104304939!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Malabar Drugs Location"
                            />
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-gray-50 relative overflow-hidden">

                        {/* Decorative element */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#0A4275] opacity-[0.03] rounded-full" />

                        <h3 className="text-2xl font-bold text-[#0A4275] mb-2 relative z-10">Request Bulk Order</h3>
                        <p className="text-gray-500 mb-8 font-medium text-sm relative z-10">Fill out this quick form and our wholesale team will get back to you with pricing details.</p>

                        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Your Name/Contact Person</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0A4275] focus:ring-2 focus:ring-[#EBF4FC] outline-none transition-all text-gray-800"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="business" className="block text-sm font-semibold text-gray-700 mb-2">Business Name (Pharmacy/Clinic)</label>
                                    <input
                                        type="text"
                                        id="business"
                                        name="business"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0A4275] focus:ring-2 focus:ring-[#EBF4FC] outline-none transition-all text-gray-800"
                                        placeholder="City Pharmacy"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0A4275] focus:ring-2 focus:ring-[#EBF4FC] outline-none transition-all text-gray-800"
                                    placeholder="+91"
                                />
                            </div>

                            <div>
                                <label htmlFor="requirement" className="block text-sm font-semibold text-gray-700 mb-2">Requirement Details</label>
                                <textarea
                                    id="requirement"
                                    name="requirement"
                                    rows={4}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#0A4275] focus:ring-2 focus:ring-[#EBF4FC] outline-none transition-all text-gray-800"
                                    placeholder="Specify brands, categories, or specific products you are looking for..."
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-[#0A4275] hover:bg-[#08355e] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                            >
                                Send Enquiry
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
