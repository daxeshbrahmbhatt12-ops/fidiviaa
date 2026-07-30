import { motion, useScroll, useTransform } from 'framer-motion';
import { Pill, HeartPulse, Stethoscope, Microscope, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const Home = () => {
    return (
        <div className="overflow-hidden">

            {/* Hero Section */}
            <section className="container mx-auto px-4 lg:px-8 pt-8 pb-20">
                <div className="bg-iceBlue rounded-[40px] px-8 lg:px-16 py-16 lg:py-24 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12">
                    <div className="relative z-10 w-full lg:w-1/2">
                        <motion.h1
                            initial="hidden" animate="visible" variants={fadeIn}
                            className="text-5xl lg:text-7xl font-urbanist font-bold text-darkAccent leading-tight mb-6"
                        >
                            Expert care for <br /><span className="text-primary hover-lift inline-block">your health</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }}
                            className="text-lg text-textMuted mb-10 max-w-lg"
                        >
                            We provide comprehensive medical services to ensure your well-being. Book your visit today and experience modern healthcare.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Link to="/contact" className="bg-primary hover:bg-darkAccent text-white px-8 py-4 rounded-fullbtn font-semibold transition-all hover-lift shadow-lg">
                                Book a Visit
                            </Link>
                            <Link to="/services" className="bg-white hover:bg-gray-50 text-darkAccent px-8 py-4 rounded-fullbtn font-semibold transition-all hover-lift shadow-sm border border-gray-100">
                                Our Services
                            </Link>
                        </motion.div>
                    </div>

                    <div className="relative z-10 w-full lg:w-1/2 flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Using a placeholder since user wants rich stock-like photography placeholders */}
                            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" alt="Doctor" className="rounded-[30px] shadow-2xl max-w-full h-auto object-cover" />

                            {/* Floating Stat Card */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8 }}
                                className="absolute -bottom-10 -left-10 bg-white p-6 rounded-[20px] shadow-xl flex items-center gap-4 border border-gray-100"
                            >
                                <div className="bg-iceBlue p-3 rounded-full text-primary">
                                    <HeartPulse size={30} />
                                </div>
                                <div>
                                    <div className="font-urbanist font-bold text-2xl text-darkAccent">45k+</div>
                                    <div className="text-textMuted font-mulish text-sm">Patients cared for</div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid Section */}
            <section className="container mx-auto px-4 lg:px-8 py-10">
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 rounded-[30px] shadow-sm border border-borderLight overflow-hidden"
                    initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
                >
                    {/* Card 1 */}
                    <motion.div variants={fadeIn} className="bg-white p-10 border-b lg:border-b-0 lg:border-r border-borderLight hover:bg-iceBlue transition-colors group cursor-pointer">
                        <Stethoscope size={40} className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h4 className="font-urbanist text-2xl font-bold text-darkAccent mb-3">Complete care</h4>
                        <p className="text-textMuted text-sm leading-relaxed">Comprehensive diagnosis and treatment paths for all your needs.</p>
                    </motion.div>
                    {/* Card 2 */}
                    <motion.div variants={fadeIn} className="bg-white p-10 border-b lg:border-b-0 lg:border-r border-borderLight hover:bg-iceBlue transition-colors group cursor-pointer">
                        <Pill size={40} className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h4 className="font-urbanist text-2xl font-bold text-darkAccent mb-3">Expert guidance</h4>
                        <p className="text-textMuted text-sm leading-relaxed">Our specialists are here to guide you through every step of recovery.</p>
                    </motion.div>
                    {/* Card 3 */}
                    <motion.div variants={fadeIn} className="bg-white p-10 border-b md:border-b-0 md:border-r border-borderLight hover:bg-iceBlue transition-colors group cursor-pointer">
                        <HeartPulse size={40} className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h4 className="font-urbanist text-2xl font-bold text-darkAccent mb-3">Healthy living</h4>
                        <p className="text-textMuted text-sm leading-relaxed">Promoting sustainable lifestyle habits to keep you in great shape.</p>
                    </motion.div>
                    {/* Card 4 */}
                    <motion.div variants={fadeIn} className="bg-white p-10 hover:bg-iceBlue transition-colors group cursor-pointer">
                        <Microscope size={40} className="text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                        <h4 className="font-urbanist text-2xl font-bold text-darkAccent mb-3">Modern tools</h4>
                        <p className="text-textMuted text-sm leading-relaxed">Equipped with the latest technology for precise treatments.</p>
                    </motion.div>
                </motion.div>
            </section>

            {/* Vision / About Section */}
            <section className="container mx-auto px-4 lg:px-8 py-24 relative">
                <div className="absolute top-10 left-0 w-full text-center opacity-5 pointer-events-none overflow-hidden pb-10">
                    <span className="text-[12rem] font-urbanist font-bold text-primary whitespace-nowrap">Health Hub</span>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
                        className="w-full lg:w-1/2"
                    >
                        <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Lab Research" className="rounded-[30px] shadow-2xl object-cover h-[500px] w-full" />
                    </motion.div>

                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
                        className="w-full lg:w-1/2"
                    >
                        <h5 className="text-primary font-mulish font-bold uppercase tracking-wider text-sm mb-4">Our Vision</h5>
                        <motion.h2 variants={fadeIn} className="text-4xl lg:text-5xl font-urbanist font-bold text-darkAccent leading-tight mb-6">
                            We provide & enhance <br />medical journeys
                        </motion.h2>
                        <motion.p variants={fadeIn} className="text-textMuted mb-8 text-lg">
                            Dedicated to clinical excellence, our medical professionals offer personalized paths to wellness using state-of-the-art procedures.
                        </motion.p>

                        <div className="space-y-4 mb-10">
                            <motion.div variants={fadeIn} className="flex items-center gap-3">
                                <CheckCircle2 className="text-primary" size={24} />
                                <span className="font-urbanist font-semibold text-lg text-darkAccent">Over 20 years of medical excellence</span>
                            </motion.div>
                            <motion.div variants={fadeIn} className="flex items-center gap-3">
                                <CheckCircle2 className="text-primary" size={24} />
                                <span className="font-urbanist font-semibold text-lg text-darkAccent">Award-winning team of specialists</span>
                            </motion.div>
                            <motion.div variants={fadeIn} className="flex items-center gap-3">
                                <CheckCircle2 className="text-primary" size={24} />
                                <span className="font-urbanist font-semibold text-lg text-darkAccent">Cutting-edge technological facilities</span>
                            </motion.div>
                        </div>

                        <motion.div variants={fadeIn}>
                            <Link to="/about" className="inline-flex items-center gap-2 text-primary font-bold hover:text-darkAccent transition-colors text-lg group">
                                Discover More <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* Inner CTA Banner */}
            <section className="container mx-auto px-4 lg:px-8 py-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
                    className="bg-primary rounded-[40px] px-8 lg:px-20 py-16 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between gap-10 shadow-xl overflow-hidden relative"
                    style={{ backgroundImage: 'radial-gradient(circle at top right, #00C1D9, #00A8BC)' }}
                >
                    <div className="relative z-10 w-full lg:w-2/3">
                        <h2 className="text-4xl lg:text-5xl font-urbanist font-bold text-white leading-tight mb-4">
                            Prioritize your health with expert care
                        </h2>
                        <p className="text-iceBlue text-lg">Don't wait until it's too late. Schedule your routine checkup today.</p>
                    </div>
                    <div className="relative z-10 w-full lg:w-1/3 flex lg:justify-end">
                        <Link to="/contact" className="bg-white hover:bg-iceBlue text-primary px-8 py-4 rounded-fullbtn font-bold transition-all hover-lift whitespace-nowrap shadow-md">
                            Book an Appointment
                        </Link>
                    </div>
                </motion.div>
            </section>

            {/* Testimonials & Counters Preview */}
            <section className="bg-iceBlue mt-16 py-24">
                <div className="container mx-auto px-4 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl lg:text-5xl font-urbanist font-bold text-darkAccent mb-4">What our patients say</h2>
                    </div>

                    <motion.div
                        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20"
                    >
                        {/* Review 1 */}
                        <motion.div variants={fadeIn} className="bg-white p-8 rounded-[30px] border border-borderLight hover-lift">
                            <div className="flex gap-1 text-[#FFB800] mb-4">★★★★★</div>
                            <p className="text-textMuted mb-6 italic">"The team here is incredibly attentive. They explained every step of my procedure and made me feel completely comfortable."</p>
                            <div className="font-urbanist font-bold text-darkAccent">- Sarah Jenkins</div>
                        </motion.div>
                        {/* Review 2 */}
                        <motion.div variants={fadeIn} className="bg-white p-8 rounded-[30px] border border-borderLight hover-lift">
                            <div className="flex gap-1 text-[#FFB800] mb-4">★★★★★</div>
                            <p className="text-textMuted mb-6 italic">"Modern facilities and extremely experienced doctors. I wouldn't trust my family's health with anyone else."</p>
                            <div className="font-urbanist font-bold text-darkAccent">- David Robinson</div>
                        </motion.div>
                        {/* Review 3 */}
                        <motion.div variants={fadeIn} className="bg-white p-8 rounded-[30px] border border-borderLight hover-lift">
                            <div className="flex gap-1 text-[#FFB800] mb-4">★★★★★</div>
                            <p className="text-textMuted mb-6 italic">"From the moment I walked in, the front desk staff was welcoming, and the doctors were extremely professional."</p>
                            <div className="font-urbanist font-bold text-darkAccent">- Emily Carter</div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default Home;
