import { motion } from 'framer-motion';
import { Download, FileText, Settings, Award } from 'lucide-react';
import Button from '../components/Button';

const Catalogue = () => {
    const documents = [
        {
            title: "Facility Profile 2024",
            desc: "Complete documentation of our spinning and weaving infrastructure, machine list, and floor plans.",
            type: "PDF • 12MB",
            icon: <Settings className="w-6 h-6" />
        },
        {
            title: "Product Range Catalog",
            desc: "Technical specifications for our entire yarn collection, including counts, blends, and colors.",
            type: "PDF • 8MB",
            icon: <FileText className="w-6 h-6" />
        },
        {
            title: "Quality Certifications",
            desc: "International compliance documents including ISO 9001, GOTS, and OEKO-TEX vouchers.",
            type: "ZIP • 5MB",
            icon: <Award className="w-6 h-6" />
        },
        {
            title: "Sustainability ESG 2024",
            desc: "Comprehensive report on our solar energy initiatives, water recycling, and ethical cotton sourcing.",
            type: "PDF • 15MB",
            icon: <Award className="w-6 h-6" />
        },
        {
            title: "Testing Protocols",
            desc: "Detailed breakdown of our Uster Tester 6 and HVI calibration standards for yarn strength and maturity.",
            type: "PDF • 4MB",
            icon: <Settings className="w-6 h-6" />
        },
        {
            title: "Logistics & Global Export",
            desc: "Information on lead times, shipping routes, and our global distribution network for international clients.",
            type: "PDF • 3MB",
            icon: <FileText className="w-6 h-6" />
        },
        {
            title: "Corporate Presentation",
            desc: "The story of Sree Poonguzhali Cotton Mills, our mission, vision, and expansion roadmap.",
            type: "MP4 • 45MB",
            icon: <FileText className="w-6 h-6" />
        }
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-accent/30 selection:text-white pt-32 pb-20 overflow-hidden">
            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-primary/20 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <header className="max-w-3xl mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-6 block">
                            Digital Resource Center
                        </span>
                        <h1 className="text-5xl md:text-7xl font-serif font-light mb-8 leading-tight tracking-tight">
                            Information <br />
                            <span className="italic font-normal serif text-accent">Architecture.</span>
                        </h1>
                        <p className="text-lg text-white/50 max-w-xl font-light leading-relaxed">
                            Access our technical specifications, infrastructure profiles, and quality compliance documents in high-resolution digital formats.
                        </p>
                    </motion.div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {documents.map((doc, index) => (
                        <motion.div
                            key={doc.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-white/5 rounded-[2.5rem] transform transition-transform duration-500 group-hover:scale-[1.02] border border-white/10" />
                            <div className="relative p-10 h-full flex flex-col items-start">
                                <div className="h-14 w-14 rounded-2xl bg-accent/20 flex items-center justify-center text-accent mb-10 group-hover:scale-110 transition-transform duration-500">
                                    {doc.icon}
                                </div>
                                <h3 className="text-2xl font-serif font-medium mb-4 group-hover:text-accent transition-colors">
                                    {doc.title}
                                </h3>
                                <p className="text-white/40 text-sm font-light leading-relaxed mb-10 flex-grow">
                                    {doc.desc}
                                </p>
                                <div className="w-full pt-8 border-t border-white/5 flex items-center justify-between mt-auto">
                                    <span className="text-[10px] font-bold tracking-widest uppercase text-white/30">
                                        {doc.type}
                                    </span>
                                    <button className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300">
                                        <Download className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-32 p-12 md:p-20 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-serif font-light mb-10">Cannot find what you <br /><span className="italic">need?</span></h2>
                    <p className="text-white/40 mb-12 max-w-lg mx-auto font-light">
                        Our technical support team is available to provide custom reports and specific manufacturing data upon request.
                    </p>
                    <Button variant="outline" className="rounded-full px-12 py-6 border-white/20 text-white hover:bg-white hover:text-black transition-all">
                        Request Custom Data
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Catalogue;
