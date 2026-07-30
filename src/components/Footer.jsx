import { Link } from 'react-router-dom';
import { Share2, MessageCircle, Camera, Globe, MapPin, Mail, PhoneCall } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-midnight pt-20 pb-8 rounded-t-[30px] sm:rounded-t-[50px] mt-20">
            <div className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                    {/* Logo & Description */}
                    <div>
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="bg-white text-primary font-urbanist font-bold text-2xl h-10 w-10 flex items-center justify-center rounded-[10px]">MD</div>
                            <span className="font-urbanist font-bold text-2xl text-white">Axiom Medical</span>
                        </Link>
                        <p className="text-borderLight font-mulish text-sm leading-relaxed mb-6">
                            Providing expert, comprehensive medical care tailored to your unique journey. Your health is our primary hub.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="bg-darkAccent text-white p-2.5 rounded-full hover:bg-primary transition-colors"><Share2 size={18} /></a>
                            <a href="#" className="bg-darkAccent text-white p-2.5 rounded-full hover:bg-primary transition-colors"><MessageCircle size={18} /></a>
                            <a href="#" className="bg-darkAccent text-white p-2.5 rounded-full hover:bg-primary transition-colors"><Camera size={18} /></a>
                            <a href="#" className="bg-darkAccent text-white p-2.5 rounded-full hover:bg-primary transition-colors"><Globe size={18} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-urbanist text-xl font-bold mb-6">Quick Links</h4>
                        <ul className="flex flex-col gap-3 font-mulish text-borderLight">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
                            <li><Link to="/blog" className="hover:text-primary transition-colors">Latest News</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Working Hours */}
                    <div>
                        <h4 className="text-white font-urbanist text-xl font-bold mb-6">Working Hours</h4>
                        <ul className="flex flex-col gap-3 font-mulish text-borderLight">
                            <li className="flex justify-between border-b border-darkAccent pb-2">
                                <span>Monday - Friday</span> <span>08:00 - 20:00</span>
                            </li>
                            <li className="flex justify-between border-b border-darkAccent pb-2">
                                <span>Saturday</span> <span>09:00 - 18:00</span>
                            </li>
                            <li className="flex justify-between">
                                <span>Sunday</span> <span>Closed</span>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div>
                        <h4 className="text-white font-urbanist text-xl font-bold mb-6">Contact Us</h4>
                        <ul className="flex flex-col gap-4 font-mulish text-borderLight">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                                <span>123 Medical Avenue, Health Care District, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-primary shrink-0" />
                                <a href="mailto:contact@axiommedical.com" className="hover:text-white transition-colors">contact@axiommedical.com</a>
                            </li>
                            <li className="flex items-center gap-3 mt-4">
                                <div className="bg-primary/20 p-3 rounded-full text-primary"><PhoneCall size={24} /></div>
                                <div>
                                    <div className="text-sm">Call us now</div>
                                    <a href="tel:5551234567" className="text-white font-urbanist font-bold text-lg hover:text-primary transition-colors">555-123-4567</a>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom copyright */}
                <div className="border-t border-darkAccent pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-textMuted font-mulish text-sm">© 2026 Axiom Medical. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-textMuted font-mulish">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
