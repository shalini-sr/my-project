import { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import { ArrowRight, Star, Package, Truck, Layers, Droplets, Scissors, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';

// Import local assets
import cotton1 from '../assets/COTTON1.jpg';
import cotton2 from '../assets/cotton2.jpg';
import cotton3 from '../assets/cotton3.jpg';
import cotton4 from '../assets/cotton4.jpg';
import cotton5 from '../assets/cotton5.png';
import cotton6 from '../assets/cotton6.jpg';

type PriceCategory = 'All' | 'High Cost' | 'Medium Cost' | 'Low Cost';

const products = [
    {
        id: 1,
        name: '20s Combed Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Premium 20s count combed yarn, ideal for high-quality single jersey fabrics and hosiery.',
        image: cotton3,
        featured: true
    },
    {
        id: 2,
        name: '30s Carded Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'Medium Cost' as const,
        description: 'Versatile 30s carded yarn offering excellent strength for weaving and knitting applications.',
        image: cotton6,
        featured: false
    },
    {
        id: 3,
        name: 'Single Jersey Greige Fabric',
        category: 'Fabric',
        priceCategory: 'High Cost' as const,
        description: 'High-density knitted greige fabric, ready for bleaching, dyeing, or printing.',
        image: cotton4,
        featured: true
    },
    {
        id: 4,
        name: 'Plain Weave Cotton Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Durable plain weave cotton fabric, perfect for industrial use and home textiles.',
        image: cotton5,
        featured: false
    },
    {
        id: 5,
        name: '40s Compact Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Ultra-low hairiness compact yarn for a smooth finish and superior fabric strength.',
        image: cotton1,
        featured: true
    },
    {
        id: 6,
        name: '60/40 CVC Blended Yarn',
        category: 'Yarn',
        priceCategory: 'Low Cost' as const,
        description: 'Cost-effective Cotton-Polyester blend providing durability and comfort in every stitch.',
        image: cotton2,
        featured: false
    },
    {
        id: 7,
        name: '40s Combed Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Fine 40s combed yarn for premium shirting and lightweight apparel.',
        image: cotton1,
        featured: false
    },
    {
        id: 8,
        name: '10s Carded Open-End Yarn',
        category: 'Yarn',
        priceCategory: 'Low Cost' as const,
        description: 'Coarse open-end yarn ideal for heavy denim and industrial canvas production.',
        image: cotton6,
        featured: false
    },
    {
        id: 9,
        name: 'Pique Knitted Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Textured pique knit fabric, widely used for high-end polo shirts and activewear.',
        image: cotton4,
        featured: false
    },
    {
        id: 10,
        name: 'Organic Cotton 30s Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Certified organic cotton yarn for sustainable and eco-friendly garment manufacturing.',
        image: cotton3,
        featured: true
    },
    {
        id: 11,
        name: 'Twill Weave Denim Fabric',
        category: 'Fabric',
        priceCategory: 'High Cost' as const,
        description: 'Heavyweight twill weave fabric designed specifically for premium denim production.',
        image: cotton5,
        featured: false
    },
    {
        id: 12,
        name: 'Melange Blended Yarn',
        category: 'Yarn',
        priceCategory: 'Medium Cost' as const,
        description: 'Pre-dyed melange yarn offering a unique heathered aesthetic for fashionable outerwear.',
        image: cotton2,
        featured: false
    },
    {
        id: 13,
        name: '80s Extra Fine Combed Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Extremely fine yarn count for luxury bedding and high-thread-count fabrics.',
        image: cotton1,
        featured: true
    },
    {
        id: 14,
        name: 'Rib Knitted Fabric',
        category: 'Fabric',
        priceCategory: 'Low Cost' as const,
        description: 'Flexible rib-knit fabric suitable for cuffs, collars, and form-fitting garments.',
        image: cotton4,
        featured: false
    },
    {
        id: 15,
        name: 'Siro Spun Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Siro-spun yarn for enhanced durability and a premium feel in woven textiles.',
        image: cotton3,
        featured: false
    },
    {
        id: 16,
        name: 'Canvas Heavy Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Rugged cotton canvas fabric for bags, upholstery, and outdoor applications.',
        image: cotton5,
        featured: false
    },
    {
        id: 17,
        name: 'Slub Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'Medium Cost' as const,
        description: 'Intentionally uneven slub yarn for creating rustic and textured fabric patterns.',
        image: cotton6,
        featured: false
    },
    {
        id: 18,
        name: 'Mercerized Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Lustrous mercerized yarn with high dye affinity and increased tensile strength.',
        image: cotton1,
        featured: true
    },
    {
        id: 19,
        name: 'Interlock Greige Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Double-knit interlock fabric providing a smooth surface on both sides.',
        image: cotton4,
        featured: false
    },
    {
        id: 20,
        name: 'Bamboo-Cotton Blend Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Eco-resilient bamboo-cotton blend with natural antibacterial properties.',
        image: cotton2,
        featured: false
    },
    {
        id: 21,
        name: 'Sateen Weave Fabric',
        category: 'Fabric',
        priceCategory: 'High Cost' as const,
        description: 'Silky sateen weave fabric used for premium bridal wear and luxury interiors.',
        image: cotton5,
        featured: false
    },
    {
        id: 22,
        name: '16s Open-End Rotor Yarn',
        category: 'Yarn',
        priceCategory: 'Low Cost' as const,
        description: 'Efficiently produced rotor yarn for everyday utilities and coarse textiles.',
        image: cotton6,
        featured: false
    },
    {
        id: 23,
        name: 'Fleece Backed Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Warm fleece-backed knitted fabric, ideal for hoodies and winter apparel.',
        image: cotton4,
        featured: false
    },
    {
        id: 24,
        name: 'Gassed and Singed Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Smooth, protrusion-free yarn achieved through advanced gassing and singeing.',
        image: cotton3,
        featured: false
    },
    {
        id: 25,
        name: 'Lycra Core Spun Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Elastic core-spun yarn providing exceptional stretch and recovery for activewear.',
        image: cotton2,
        featured: true
    },
    {
        id: 26,
        name: 'Poplin Cotton Fabric',
        category: 'Fabric',
        priceCategory: 'Medium Cost' as const,
        description: 'Classic poplin fabric with a fine corded effect, perfect for formal shirting.',
        image: cotton5,
        featured: false
    },
    {
        id: 27,
        name: 'Flamé Melange Yarn',
        category: 'Yarn',
        priceCategory: 'Medium Cost' as const,
        description: 'Decorative flamé yarn with irregular thickness for unique aesthetic appeals.',
        image: cotton6,
        featured: false
    },
    {
        id: 28,
        name: 'Jacquard Woven Fabric',
        category: 'Fabric',
        priceCategory: 'High Cost' as const,
        description: 'Intricately woven jacquard fabric for high-end fashion and upholstery.',
        image: cotton3,
        featured: false
    },
    {
        id: 29,
        name: 'Recycled Cotton Yarn',
        category: 'Yarn',
        priceCategory: 'Medium Cost' as const,
        description: 'Environmentally conscious yarn made from recycled textile waste.',
        image: cotton1,
        featured: false
    },
    {
        id: 30,
        name: 'Modal-Cotton Blend Yarn',
        category: 'Yarn',
        priceCategory: 'High Cost' as const,
        description: 'Silky smooth Modal-Cotton blend, offering superior softness and breathability.',
        image: cotton2,
        featured: true
    }
];

const Products = () => {
    const [selectedCategory, setSelectedCategory] = useState<PriceCategory>('All');

    const steps = [
        {
            id: 1,
            title: 'Raw Material Selection',
            description: 'We source the finest Shankar-6 and MCU-5 cotton bales directly from certified growers. Every bale is tested for staple length, micronaire, and strength to ensure the base quality matches our premium standards.',
            icon: <Layers className="w-5 h-5 text-white" />,
            image: cotton1
        },
        {
            id: 2,
            title: 'Blow Room & Carding',
            description: 'The raw cotton goes through our automated blow room line for opening and cleaning. High-performance carding machines then disentangle, clean, and intermix fibers to produce a continuous web or sliver.',
            icon: <Scissors className="w-5 h-5 text-white" />,
            image: cotton2
        },
        {
            id: 3,
            title: 'Spinning & Processing',
            description: 'Using advanced ring spinning frames, we convert the sliver into high-strength yarn. We maintain precise humidity controls to ensure uniformity and reduce hairiness in the final yarn output.',
            icon: <Droplets className="w-5 h-5 text-white" />,
            image: cotton3
        },
        {
            id: 4,
            title: 'Weaving / Knitting',
            description: 'The yarn is converted into fabric using our fleet of Air-Jet looms and circular knitting machines. This stage ensures the fabric has the desired texture, weight (GSM), and structural integrity.',
            icon: <Droplets className="w-5 h-5 text-white" />,
            image: cotton4
        },
        {
            id: 5,
            title: 'Quality Inspection',
            description: 'We employ a rigorous 4-point inspection system. Every meter of fabric is checked for defects. We also perform lab testing for shrinkage, color fastness, and spirality before approving the batch.',
            icon: <CheckCircle2 className="w-5 h-5 text-white" />,
            image: cotton5
        },
        {
            id: 6,
            title: 'Packaging & Dispatch',
            description: 'Final approved products are vacuum packed or roll packed based on customer requirements to prevent moisture absorption. We ensure timely dispatch with real-time tracking for all shipments.',
            icon: <Truck className="w-5 h-5 text-white" />,
            image: cotton6
        }
    ];

    const timelineFade: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    const filteredProducts = selectedCategory === 'All'
        ? products
        : products.filter(p => p.priceCategory === selectedCategory);

    const categories: PriceCategory[] = ['All', 'High Cost', 'Medium Cost', 'Low Cost'];

    return (
        <div className="bg-white min-h-screen py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4">Our Products</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto font-light mb-10">
                        Discover our diverse range of premium yarns and fabrics, manufactured with precision and care.
                    </p>

                    {/* Filter Navbar */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${selectedCategory === category
                                    ? 'bg-primary text-white border-primary shadow-md transform scale-105'
                                    : 'bg-white text-gray-600 border-gray-200 hover:border-primary hover:text-primary shadow-sm'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                key={product.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card className="flex flex-col h-full group bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="relative h-64 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-primary shadow-sm flex flex-col items-end gap-1">
                                            <span>{product.category}</span>
                                            <span className="text-[8px] text-gray-500 lowercase">{product.priceCategory}</span>
                                        </div>
                                        {product.featured && (
                                            <div className="absolute top-4 left-4 bg-accent text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm flex items-center">
                                                <Star className="w-3 h-3 mr-1 fill-current" /> Featured
                                            </div>
                                        )}
                                    </div>

                                    <div className="p-8 flex-grow flex flex-col">
                                        <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">{product.name}</h3>
                                        <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{product.description}</p>

                                        <Link to="/get-quote" className="mt-auto">
                                            <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-white transition-all duration-300 font-bold py-3">
                                                Request Quote <ArrowRight className="ml-2 w-4 h-4" />
                                            </Button>
                                        </Link>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Process Section */}
                <div className="relative pt-24 pb-32">
                    <div className="text-center mb-32">
                        <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-6 leading-tight tracking-tight">Manufacturing Process</h2>
                        <p className="text-xl text-text/60 max-w-2xl mx-auto font-light leading-relaxed">
                            From the selection of premium cotton to the final precision winding, we maintain a closed-loop quality ecosystem.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Timeline Line */}
                        <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: '100%' }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                            viewport={{ once: true }}
                            className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-px bg-primary/5"
                        />

                        <div className="space-y-32">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={step.id}
                                    variants={timelineFade}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.2 }}
                                    className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
                                >
                                    {/* Image Side */}
                                    <div className="w-full lg:w-1/2">
                                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl group border border-primary/5">
                                            <img
                                                src={step.image}
                                                alt={step.title}
                                                className="w-full h-[400px] object-cover transition-transform duration-1000 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-500" />
                                        </div>
                                    </div>

                                    {/* Center Icon (Desktop) */}
                                    <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                                        <motion.div
                                            whileHover={{ scale: 1.2 }}
                                            className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-2xl border-2 border-white z-10 text-white"
                                        >
                                            {step.icon}
                                        </motion.div>
                                    </div>

                                    {/* Content Side */}
                                    <div className="w-full lg:w-1/2">
                                        <div className={`flex flex-col ${index % 2 === 0 ? 'lg:items-start lg:text-left' : 'lg:items-end lg:text-right'} items-center text-center`}>
                                            <span className="text-5xl font-serif font-bold text-primary/5 mb-6">0{step.id}</span>
                                            <h3 className="text-2xl font-serif font-medium text-primary mb-6">{step.title}</h3>
                                            <p className="text-lg text-text/60 leading-relaxed max-w-lg font-light italic">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Closing CTA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="mt-32 text-center"
                    >
                        <div className="bg-primary/5 rounded-[4rem] p-16 md:p-24 border border-primary/5 max-w-5xl mx-auto shadow-sm">
                            <Package className="w-12 h-12 text-accent mx-auto mb-10 opacity-30" />
                            <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Ready to Experience <br /><span className="italic font-light text-accent">True Quality?</span></h3>
                            <p className="text-xl text-text/60 mb-12 max-w-xl mx-auto font-light">Join our network of global partners who trust Sree Poonguzhali for consistent, premium cotton output.</p>
                            <Link to="/get-quote">
                                <Button size="lg" className="rounded-full px-16 py-6 bg-primary text-white hover:bg-primary/95 shadow-2xl transition-all font-bold text-lg uppercase tracking-widest">
                                    Request Custom Quote
                                </Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Products;
