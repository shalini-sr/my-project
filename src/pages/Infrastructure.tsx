import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

// Import local assets
import coro1 from '../assets/coro1.jpg';
import coro2 from '../assets/coro2.jpg';
import coro3 from '../assets/coro3.jpg';
import coro4 from '../assets/coro4.jpg';
import mill from '../assets/mill.jpg';
import mill2 from '../assets/mill2.webp';
import cotton1 from '../assets/COTTON1.jpg';
import ImageCarousel from '../components/ImageCarousel';

const Infrastructure = () => {
    const machineData = [
        { name: "Blow Room", model: "Trutzschler", capacity: "1200 Kgs/Day", quantity: "2 Lines", function: "Cleaning & Opening" },
        { name: "Carding Machine", model: "Rieter C70", capacity: "80 Kg/Hr", quantity: "12 Units", function: "Impurity Removal" },
        { name: "Draw Frame", model: "Rieter RS B45", capacity: "1100 m/min", quantity: "6 Units", function: "Parallelization" },
        { name: "Speed Frame", model: "LMW LF 4200", capacity: "1200 Spindles", quantity: "4 Units", function: "Roving Formation" },
        { name: "Ring Spinning", model: "Rieter G36", capacity: "1632 Spindles", quantity: "24 Units", function: "Yarn Spinning" },
        { name: "Auto Coner", model: "Muratec QPRO", capacity: "60 Drums", quantity: "8 Units", function: "Yarn Winding" },
        { name: "Combing Machine", model: "Rieter E86", capacity: "500 Kgs/Day", quantity: "4 Units", function: "Fiber Combing" },
        { name: "Lap Former", model: "Rieter E36", capacity: "1.2 Tons/Day", quantity: "2 Units", function: "Lap Preparation" },
        { name: "Conditioning Plant", model: "Xorella", capacity: "5 Tons/Batch", quantity: "1 Unit", function: "Yarn Conditioning" }
    ];

    return (
        <div className="flex flex-col bg-background selection:bg-accent/30 overflow-hidden">
            {/* Hero Section */}
            <section className="relative flex flex-col items-center justify-center pt-24 pb-12 px-4">
                <div className="max-w-6xl mx-auto text-center relative z-10 mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <span className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4 block">
                            Global Manufacturing Hub
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light font-serif mb-6 text-primary leading-tight tracking-tight whitespace-nowrap">
                            Pioneering Industrial <span className="italic font-normal serif">Excellence.</span>
                        </h1>
                        <p className="text-lg text-text/60 max-w-3xl mx-auto font-light leading-relaxed">
                            Our facilities blend heritage craftsmanship with state-of-the-art automation, ensuring every meter of yarn meets the highest international quality markers.
                        </p>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full max-w-6xl mx-auto relative group"
                >
                    <ImageCarousel images={[coro1, coro2, coro3, coro4, mill, mill2, cotton1]} />
                </motion.div>
            </section>

            {/* Machinery Inventory Section */}
            <section className="py-16 bg-secondary/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mb-20 text-center">
                        <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-4">Infrastructure</h2>
                        <h3 className="text-3xl md:text-4xl font-serif font-light text-primary">Machinery <span className="italic">Inventory</span></h3>
                    </div>

                    <div className="overflow-x-auto rounded-[2rem] border border-primary/5 bg-white shadow-xl">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-primary/5 border-b border-primary/10">
                                    <th className="px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase text-primary/60">Machine Name</th>
                                    <th className="px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase text-primary/60">Model/Type</th>
                                    <th className="px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase text-primary/60">Capacity</th>
                                    <th className="px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase text-primary/60">Quantity</th>
                                    <th className="px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase text-primary/60">Lead Function</th>
                                </tr>
                            </thead>
                            <tbody>
                                {machineData.map((machine, index) => (
                                    <motion.tr
                                        key={machine.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1, duration: 0.5 }}
                                        viewport={{ once: true }}
                                        className="border-b border-primary/5 last:border-0 hover:bg-secondary/5 transition-colors group"
                                    >
                                        <td className="px-8 py-6 font-serif text-primary group-hover:text-accent transition-colors font-medium">{machine.name}</td>
                                        <td className="px-8 py-6 text-sm text-text/70">{machine.model}</td>
                                        <td className="px-8 py-6 text-sm font-medium text-primary/80">{machine.capacity}</td>
                                        <td className="px-8 py-6 text-sm font-medium text-primary/80">{machine.quantity}</td>
                                        <td className="px-8 py-6">
                                            <span className="inline-block px-3 py-1 rounded-full bg-primary/5 text-[10px] font-bold tracking-widest uppercase text-primary/60">
                                                {machine.function}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Final Contact CTA */}
            <section className="py-20 bg-white border-t border-primary/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-xs font-bold tracking-[0.4em] uppercase text-accent mb-6">Support & Assistance</h2>
                            <h3 className="text-4xl font-serif font-light text-primary mb-8 leading-tight">Technical Expert <br /><span className="italic">Assistance.</span></h3>
                            <ul className="space-y-6">
                                {[
                                    { title: "24/7 Technical Support", desc: "Round-the-clock assistance for all manufacturing inquiries." },
                                    { title: "Custom Spec Consulting", desc: "Expert guidance for specialized yarn counts and blends." },
                                    { title: "Machine Maintenance", desc: "Regular calibration and upkeep of all industrial assets." }
                                ].map((point, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-1">
                                            <span className="text-[10px] font-bold">{i + 1}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">{point.title}</h4>
                                            <p className="text-sm text-text/60 font-light">{point.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-primary/5 rounded-[2.5rem] p-12 md:p-16 text-center"
                        >
                            <h2 className="text-3xl font-serif font-light text-primary mb-8 tracking-tight">Need technical details?</h2>
                            <p className="text-text/60 mb-10 font-light max-w-sm mx-auto">
                                Explore our comprehensive machinery catalog and quality certifications in our dedicated digital resource center.
                            </p>
                            <Link to="/catalogue">
                                <Button size="lg" className="rounded-full px-12 py-6 bg-primary text-white hover:bg-primary/95 shadow-xl transition-all font-medium text-lg">
                                    Browse Catalogue
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Infrastructure;
