import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShoppingCart, Heart, Package, Search, ClipboardList, CheckCircle2,
    ChevronRight, Info, BarChart3, PieChart as PieChartIcon,
    TrendingUp, Zap, Target, Cpu, Layers, ArrowUpRight
} from 'lucide-react';
import Button from '../components/Button';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

const Orders = () => {
    const [activeTab, setActiveTab] = useState<'cart' | 'wishlist'>('cart');

    const orderingSteps = [
        {
            title: "Product Selection",
            desc: "Browse our extensive catalog of yarn counts and blends. Select the base quality that matches your production requirements.",
            icon: <Search className="w-5 h-5" />
        },
        {
            title: "Technical Specs",
            desc: "Specify your custom requirements for TPI, Uster targets, and package weights. Our technical team reviews every custom spec.",
            icon: <Info className="w-5 h-5" />
        },
        {
            title: "Quote Generation",
            desc: "Add items to your inquiry cart and request a formal quote. We provide data-backed pricing within 24 business hours.",
            icon: <ClipboardList className="w-5 h-5" />
        },
        {
            title: "Order Confirmation",
            desc: "Upon approval, your order enters our automated production schedule with a guaranteed delivery timeline.",
            icon: <CheckCircle2 className="w-5 h-5" />
        }
    ];

    const mockCartItems = [
        { id: 1, name: "30s Combed Cotton", spec: "Knitting Twist", qty: "500 Kgs", status: "In Cart" },
        { id: 2, name: "40s Compact Yarn", spec: "Weaving Twist", qty: "1200 Kgs", status: "In Cart" }
    ];

    const mockWishlist = [
        { id: 3, name: "60s Giza Cotton", spec: "High Tenacity", status: "Interested" }
    ];

    // Simplified Data for Charts
    const marketPulseData = [
        { month: 'Sep', volume: 42, predicted: 40 },
        { month: 'Oct', volume: 45, predicted: 48 },
        { month: 'Nov', volume: 52, predicted: 50 },
        { month: 'Dec', volume: 48, predicted: 55 },
        { month: 'Jan', volume: 61, predicted: 58 },
        { month: 'Feb', volume: 55, predicted: 62 },
        { month: 'Mar', volume: 70, predicted: 68 },
    ];

    const distributionData = [
        { name: 'Elite Quality', value: 45, color: '#0f172a' },
        { name: 'Standard Mix', value: 25, color: '#334155' },
        { name: 'Specialty Yarn', value: 15, color: '#64748b' },
        { name: 'Eco Blends', value: 15, color: '#94a3b8' },
    ];

    const qualityRecommendations = [
        { id: 'rec1', title: '60s Weaving Yarn', match: '98%', reason: 'Highly recommended based on upcoming season trends.' },
        { id: 'rec2', title: '40s Knitting Yarn', match: '92%', reason: 'Best value for your money based on recent market prices.' },
        { id: 'rec3', title: '80s Premium Yarn', match: '88%', reason: 'Growing demand in high-end export markets.' },
    ];

    return (
        <div className="min-h-screen bg-[#fcfcfd] pt-32 pb-20 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-32">
                    <div className="max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <span className="h-[1px] w-8 bg-accent" />
                                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-accent">
                                    Ordering Dashboard
                                </span>
                            </div>
                            <h1 className="text-6xl md:text-7xl font-serif font-light mb-8 leading-[1.1] tracking-tight text-primary">
                                Order <br />
                                <span className="italic font-normal serif text-accent">Analytics.</span>
                            </h1>
                            <p className="text-xl text-primary/70 font-medium leading-relaxed max-w-2xl">
                                Use our smart analytic tools to plan your orders better. We analyze past trends and market data to help you make informed buying decisions.
                            </p>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="flex gap-4"
                    >
                        <div className="bg-white p-6 rounded-[2rem] border border-primary/10 shadow-xl flex flex-col justify-center min-w-[160px]">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/50 mb-2">Market Status</span>
                            <div className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-green-600" />
                                <span className="text-2xl font-serif text-primary">Growing</span>
                            </div>
                        </div>
                        <div className="bg-primary p-6 rounded-[2rem] shadow-2xl flex flex-col justify-center min-w-[160px] text-white">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 mb-2">Accuracy Rate</span>
                            <div className="flex items-center gap-2">
                                <Cpu className="w-5 h-5 text-accent" />
                                <span className="text-2xl font-serif">95%</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Steps Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-32">
                    {orderingSteps.map((step, index) => (
                        <motion.div
                            key={step.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-white border border-primary/10 p-8 rounded-[2.5rem] hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                        >
                            <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-500">
                                {step.icon}
                            </div>
                            <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">{step.title}</h3>
                            <p className="text-xs text-primary/60 leading-relaxed font-medium">{step.desc}</p>
                            <div className="absolute top-8 right-8 text-2xl font-serif font-black text-primary/10 italic">0{index + 1}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Smart Analytics Dashboard */}
                <div className="space-y-8 mb-32">
                    <div className="flex items-end justify-between mb-8">
                        <div>
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent mb-4 block">Smart Forecast Online</span>
                            <h2 className="text-4xl font-serif text-primary">Future <span className="italic font-normal text-accent">Insights.</span></h2>
                        </div>
                        <div className="hidden md:flex gap-4">
                            <button className="px-6 py-3 rounded-full border border-primary/20 text-[10px] font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all text-primary">View Report</button>
                            <button className="px-6 py-3 rounded-full bg-primary text-white text-[10px] font-bold tracking-widest uppercase shadow-lg shadow-primary/20">Market Trends</button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Market Pulse Chart - 8 Columns */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-primary/5 shadow-premium overflow-hidden relative"
                        >
                            <div className="relative z-10">
                                <div className="flex items-center justify-between mb-12">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 bg-primary/5 rounded-2xl text-primary">
                                            <BarChart3 className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-serif text-primary">Strategic Demand Pulse</h3>
                                            <p className="text-xs text-text/30 font-medium">Monthly volume trends with neural projection</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 text-[10px] font-bold uppercase tracking-widest">
                                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-primary" /> Actual</div>
                                        <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full bg-accent" /> Projection</div>
                                    </div>
                                </div>

                                <div className="h-[350px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={marketPulseData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                                            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                                            <XAxis
                                                dataKey="month"
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#475569', fontSize: 11, fontWeight: 700 }}
                                                dy={15}
                                            />
                                            <YAxis
                                                axisLine={false}
                                                tickLine={false}
                                                tick={{ fill: '#475569', fontSize: 11, fontWeight: 700 }}
                                            />
                                            <Tooltip
                                                cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                                                contentStyle={{
                                                    borderRadius: '24px',
                                                    border: '1px solid #f1f5f9',
                                                    boxShadow: '0 20px 40px -5px rgb(0 0 0 / 0.1)',
                                                    padding: '20px'
                                                }}
                                            />
                                            <Bar dataKey="volume" name="Orders" fill="#0f172a" radius={[6, 6, 0, 0]} barSize={35} />
                                            <Bar dataKey="predicted" name="Predicted" fill="#60a5fa" fillOpacity={0.4} radius={[6, 6, 0, 0]} barSize={35} stroke="#60a5fa" strokeDasharray="4 4" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                            {/* Decorative grid background */}
                            <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:20px_20px]" />
                        </motion.div>

                        {/* Portfolio Distribution - 4 Columns */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="lg:col-span-4 bg-white p-10 rounded-[3rem] border border-primary/5 shadow-premium flex flex-col"
                        >
                            <div className="flex items-center gap-4 mb-12">
                                <div className="p-3 bg-secondary/10 rounded-2xl text-primary">
                                    <PieChartIcon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-serif text-primary">Quality Index</h3>
                            </div>

                            <div className="h-[220px] w-full mb-8">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={distributionData}
                                            innerRadius={65}
                                            outerRadius={85}
                                            paddingAngle={8}
                                            dataKey="value"
                                            stroke="none"
                                        >
                                            {distributionData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="space-y-4">
                                {distributionData.map((item) => (
                                    <div key={item.name} className="flex items-center justify-between group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-primary/70">{item.name}</span>
                                        </div>
                                        <span className="text-xs font-serif font-bold text-primary">{item.value}%</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Recommendations */}
                        <div className="lg:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                            {qualityRecommendations.map((rec) => (
                                <motion.div
                                    key={rec.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    className="group relative bg-[#0f172a] p-8 rounded-[2.5rem] overflow-hidden"
                                >
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="px-4 py-1.5 bg-white/10 rounded-full text-[9px] font-black tracking-[0.2em] uppercase text-accent border border-white/10">
                                                Recommended
                                            </div>
                                            <div className="flex items-center gap-2 text-accent">
                                                <Zap className="w-3.5 h-3.5 fill-current" />
                                                <span className="text-xs font-black">{rec.match} Match</span>
                                            </div>
                                        </div>
                                        <h4 className="text-xl font-serif text-white mb-3">{rec.title}</h4>
                                        <p className="text-xs text-white/70 leading-relaxed font-medium mb-8">{rec.reason}</p>
                                        <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white hover:text-accent transition-all group/btn">
                                            View Details <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                                        </button>
                                    </div>
                                    <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
                                        <Cpu className="w-32 h-32 text-white" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Inquiry Section */}
                <div className="bg-white rounded-[4rem] shadow-2xl border border-primary/10 overflow-hidden">
                    <div className="flex border-b border-primary/10 bg-[#f8fafc]">
                        <button
                            onClick={() => setActiveTab('cart')}
                            className={`flex-1 flex gap-4 items-center justify-center py-10 transition-all relative ${activeTab === 'cart' ? 'text-primary' : 'text-primary/40 hover:text-primary/70'}`}
                        >
                            <ShoppingCart className={`w-5 h-5 ${activeTab === 'cart' ? 'scale-110' : ''}`} />
                            <span className="text-xs font-black uppercase tracking-[0.3em]">Active Orders ({mockCartItems.length})</span>
                            {activeTab === 'cart' && <motion.div layoutId="tab-highlight" className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />}
                        </button>
                        <button
                            onClick={() => setActiveTab('wishlist')}
                            className={`flex-1 flex gap-4 items-center justify-center py-10 transition-all relative ${activeTab === 'wishlist' ? 'text-primary' : 'text-primary/40 hover:text-primary/70'}`}
                        >
                            <Heart className={`w-5 h-5 ${activeTab === 'wishlist' ? 'scale-110' : ''}`} />
                            <span className="text-xs font-black uppercase tracking-[0.3em]">Saved List ({mockWishlist.length})</span>
                            {activeTab === 'wishlist' && <motion.div layoutId="tab-highlight" className="absolute bottom-0 left-0 right-0 h-1 bg-accent" />}
                        </button>
                    </div>

                    <div className="p-10 md:p-16">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5, ease: "circOut" }}
                            >
                                <div className="space-y-6">
                                    {(activeTab === 'cart' ? mockCartItems : mockWishlist).map((item) => (
                                        <div key={item.id} className="group flex flex-col md:flex-row items-center justify-between p-8 bg-[#f8fafc] rounded-[2.5rem] border border-primary/5 hover:bg-white hover:shadow-2xl transition-all duration-500">
                                            <div className="flex gap-8 items-center flex-grow mb-6 md:mb-0">
                                                <div className="h-20 w-20 bg-white rounded-3xl flex items-center justify-center text-primary shadow-sm border border-primary/10 group-hover:bg-primary/5 transition-all">
                                                    <Package className="w-10 h-10 opacity-30" />
                                                </div>
                                                <div>
                                                    <h4 className="font-serif text-2xl text-primary mb-1">{item.name}</h4>
                                                    <div className="flex items-center gap-2">
                                                        <Layers className="w-3.5 h-3.5 text-accent" />
                                                        <p className="text-[10px] text-primary/60 font-black uppercase tracking-widest">{item.spec}</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-12 w-full md:w-auto">
                                                {'qty' in item && (
                                                    <div className="text-right">
                                                        <div className="text-[9px] font-black uppercase tracking-widest text-primary/30 mb-1">Quantity</div>
                                                        <div className="text-lg font-serif font-bold text-primary">{item.qty}</div>
                                                    </div>
                                                )}
                                                <div className="h-10 w-[1px] bg-primary/10 hidden md:block" />
                                                <Button size="sm" variant="outline" className="rounded-full px-10 py-5 border-primary/20 hover:border-accent text-primary text-[10px] font-black tracking-widest uppercase shadow-sm">
                                                    View Details
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-20 pt-10 border-t border-primary/10 flex flex-col md:flex-row items-center justify-between gap-10">
                                    <div className="flex items-center gap-4 text-primary/60">
                                        <Info className="w-5 h-5 text-accent" />
                                        <p className="text-xs font-bold italic max-w-xs leading-relaxed">
                                            Log in to save your inquiry history and access smart planning tools from any device.
                                        </p>
                                    </div>
                                    <Button className="rounded-full px-14 py-8 bg-primary text-white shadow-2xl hover:shadow-primary/40 flex items-center gap-4 group overflow-hidden relative">
                                        <span className="relative z-10 flex items-center gap-4 text-xs font-black tracking-[0.2em] uppercase">
                                            Place Inquiry <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </span>
                                        <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                                    </Button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Orders;
