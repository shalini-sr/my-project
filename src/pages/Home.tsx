import { ArrowRight, Leaf, Globe, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import Button from '../components/Button';
import cot from '../assets/cot.jpg';
import cot2 from '../assets/cot2.jpg';

const Home = () => {
    const fadeIn: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <div className="flex flex-col bg-background selection:bg-accent/30">
            {/* Hero Section - Asymmetric Split */}
            <section className="relative min-h-[90vh] flex items-center pt-20 pb-12 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        <div className="lg:col-span-7 z-10">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1 }}
                            >
                                <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-primary text-sm font-semibold tracking-wider uppercase mb-6 border border-accent/20">
                                    Since 2000 • Premium Fabric
                                </span>
                                <h1 className="text-6xl md:text-8xl font-bold font-serif mb-8 leading-[1.1] text-primary">
                                    Excellence in every detail. <br />

                                </h1>
                                <p className="text-xl text-text/80 max-w-xl mb-12 font-light leading-relaxed">
                                    We craft superior yarn by blending heritage expertise with modern standards.
                                </p>
                                <div className="flex justify-start">
                                    <Link to="/products">
                                        <Button size="lg" className="rounded-full px-10 bg-primary text-white hover:bg-primary/90 transition-all shadow-xl shadow-primary/10">
                                            Our Collection <ArrowRight className="ml-2 w-5 h-5" />
                                        </Button>
                                    </Link>
                                </div>
                            </motion.div>
                        </div>

                        <div className="lg:col-span-5 relative mt-12 lg:mt-0">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 1.2, ease: "easeOut" }}
                                className="relative"
                            >
                                {/* Decorative elements */}
                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
                                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

                                <div className="relative z-10 rounded-3xl overflow-hidden border-[12px] border-white shadow-2xl skew-y-1 transform-gpu transition-transform hover:skew-y-0 duration-700">
                                    <img
                                        src={cot}
                                        alt="Raw Cotton Detail"
                                        className="w-full h-[600px] object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block">
                                    <div className="text-primary font-serif text-2xl font-bold italic">100%</div>
                                    <div className="text-text/60 text-xs uppercase tracking-widest font-semibold">Organically Sourced</div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Bento Grid Style */}
            <section className="py-32 bg-secondary/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col items-center justify-center text-center mb-20 gap-8">
                        <div className="max-w-3xl">
                            <p className="text-4xl md:text-5xl font-serif font-medium text-primary leading-tight">
                                Built on Three <br /> Core Foundations
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {/* Big Bento Card */}
                        <motion.div
                            variants={fadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="md:col-span-4 lg:col-span-3 bg-white p-12 rounded-[2rem] shadow-sm border border-black/5 flex flex-col justify-between group hover:border-accent/30 transition-colors"
                        >
                            <div className="h-16 w-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:scale-110 transition-transform">
                                <Leaf className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-serif font-bold text-primary mb-4">Sustainable Growth</h3>
                                <p className="text-text/70 leading-relaxed text-lg">
                                    Our mills prioritize eco-friendly processing and ethical sourcing, reducing our carbon footprint while maintaining premium quality.
                                </p>
                            </div>
                        </motion.div>

                        {/* Smaller Bento Card */}
                        <motion.div
                            variants={fadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="md:col-span-2 lg:col-span-3 bg-primary text-white p-12 rounded-[2rem] shadow-xl flex flex-col justify-between relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-1000">
                                <Globe className="w-40 h-40" />
                            </div>
                            <div className="h-16 w-16 bg-white/10 rounded-2xl flex items-center justify-center text-accent mb-8">
                                <Zap className="w-8 h-8" />
                            </div>
                            <div>
                                <h3 className="text-3xl font-serif font-bold mb-4">Modern Precision</h3>
                                <p className="text-white/70 leading-relaxed text-lg">
                                    Utilizing the latest spinning and weaving technologies to achieve unmatched consistency in every yarn count.
                                </p>
                            </div>
                        </motion.div>

                        {/* Wide Bento Card */}
                        <motion.div
                            variants={fadeIn}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="md:col-span-4 lg:col-span-6 bg-accent/10 border-accent/20 border p-12 rounded-[2rem] flex flex-col md:flex-row items-center gap-12"
                        >
                            <div className="md:w-1/2">
                                <div className="h-16 w-16 bg-accent rounded-2xl flex items-center justify-center text-white mb-8">
                                    <Users className="w-8 h-8" />
                                </div>
                                <h3 className="text-3xl font-serif font-bold text-primary mb-4">Client Integrity</h3>
                                <p className="text-text/70 leading-relaxed text-lg">
                                    We treat every partnership with total transparency, delivering customized solutions for fashion houses and industrial textile buyers worldwide.
                                </p>
                            </div>
                            <div className="md:w-1/2 grid grid-cols-2 gap-4 w-full">
                                {[
                                    { label: "Check Point A", val: "99.9%" },
                                    { label: "Efficiency", val: "24/7" },
                                    { label: "Global Reach", val: "20+" },
                                    { label: "Happy Clients", val: "500+" }
                                ].map((stat, i) => (
                                    <div key={i} className="bg-white/50 p-6 rounded-2xl backdrop-blur-sm border border-white/50">
                                        <div className="text-2xl font-serif font-bold text-primary">{stat.val}</div>
                                        <div className="text-xs font-bold text-text/40 uppercase tracking-tighter">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Experience Section - Narrative Layout */}
            <section className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                        <div className="sticky top-32">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ once: true }}
                                className="relative rounded-[3rem] overflow-hidden"
                            >
                                <img
                                    src={cot2}
                                    alt="Mill Interior"
                                    className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-primary/20 hover:bg-transparent transition-colors duration-700"></div>
                            </motion.div>
                        </div>

                        <div className="space-y-24">
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="max-w-lg"
                            >
                                <h2 className="text-5xl font-serif font-bold text-primary mb-8">Decades of Expertise.</h2>
                                <p className="text-lg text-text/70 leading-relaxed mb-8">
                                    Established with a vision to provide the best quality cotton products, Sree Poonguzhali Cotton Mills has grown from a humble unit to a regional leader in textile manufacturing.
                                </p>
                                <p className="text-lg text-text/70 leading-relaxed">
                                    Our journey is defined by continuous learning, upgrading our machinery to meet the demands of a fast-paced global market.
                                </p>
                            </motion.div>

                            <div className="space-y-12">
                                {[
                                    { year: "2000", title: "Founding", desc: "Started with a small-scale spinning facility in Erode." },
                                    { year: "2010", title: "Expansion", desc: "Integrated advanced weaving looms for fabric production." },
                                    { year: "2024", title: "Global Scale", desc: "Exporting to over 15 countries across three continents." }
                                ].map((milestone, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: 20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex gap-8 group"
                                    >
                                        <div className="text-4xl font-serif font-bold text-accent group-hover:text-primary transition-colors">{milestone.year}</div>
                                        <div>
                                            <h4 className="text-xl font-bold text-primary mb-2">{milestone.title}</h4>
                                            <p className="text-text/60">{milestone.desc}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Minimalist Card */}
            <section className="py-32 bg-secondary/20">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        viewport={{ once: true }}
                        className="bg-primary p-20 rounded-[3rem] text-center text-white relative overflow-hidden"
                    >
                        {/* Detail accent */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full -translate-y-1/2 translate-x-1/2 filter blur-3xl"></div>

                        <div className="relative z-10">
                            <h2 className="text-5xl font-serif font-bold mb-8">Let's Weave the <br /><span className="text-accent underline decoration-white/20 underline-offset-8">Future Together.</span></h2>
                            <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
                                Get in touch for customized bulk orders and premium yarn requirements.
                            </p>
                            <Link to="/get-quote">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button size="lg" className="rounded-full px-14 py-6 bg-accent text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 shadow-2xl group/cta">
                                        Request Quotation <ArrowRight className="ml-2 w-5 h-5 text-accent group-hover/cta:text-white transition-colors" />
                                    </Button>
                                </motion.div>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
