import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, Sparkles, Map, ListTodo } from 'lucide-react';

export default function FeaturesShowcase() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 lg:mb-24"
                >
                    <span className="text-primary-600 font-semibold tracking-wider uppercase text-sm mb-4 block">
                        Discover Our Platform
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                        Everything You Need for<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-pink-500">
                            The Perfect Event
                        </span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
                >
                    {/* 1. Event Creation Animation */}
                    <motion.div variants={itemVariants} className="group cursor-pointer">
                        <Link to="/event-type" className="block h-full">
                            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div className="w-14 h-14 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center shadow-sm">
                                        <Sparkles className="w-8 h-8 text-pink-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Event Creation</h3>
                                        <p className="text-gray-700">Design your perfect Evite smoothly. Pick a template, add details, choose themes, and securely complete payment.</p>
                                    </div>
                                </div>

                                <motion.div
                                    className="absolute bottom-10 right-10 opacity-20 group-hover:opacity-100"
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <div className="text-[100px]">✨</div>
                                </motion.div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* 2. Shopping Animation */}
                    <motion.div variants={itemVariants} className="group cursor-pointer">
                        <Link to="/shopping" className="block h-full">
                            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-orange-100 to-red-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div className="w-14 h-14 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center shadow-sm">
                                        <ShoppingCart className="w-8 h-8 text-orange-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Shopping Experience</h3>
                                        <p className="text-gray-700">Explore premium return gifts, custom decorations, and themes like 'Netflix'. Keep everything hassle-free.</p>
                                    </div>
                                </div>

                                <motion.div
                                    className="absolute top-1/2 right-10 -translate-y-1/2 opacity-20 group-hover:opacity-100"
                                    animate={{ y: [0, -10, 0], scale: [1, 1.05, 1] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                >
                                    <div className="text-[120px]">🛍️</div>
                                </motion.div>
                            </div>
                        </Link>
                    </motion.div>

                    {/* 3. Who Are We (Roadmap) */}
                    <motion.div variants={itemVariants} className="group cursor-pointer">
                        <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-blue-100 to-cyan-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="w-14 h-14 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center shadow-sm">
                                    <Map className="w-8 h-8 text-blue-500" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Who Are We (Roadmap)</h3>
                                    <p className="text-gray-700">Follow our transparent roadmap. See how we help you map out your event flow seamlessly from start to finish.</p>
                                </div>
                            </div>

                            <motion.div
                                className="absolute right-8 top-12 opacity-20 group-hover:opacity-100"
                                animate={{ x: [0, 20, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                            >
                                <div className="text-[120px]">🗺️</div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* 4. My Events Tracking */}
                    <motion.div variants={itemVariants} className="group cursor-pointer">
                        <Link to="/dashboard" className="block h-full">
                            <div className="relative h-64 sm:h-80 rounded-3xl overflow-hidden bg-gradient-to-br from-green-100 to-emerald-100 p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2">
                                <div className="relative z-10 h-full flex flex-col justify-between">
                                    <div className="w-14 h-14 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center shadow-sm">
                                        <ListTodo className="w-8 h-8 text-green-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-900 mb-2">My Events Tracking</h3>
                                        <p className="text-gray-700">Once you send an Evite, you need this! Track RSVPs, monitor food preferences, and manage multiple past & upcoming events easily.</p>
                                    </div>
                                </div>

                                <motion.div
                                    className="absolute -right-4 bottom-4 opacity-20 group-hover:opacity-100"
                                    animate={{ y: [10, -10, 10] }}
                                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                >
                                    <div className="text-[120px]">📊</div>
                                </motion.div>
                            </div>
                        </Link>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
