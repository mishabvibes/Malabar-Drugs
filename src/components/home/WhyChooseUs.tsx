import { CheckCircle, CircleDollarSign, Zap, Handshake, Box } from "lucide-react";

export default function WhyChooseUs() {
    const USP = [
        {
            title: "Genuine Company-Sourced Products",
            desc: "We prioritize product integrity. Every medicine we distribute is directly sourced from reputable manufacturers.",
            icon: CheckCircle,
        },
        {
            title: "Competitive Wholesale Pricing",
            desc: "Our high volume allows us to offer aggressive margins, optimizing the profitability of your pharmacy or clinic.",
            icon: CircleDollarSign,
        },
        {
            title: "Fast Local Delivery",
            desc: "We understand that medications are critical. We ensure incredibly fast delivery across Palakkad district.",
            icon: Zap,
        },
        {
            title: "Strong Brand Partnerships",
            desc: "Our robust relationships with pharma giants like Lupin and Cipla ensure you get what you need, when you need it.",
            icon: Handshake,
        },
        {
            title: "Reliable Stock Availability",
            desc: "We maintain substantial inventory levels to prevent stock-outs, keeping your shelves consistently filled.",
            icon: Box,
        },
    ];

    return (
        <section className="py-24 bg-[#EBF4FC] relative overflow-hidden">
            {/* Abstract Design Element */}
            <div className="absolute left-0 bottom-0 text-[#0A4275] opacity-5 transform -translate-x-1/3 translate-y-1/3 text-[400px] leading-none select-none font-bold">
                +
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-[#2ecc71] font-bold tracking-widest uppercase text-sm mb-4">
                        Our Key Advantages
                    </h2>
                    <p className="mt-2 text-3xl font-extrabold text-[#0A4275] sm:text-4xl tracking-tight">
                        Why Mannarkkad's Best Choose Us
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {USP.map((item, index) => (
                        <div
                            key={index}
                            className={`p-8 bg-white rounded-3xl shadow-sm border-t-4 border-transparent hover:border-[#2ecc71] hover:shadow-xl hover:-translate-y-2 transition-all duration-300 relative group overflow-hidden ${index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                                }`}
                        >
                            <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-[#EBF4FC] rounded-full group-hover:bg-[#2ecc71]/10 transition-colors duration-500" />

                            <div className="relative z-10">
                                <div className="mb-6 inline-flex items-center justify-center w-14 h-14 bg-[#0A4275] text-white rounded-2xl shadow-md group-hover:scale-110 transition-transform duration-300 -rotate-3 group-hover:rotate-0">
                                    <item.icon strokeWidth={2} className="w-7 h-7" />
                                </div>
                                <h3 className="text-xl font-bold text-[#0A4275] mb-3 leading-snug">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 font-medium leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
