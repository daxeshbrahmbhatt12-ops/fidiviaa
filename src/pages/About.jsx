import { motion } from 'framer-motion';
import { Users, Target, ShieldPlus } from 'lucide-react';

const About = () => {
    return (
        <div className="overflow-hidden">
            {/* Header */}
            <section className="bg-iceBlue py-24 text-center">
                <h1 className="text-5xl lg:text-7xl font-urbanist font-bold text-darkAccent mb-6">About Our Medical Hub</h1>
                <p className="text-lg text-textMuted max-w-2xl mx-auto">
                    We bring together industry-leading professionals, advanced technology, and a compassionate approach.
                </p>
            </section>

            {/* Main Content */}
            <section className="container mx-auto px-4 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-16">
                <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/2">
                    <img src="https://images.unsplash.com/photo-1551076805-e18690c5e561?auto=format&fit=crop&q=80&w=800" alt="Clinic Staff" className="rounded-[30px] shadow-2xl object-cover h-[600px] w-full" />
                </motion.div>

                <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="w-full lg:w-1/2">
                    <h2 className="text-4xl lg:text-5xl font-urbanist font-bold text-darkAccent mb-6">Built on trust and excellence</h2>
                    <p className="text-textMuted mb-8 text-lg">
                        For over two decades, Axiom Medical has remained committed to enhancing patient outcomes. Our team approaches every case with individualized precision.
                    </p>

                    <div className="flex gap-6 mb-8">
                        <div className="bg-primary/10 p-4 rounded-xl text-primary mt-1"><Users size={32} /></div>
                        <div>
                            <h4 className="text-2xl font-bold font-urbanist text-darkAccent mb-2">Dedicated Specialists</h4>
                            <p className="text-textMuted">Every doctor at Axiom Medical holds the highest credentials in their respective field.</p>
                        </div>
                    </div>

                    <div className="flex gap-6">
                        <div className="bg-primary/10 p-4 rounded-xl text-primary mt-1"><Target size={32} /></div>
                        <div>
                            <h4 className="text-2xl font-bold font-urbanist text-darkAccent mb-2">Patient-First Mission</h4>
                            <p className="text-textMuted">Our primary mission is to empower you to take charge of your health comfortably.</p>
                        </div>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};
export default About;
