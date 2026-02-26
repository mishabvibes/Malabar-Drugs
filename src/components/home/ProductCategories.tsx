import { Pill, Activity, Syringe, Stethoscope, Leaf } from "lucide-react";

export default function ProductCategories() {
    const categories = [
        {
            name: "Antibiotics",
            description: "Broad spectrum and specialized formulations.",
            icon: Pill,
        },
        {
            name: "Pain Management",
            description: "Analgesics, NSAIDs, and related therapies.",
            icon: Activity,
        },
        {
            name: "OTC Products",
            description: "Fast-moving consumer healthcare goods.",
            icon: Stethoscope, // Using Stethoscope as a placeholder for general OTC, or HeartPulse.
        },
        {
            name: "Surgical Supplies",
            description: "High-quality medical consumables & devices.",
            icon: Syringe,
        },
        {
            name: "Ayurvedic & Generic",
            description: "Trusted traditional and affordable generic alternatives.",
            icon: Leaf,
        },
    ];

    return (
        <section id="products" className="py-24 bg-white relative">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-96 h-96 bg-[#2ecc71]/5 rounded-full blur-[80px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-[#2ecc71] font-bold tracking-wider uppercase text-sm mb-2 block">
                        Comprehensive Inventory
                    </span>
                    <h2 className="text-3xl font-extrabold text-[#0A4275] tracking-tight sm:text-4xl mb-6">
                        Our Product Categories
                    </h2>
                    <p className="text-lg text-gray-600 font-medium">
                        We maintain a robust inventory across diverse medical product categories to meet the daily demands of healthcare providers.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category) => (
                        <div
                            key={category.name}
                            className="bg-white border rounded-2xl p-8 hover:border-[#0A4275]/20 shadow-sm hover:shadow-lg transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-[#EBF4FC] rounded-xl text-[#0A4275] group-hover:bg-[#0A4275] group-hover:text-white transition-colors">
                                    <category.icon className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <h3 className="text-xl font-bold text-[#0A4275] leading-tight group-hover:text-[#2ecc71] transition-colors">
                                    {category.name}
                                </h3>
                            </div>
                            <p className="text-gray-600 font-medium leading-relaxed">
                                {category.description}
                            </p>
                        </div>
                    ))}

                    <div className="bg-gradient-to-br from-[#0A4275] to-[#0A4275]/90 border rounded-2xl p-8 shadow-md flex items-center justify-between group cursor-pointer hover:shadow-xl transition-all">
                        <div>
                            <h3 className="text-xl font-bold text-white mb-2">Need a specific product?</h3>
                            <p className="text-[#EBF4FC]/80 text-sm">Reach out to our sourcing team directly.</p>
                        </div>
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                            <span className="text-white text-2xl group-hover:translate-x-1 transition-transform">→</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
