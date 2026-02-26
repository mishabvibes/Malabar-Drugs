import Link from "next/link";
import { ArrowRight, MessageCircle, ShoppingBag } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#EBF4FC] via-white to-[#EBF4FC] py-24 sm:py-32 lg:pb-40">
            {/* Decorative background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] md:w-[150%] h-[150%] bg-[#0A4275] blur-[100px] opacity-[0.03] rounded-full pointer-events-none" />
            <div className="absolute top-20 right-20 w-72 h-72 bg-[#2ecc71] blur-[80px] opacity-[0.05] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0A4275] tracking-tight mb-8">
                    Trusted Pharmaceutical <br className="hidden sm:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0A4275] to-[#2ecc71]">
                        Wholesale Distributor
                    </span>
                    <br className="hidden sm:block" /> in Mannarkkad
                </h1>

                <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed mb-12">
                    Your reliable partner for genuine company-sourced medicines. We ensure fast local delivery and competitive pricing for pharmacies, hospitals, and clinics across Palakkad District.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <a
                        href="tel:+919544090558"
                        className="flex items-center gap-2 px-8 py-4 w-full sm:w-auto text-base font-semibold text-white bg-[#0A4275] hover:bg-[#08355e] rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 group"
                    >
                        Call Now
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </a>

                    <a
                        href="https://wa.me/919544090558"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto text-base font-semibold text-white bg-[#2ecc71] hover:bg-[#27ae60] rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
                    >
                        <MessageCircle className="w-5 h-5" />
                        WhatsApp Enquiry
                    </a>

                    <Link
                        href="#contact"
                        className="flex items-center justify-center gap-2 px-8 py-4 w-full sm:w-auto text-base font-semibold text-[#0A4275] bg-white border-2 border-[#EBF4FC] hover:border-[#0A4275]/20 rounded-xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1"
                    >
                        <ShoppingBag className="w-5 h-5" />
                        Request Bulk Order
                    </Link>
                </div>

                <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-x divide-gray-200/50 max-w-4xl mx-auto">
                    {[
                        { value: "100%", label: "Genuine Products" },
                        { value: "24-48h", label: "Fast Delivery" },
                        { value: "B2B Only", label: "Wholesale Sourcing" },
                        { value: "Palakkad", label: "Core Service Area" },
                    ].map((stat) => (
                        <div key={stat.label} className="flex flex-col p-4 bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm">
                            <dt className="text-3xl font-bold text-[#0A4275] mb-2">{stat.value}</dt>
                            <dd className="text-sm font-medium text-gray-500 uppercase tracking-wide">{stat.label}</dd>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
