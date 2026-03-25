
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary text-secondary pt-16 pb-8 overflow-hidden relative">
            {/* Decorative background element */}
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent opacity-5 filter blur-[100px] rounded-full translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
                    {/* Company Info */}
                    <div className="md:col-span-12 lg:col-span-5">
                        <h3 className="text-2xl font-bold font-serif mb-6 text-white tracking-tight uppercase">
                            <span className="text-accent italic font-normal lowercase capitalize"></span> Sree Poonguzhali Cotton Mills
                        </h3>
                        <p className="text-secondary/70 mb-8 text-base font-light leading-relaxed max-w-md">

                        </p>
                        <div className="flex space-x-4">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="h-10 w-10 rounded-full border border-secondary/20 flex items-center justify-center text-secondary hover:text-accent hover:border-accent hover:bg-accent/5 transition-all duration-300">
                                    <Icon className="w-4 h-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div className="md:col-span-6 lg:col-span-3">
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-accent/80">Find Us</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-accent mr-3 mt-1 flex-shrink-0" />
                                <span className="text-secondary/70 text-sm leading-relaxed">
                                    Sf No.41/ 1A, Gangapuram to Sadaiyampalayam road, Chithode, Erode - 638 102
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                                <span className="text-secondary/70 text-sm font-medium">+91 99658 77007</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-accent mr-3 flex-shrink-0" />
                                <span className="text-secondary/70 text-sm font-medium tracking-wide">info@sreepoonguzhali.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="md:col-span-6 lg:col-span-4">
                        <h4 className="text-xs font-bold uppercase tracking-[0.3em] mb-8 text-accent/80">Stay Connected</h4>
                        <p className="text-secondary/60 mb-6 text-sm font-light italic">Stay updated with our latest weaving innovations and seasonal collections.</p>
                        <form className="relative group">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full bg-secondary/5 border-b border-secondary/20 text-white px-0 py-3 text-sm focus:outline-none focus:border-accent transition-all placeholder:text-secondary/30"
                            />
                            <button className="absolute right-0 bottom-3 text-accent hover:text-white transition-colors">
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 text-center">
                    <p className="text-secondary/40 text-xs tracking-widest uppercase">&copy; {new Date().getFullYear()} Sree Poonguzhali Cotton Mills.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
