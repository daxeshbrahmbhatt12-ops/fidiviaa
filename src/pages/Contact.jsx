import { motion } from 'framer-motion';
import { Mail, MapPin, PhoneCall } from 'lucide-react';

const Contact = () => {
    return (
        <div className="overflow-hidden">
            <section className="bg-iceBlue py-24 text-center">
                <h1 className="text-5xl lg:text-7xl font-urbanist font-bold text-darkAccent mb-6">Contact Us</h1>
                <p className="text-lg text-textMuted max-w-2xl mx-auto">
                    We are here to answer any questions you have. Reach out to our team via phone, email, or physically visit our central clinic.
                </p>
            </section>

            <section className="container mx-auto px-4 lg:px-8 py-20 flex flex-col lg:flex-row gap-16">

                {/* Contact Info */}
                <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/3 space-y-8">
                    <h2 className="text-4xl font-urbanist font-bold text-darkAccent mb-8">Get in touch</h2>

                    <div className="flex items-start gap-5">
                        <div className="bg-iceBlue p-4 rounded-full text-primary"><MapPin size={24} /></div>
                        <div>
                            <h4 className="font-urbanist font-bold text-xl text-darkAccent">Our Location</h4>
                            <p className="text-textMuted mt-1">123 Medical Avenue, Health Care District, NY 10001, United States</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="bg-iceBlue p-4 rounded-full text-primary"><PhoneCall size={24} /></div>
                        <div>
                            <h4 className="font-urbanist font-bold text-xl text-darkAccent">Call Us</h4>
                            <p className="text-textMuted mt-1">General: 555-123-4567</p>
                            <p className="text-textMuted">Emergencies: 555-987-6543</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-5">
                        <div className="bg-iceBlue p-4 rounded-full text-primary"><Mail size={24} /></div>
                        <div>
                            <h4 className="font-urbanist font-bold text-xl text-darkAccent">Email Us</h4>
                            <p className="text-textMuted mt-1">appointments@axiommedical.com</p>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-2/3 bg-white p-10 rounded-[30px] border border-borderLight shadow-sm">
                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-darkAccent mb-2">First Name</label>
                                <input type="text" className="w-full bg-iceBlue/50 border border-borderLight rounded-fullbtn px-5 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-darkAccent mb-2">Last Name</label>
                                <input type="text" className="w-full bg-iceBlue/50 border border-borderLight rounded-fullbtn px-5 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-semibold text-darkAccent mb-2">Email Address</label>
                                <input type="email" className="w-full bg-iceBlue/50 border border-borderLight rounded-fullbtn px-5 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-darkAccent mb-2">Phone Number</label>
                                <input type="text" className="w-full bg-iceBlue/50 border border-borderLight rounded-fullbtn px-5 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="555-..." />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-darkAccent mb-2">Message</label>
                            <textarea rows="5" className="w-full bg-iceBlue/50 border border-borderLight rounded-2xl px-5 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="How can we help you?"></textarea>
                        </div>

                        <button className="bg-primary hover:bg-darkAccent text-white px-8 py-4 rounded-fullbtn font-bold transition-all hover-lift shadow-lg w-full md:w-auto">
                            Send Message
                        </button>
                    </form>
                </motion.div>
            </section>
        </div>
    );
};
export default Contact;
