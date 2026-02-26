import { MapPin, Navigation } from "lucide-react";

export default function ServiceArea() {
    const areas = [
        { name: "Mannarkkad", type: "Core Hub", active: true },
        { name: "Palakkad City", type: "Key Distribution", active: true },
        { name: "Shornur", type: "Surrounding Region", active: true },
        { name: "Ottapalam", type: "Surrounding Region", active: true },
        { name: "Pattambi", type: "Surrounding Region", active: true },
        { name: "Attappady", type: "Surrounding Region", active: true },
    ];

    return (
        <section className="py-24 bg-[#0A4275] border-t border-[#EBF4FC]/10 relative overflow-hidden">
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0A4275] via-[#0A4275]/95 to-[#2ecc71]/20" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">

                    <div className="mb-16 lg:mb-0">
                        <h2 className="text-[#2ecc71] font-bold tracking-widest uppercase text-sm mb-4">
                            Local Expertise
                        </h2>
                        <h3 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight mb-6">
                            Dedicated to the Entire <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#2ecc71]">Palakkad District</span>
                        </h3>

                        <p className="text-lg text-[#EBF4FC]/80 leading-relaxed mb-8">
                            Based strategically in Mannarkkad, we possess an unmatched understanding of local routing and medical supply needs. This ensures your establishment receives its inventory without delay, minimizing stockouts.
                        </p>

                        <div className="inline-flex items-center gap-3 bg-white/10 px-6 py-4 rounded-full border border-white/20 backdrop-blur-md">
                            <Navigation className="text-[#2ecc71] w-6 h-6 animate-pulse" />
                            <span className="text-white font-semibold">Same-Day Dispatch Available for Mannarkkad</span>
                        </div>
                    </div>

                    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl relative">
                        <div className="absolute top-0 right-0 -m-4 bg-[#2ecc71] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg transform rotate-3">
                            Fast Delivery Map
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {areas.map((area, idx) => (
                                <div
                                    key={idx}
                                    className={`flex items-start gap-4 p-4 rounded-xl border-2 transition-colors duration-300 ${area.type === "Core Hub"
                                            ? "bg-[#EBF4FC] border-[#0A4275]/20 shadow-sm"
                                            : "bg-gray-50 border-transparent hover:border-[#2ecc71]/30 hover:bg-white"
                                        }`}
                                >
                                    <MapPin
                                        className={`w-6 h-6 shrink-0 ${area.type === "Core Hub" ? "text-[#0A4275]" : "text-[#2ecc71]"
                                            }`}
                                    />
                                    <div>
                                        <h4 className={`font-bold ${area.type === "Core Hub" ? "text-[#0A4275]" : "text-gray-900"}`}>
                                            {area.name}
                                        </h4>
                                        <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mt-1">
                                            {area.type}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
