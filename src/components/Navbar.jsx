import { Link, useLocation } from 'react-router-dom';
import { PhoneCall, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Blog', path: '/blog' },
        { name: 'Contact Us', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <header className="fixed top-0 w-full bg-white z-50 shadow-[0_4px_10px_rgba(0,0,0,0.05)] h-16">
            <div className="container mx-auto px-4 lg:px-8 h-full flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="bg-primary text-white font-urbanist font-bold text-2xl h-10 w-10 flex items-center justify-center rounded-[10px]">MD</div>
                    <span className="font-urbanist font-bold text-xl text-darkAccent hidden sm:block">Axiom Medical</span>
                </Link>

                {/* Desktop Menu */}
                <nav className="hidden md:flex items-center gap-6">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`font-mulish text-[15px] font-semibold transition-colors hover:text-primary ${isActive(link.path) ? 'text-primary' : 'text-textMuted'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Right Actions */}
                <div className="hidden lg:flex items-center gap-6">
                    <div className="flex items-center gap-2 text-darkAccent font-urbanist font-semibold">
                        <span className="bg-iceBlue p-2 rounded-full text-primary"><PhoneCall size={18} /></span>
                        <a href="tel:5551234567" className="hover:text-primary transition-colors">555-123-4567</a>
                    </div>
                    <Link to="/contact" className="bg-primary hover:bg-darkAccent text-white px-6 py-2 rounded-fullbtn font-semibold transition-all hover-lift">
                        Contact
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden text-darkAccent" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="absolute top-16 left-0 w-full bg-white shadow-xl flex flex-col items-center py-4 gap-4 md:hidden border-t">
                    {links.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`font-mulish text-[16px] font-semibold transition-colors ${isActive(link.path) ? 'text-primary' : 'text-textMuted'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-primary text-white px-6 py-2 rounded-fullbtn font-semibold mt-2">
                        Contact
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Navbar;
