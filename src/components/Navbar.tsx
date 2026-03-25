import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Manufacturing', path: '/products' },
        { name: 'Infrastructure', path: '/infrastructure' },
        { name: 'Orders', path: '/orders' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/70 backdrop-blur-xl shadow-sm py-2' : 'bg-transparent py-6'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold font-serif text-primary tracking-tight">
                            <span className="text-accent italic font-normal">Sree Poonguzhali Cotton Mills</span>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`relative group text-sm font-bold tracking-widest uppercase transition-colors duration-300 ${location.pathname === link.path
                                        ? 'text-primary'
                                        : 'text-text/60 hover:text-primary'
                                        }`}
                                >
                                    {link.name}
                                    <span className={`absolute -bottom-2 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                                </Link>
                            ))}
                            <div className="flex items-center space-x-10">
                                <Link
                                    to="/login"
                                    className={`relative group text-xs font-bold tracking-widest uppercase transition-colors duration-300 ${location.pathname === '/login' ? 'text-primary' : 'text-text/60 hover:text-primary'}`}
                                >
                                    Login
                                    <span className={`absolute -bottom-2 left-0 h-0.5 bg-accent transition-all duration-300 ${location.pathname === '/login' ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                                </Link>
                                <Link
                                    to="/get-quote"
                                    className="bg-primary text-white px-8 py-3 rounded-full text-xs font-bold tracking-[0.2em] uppercase hover:bg-accent transition-all duration-300 shadow-xl shadow-primary/10 flex items-center group"
                                >
                                    Get Quote <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl shadow-xl absolute w-full">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-accent hover:bg-gray-50"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/get-quote"
                            className="block w-full text-center mt-4 bg-primary text-white px-5 py-3 rounded-md text-base font-medium hover:bg-accent"
                            onClick={() => setIsOpen(false)}
                        >
                            Get Quote
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
