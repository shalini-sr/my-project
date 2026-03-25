import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import { BadgeCheck } from 'lucide-react';

const GetQuote = () => {
    return (
        <div className="bg-white min-h-screen py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-sm mb-4">
                        <BadgeCheck className="w-4 h-4 mr-2" /> Request a Price Quote
                    </span>
                    <h1 className="text-4xl font-bold font-serif text-primary mb-4">Get a Custom Quote</h1>
                    <p className="text-xl text-gray-600">
                        Fill out the form below with your requirements, and our team will get back to you with a competitive price proposal within 24 hours.
                    </p>
                </div>

                <div className="bg-gray-50 rounded-2xl shadow-xl p-8 md:p-12 border border-gray-100">
                    <form className="space-y-8">
                        {/* Contact Details */}
                        <div>
                            <h3 className="text-lg font-semibold text-primary mb-4 border-b border-gray-200 pb-2">1. Contact Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="Full Name" placeholder="Your Name" />
                                <Input label="Company Name" placeholder="Your Company" />
                                <Input label="Email Address" type="email" placeholder="email@company.com" />
                                <Input label="Phone Number" type="tel" placeholder="+91..." />
                            </div>
                        </div>

                        {/* Product Details */}
                        <div>
                            <h3 className="text-lg font-semibold text-primary mb-4 border-b border-gray-200 pb-2">2. Product Requirements</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
                                    <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white">
                                        <option>Select Category...</option>
                                        <option>Cotton Yarn</option>
                                        <option>Blended Yarn</option>
                                        <option>Knitted Fabric</option>
                                        <option>Woven Fabric</option>
                                    </select>
                                </div>
                                <Input label="Quantity Needed" placeholder="e.g. 1000 kgs / 500 meters" />
                            </div>
                            <Textarea label="Specifications (Count, GSM, Width, etc.)" placeholder="Please provide specific details about the product you need..." rows={4} />
                        </div>

                        {/* Additional Info */}
                        <div>
                            <h3 className="text-lg font-semibold text-primary mb-4 border-b border-gray-200 pb-2">3. Additional Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <Input label="Expected Delivery Date" type="date" />
                                <div className="w-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Shipping Destination</label>
                                    <select className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm bg-white">
                                        <option>Domestic (India)</option>
                                        <option>International Export</option>
                                    </select>
                                </div>
                            </div>
                            <Textarea label="Additional Comments" placeholder="Any other specific requirements?" rows={3} />
                        </div>

                        <div className="pt-4">
                            <Button size="lg" className="w-full text-lg h-14 bg-accent text-primary font-bold hover:bg-yellow-500">
                                Submit Quote Request
                            </Button>
                            <p className="text-center text-sm text-gray-500 mt-4">
                                We value your privacy. Your information is secure with us.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default GetQuote;
