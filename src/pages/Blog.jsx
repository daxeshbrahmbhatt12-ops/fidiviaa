import { motion } from 'framer-motion';
import { ArrowRight, Clock, UserCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
    { img: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=600", tag: "Health Tips", title: "10 Daily Habits for a Stronger Immune System", desc: "Discover simple lifestyle changes that can remarkably bolster your body's natural defenses against illness.", author: "Dr. James Smith", date: "Oct 12, 2026" },
    { img: "https://images.unsplash.com/photo-1542884748-2b87b36c6b90?auto=format&fit=crop&q=80&w=600", tag: "Cardiology", title: "Understanding Heart Health in Your 40s", desc: "A comprehensive guide to cardiovascular maintenance when middle age arrives.", author: "Dr. Sarah Jenkins", date: "Sep 28, 2026" },
    { img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=600", tag: "Innovation", title: "How AI is changing modern diagnostics", desc: "Explore the cutting-edge technology that is allowing doctors to detect diseases earlier than ever.", author: "Tech Team", date: "Sep 15, 2026" },
    { img: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=600", tag: "Nutrition", title: "The Anti-Inflammatory Diet Guide", desc: "Foods that heal vs foods that hurt. Your complete starter toolkit for eating better.", author: "Dr. L. Robinson", date: "Aug 02, 2026" },
];

const Blog = () => {
    return (
        <div className="overflow-hidden">
            <section className="bg-iceBlue py-24 text-center">
                <h1 className="text-5xl lg:text-7xl font-urbanist font-bold text-darkAccent mb-6">Latest Health Stories</h1>
                <p className="text-lg text-textMuted max-w-2xl mx-auto">
                    Read our expert insights, clinic news, and helpful tips to maintain your healthiest life.
                </p>
            </section>

            <section className="container mx-auto px-4 lg:px-8 py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {blogPosts.map((post, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: (idx % 2) * 0.2 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-[30px] mb-6 h-72">
                                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute top-4 left-4 bg-white text-primary font-bold font-urbanist text-sm px-4 py-2 rounded-full">
                                    {post.tag}
                                </div>
                            </div>

                            <div className="flex gap-4 items-center text-textMuted text-sm font-mulish mb-4">
                                <span className="flex items-center gap-1"><UserCircle size={16} /> {post.author}</span>
                                <span className="flex items-center gap-1"><Clock size={16} /> {post.date}</span>
                            </div>

                            <h3 className="text-2xl font-bold font-urbanist text-darkAccent mb-3 group-hover:text-primary transition-colors">{post.title}</h3>
                            <p className="text-textMuted mb-4 line-clamp-2">{post.desc}</p>

                            <Link to="/blog" className="inline-flex items-center gap-2 text-primary font-bold hover:text-darkAccent transition-colors text-sm">
                                Read Article <ArrowRight size={16} />
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};
export default Blog;
