import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Microscope, HeartPulse, Pill, ActivitySquare, Stethoscope, Baby } from 'lucide-react';

const servicesList = [
    { i: Stethoscope, title: "General Consultation", desc: "Thorough checkups to maintain your overall health and well-being." },
    { i: HeartPulse, title: "Cardiology", desc: "Comprehensive heart care with state-of-the-art diagnostic equipment." },
    { i: Baby, title: "Pediatrics", desc: "Gentle and specialized care tailored for infants and children." },
    { i: Microscope, title: "Lab Diagnostics", desc: "Fast and precise test results to quickly assess your condition." },
    { i: ActivitySquare, title: "Physiotherapy", desc: "Rehabilitative processes to restore strength, and mobility." },
    { i: Pill, title: "Pharmacy Services", desc: "In-house prescriptions and dedicated pharmacist consultations." }
];

const Services = () => {
    return (
        <div className="overflow-hidden">
            <section className="bg-iceBlue py-24 text-center">
                <h1 className="text-5xl lg:text-7xl font-urbanist font-bold text-darkAccent mb-6">Our Services</h1>
                <p className="text-lg text-textMuted max-w-2xl mx-auto">
                    We offer an extensive range of medical services to provide you with the best possible care from head to toe.
                </p>
            </section>

            <section className="container mx-auto px-4 lg:px-8 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesList.map((svc, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white p-10 rounded-[30px] border border-borderLight hover:border-primary hover:shadow-xl transition-all group"
                        >
                            <svc.i size={48} className="text-primary mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-2xl font-bold font-urbanist text-darkAccent mb-3">{svc.title}</h3>
                            <p className="text-textMuted">{svc.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className="container mx-auto px-4 lg:px-8 pb-24 text-center">
                <div className="bg-primary rounded-[40px] py-16 px-8 relative overflow-hidden">
                    <h2 className="text-4xl font-urbanist font-bold text-white mb-6 relative z-10">Need a specialized treatment?</h2>
                    <Link to="/contact" className="inline-block relative z-10 bg-white text-primary px-8 py-4 rounded-fullbtn font-bold hover:bg-iceBlue transition-colors shadow-lg">Contact Us Today</Link>
                </div>
            </section>
        </div>
    );
};
export default Services;
