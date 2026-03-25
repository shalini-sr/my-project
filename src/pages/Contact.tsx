import { Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';

const Contact = () => {
    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">    
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold font-serif text-primary mb-4">Contact Us</h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Have questions? Get in touch or organize a visit to our premises.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
                        <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="First Name" placeholder="John" />
                                <Input label="Last Name" placeholder="Doe" />
                            </div>
                            <Input label="Email Address" type="email" placeholder="john@example.com" />
                            <Input label="Phone Number" type="tel" placeholder="+91 98765 43210" />
                            <Textarea label="Message" placeholder="How can we help you?" rows={4} />
                            <Button className="w-full" size="lg">Send Message</Button>
                        </form>
                    </div>

                    {/* Contact Info & Map */}
                    <div className="flex flex-col justify-between">
                        <div className="bg-primary text-white rounded-2xl shadow-xl p-8 mb-8">
                            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                            <div className="space-y-6">
                                <div className="flex items-start">
                                    <MapPin className="w-6 h-6 text-accent mt-1 mr-4 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-lg text-accent">Head Office & Mill</h3>
                                        <p className="text-gray-300">Sf No.41/ 1A, Gangapuram to Sadaiyampalayam road,<br />Chithode, Erode - 638 102,<br />Tamil Nadu, India</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Phone className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-lg text-accent">Phone</h3>
                                        <p className="text-gray-300">+91 99658 77007</p>
                                    </div>
                                </div>
                                <div className="flex items-center">
                                    <Mail className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                                    <div>
                                        <h3 className="font-semibold text-lg text-accent">Email</h3>
                                        <p className="text-gray-300">info@sreepoonguzhali.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 rounded-2xl h-64 w-full overflow-hidden shadow-md relative group">
                            <img
                                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                                alt="Map Location"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                                <a
                                    href="https://maps.google.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white/90 backdrop-blur-sm px-6 py-2 rounded-full font-semibold text-primary shadow-lg hover:bg-accent hover:text-white transition-colors"
                                >
                                    View on Google Maps
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
