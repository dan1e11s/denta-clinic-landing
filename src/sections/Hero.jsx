import React from 'react';
import Button from '../components/Button';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-50/50 -skew-x-12 translate-x-20 z-0 hidden lg:block" />
            <div className="absolute top-20 left-10 w-64 h-64 bg-teal-100/30 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
                            Ведущая клиника города
                        </span>
                        <h1 className="text-4xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
                            Современная <span className="text-primary">стоматология</span> для всей семьи
                        </h1>
                        <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
                            Мы используем передовые технологии и индивидуальный подход, чтобы ваша улыбка была здоровой и красивой. Без боли и страха.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button href="#appointment" variant="primary" className="text-lg px-8 py-4">
                                Записаться на прием
                            </Button>
                            <Button href="#services" variant="outline" className="text-lg px-8 py-4">
                                Наши услуги
                            </Button>
                        </div>

                        <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-sm font-medium text-slate-500">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary" size={20} />
                                <span>Гарантия качества</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary" size={20} />
                                <span>Опытные врачи</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle2 className="text-primary" size={20} />
                                <span>Современное оборудование</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Image Content */}
                <div className="flex-1 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
                                alt="Стоматологический кабинет"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 }}
                            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 max-w-[200px]"
                        >
                            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 font-bold text-xl">
                                4.9
                            </div>
                            <div>
                                <p className="font-bold text-slate-800">Рейтинг</p>
                                <p className="text-xs text-slate-500">На основе 500+ отзывов</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
