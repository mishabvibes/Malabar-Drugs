export default function BrandsGrid() {
    const brands = [
        "Cadila Pharmaceuticals",
        "Dr. Morepen",
        "Alkem Laboratories",
        "Cipla",
        "Laborate Pharmaceuticals",
        "Lupin",
        "Leeford Healthcare",
        "Elixir Pharma",
    ];

    return (
        <section id="brands" className="py-20 bg-[#F3F4F6]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-extrabold text-[#0A4275] tracking-tight sm:text-4xl mb-4">
                        Brands We Distribute
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
                        We partner with India's leading pharmaceutical companies to ensure quality and reliability for your patients.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {brands.map((brand) => (
                        <div
                            key={brand}
                            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex items-center justify-center text-center hover:shadow-md hover:border-[#0A4275]/20 hover:-translate-y-1 transition-all duration-300"
                        >
                            <h3 className="text-lg font-bold text-[#0A4275] tracking-wide">
                                {brand}
                            </h3>
                        </div>
                    ))}

                    {/* Placeholders for future brands */}
                    <div className="bg-[#EBF4FC]/50 rounded-2xl border-2 border-dashed border-[#0A4275]/20 p-8 flex items-center justify-center text-center transition-all duration-300">
                        <span className="text-sm font-semibold text-[#0A4275]/60 uppercase tracking-widest">
                            More Partner Brands
                        </span>
                    </div>
                    <div className="bg-[#EBF4FC]/50 rounded-2xl border-2 border-dashed border-[#0A4275]/20 p-8 items-center justify-center text-center hidden md:flex transition-all duration-300">
                        <span className="text-xl font-bold text-[#0A4275]/20">
                            +
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}
