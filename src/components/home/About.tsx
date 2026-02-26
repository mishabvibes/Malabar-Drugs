import { ShieldCheck, Truck, ShieldAlert, Award } from "lucide-react";

export default function About() {
    const features = [
        {
            name: "Commitment to Genuine Medicines",
            description: "We source 100% genuine pharmaceutical products directly from top-tier company channels. Ensuring highest quality for your patients.",
            icon: ShieldCheck,
        },
        {
            name: "Licensing and Compliance",
            description: "Fully compliant with all Indian pharmaceutical distribution regulations. We maintain rigorous standards in storage and logistics.",
            icon: Award,
        },
        {
            name: "Focused Service Area",
            description: "Strategically located in Mannarkkad, we provide comprehensive distribution across the entire Palakkad District and its surrounding localities.",
            icon: Truck,
        },
        {
            name: "Industry Experience",
            description: "Years of reliable service built on trust with local pharmacies, hospitals, and clinics, maintaining consistent supply chains.",
            icon: ShieldAlert,
        },
    ];

    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="mb-16 lg:mb-0 relative">
                        <div className="absolute inset-0 bg-[#EBF4FC] rounded-3xl transform -rotate-3 scale-105" />
                        <div className="relative bg-gradient-to-br from-[#0A4275] to-[#0A4275]/90 rounded-3xl p-12 text-white shadow-xl">
                            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl mb-6">
                                Serving Palakkad with Integrity
                            </h2>
                            <p className="text-lg leading-relaxed text-[#EBF4FC] mb-8">
                                Malabar Drugs was founded with a clear mission: to provide the healthcare ecosystem of Palakkad district with reliable, fast, and genuine pharmaceutical supplies.
                                <br /><br />
                                Located in the heart of Mannarkkad, we specialize exclusively in B2B distribution for medical stores, hospitals, and clinics.
                            </p>

                            <div className="flex items-center gap-4 bg-white/10 p-6 rounded-2xl backdrop-blur-md">
                                <div className="w-16 h-16 bg-[#2ecc71] rounded-full flex items-center justify-center shrink-0">
                                    <span className="text-white font-bold text-xl">100%</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-xl">Company-Sourced</h4>
                                    <p className="text-sm text-gray-300">Guaranteed authentic pharmaceuticals</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="mb-12">
                            <h3 className="text-[#2ecc71] font-bold tracking-wider uppercase text-sm mb-2">Why Partner With Us</h3>
                            <p className="mt-2 text-3xl font-bold text-[#0A4275]">
                                A reputation built on trust and reliability
                            </p>
                        </div>

                        <dl className="space-y-10 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12">
                            {features.map((feature) => (
                                <div key={feature.name} className="relative group">
                                    <dt>
                                        <div className="absolute flex items-center justify-center h-12 w-12 rounded-xl bg-[#EBF4FC] text-[#0A4275] group-hover:bg-[#0A4275] group-hover:text-white transition-colors duration-300 shadow-sm border border-[#0A4275]/10">
                                            <feature.icon className="h-6 w-6" aria-hidden="true" />
                                        </div>
                                        <p className="ml-16 text-lg leading-6 font-bold text-gray-900">{feature.name}</p>
                                    </dt>
                                    <dd className="mt-2 ml-16 text-base text-gray-600 leading-relaxed font-medium">
                                        {feature.description}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
