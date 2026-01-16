import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { Stethoscope, Smile, Zap, Baby, ShieldCheck, Microscope } from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
    {
        icon: Stethoscope,
        title: 'Терапия',
        description: 'Лечение кариеса, пульпита и периодонтита. Восстановление формы зуба.',
    },
    {
        icon: Smile,
        title: 'Ортодонтия',
        description: 'Исправление прикуса брекетами и элайнерами. Красивая улыбка в любом возрасте.',
    },
    {
        icon: Microscope,
        title: 'Имплантация',
        description: 'Восстановление утраченных зубов с помощью современных имплантов.',
    },
    {
        icon: Zap,
        title: 'Отбеливание',
        description: 'Безопасное осветление эмали на 8-10 тонов. Профессиональная гигиена.',
    },
    {
        icon: ShieldCheck,
        title: 'Профилактика',
        description: 'Регулярные осмотры и чистка для предотвращения заболеваний полости рта.',
    },
    {
        icon: Baby,
        title: 'Детская стоматология',
        description: 'Бережное лечение молочных зубов. Адаптация ребенка к приему.',
    },
];

const Services = () => {
    return (
        <SectionWrapper id="services" className="bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Наши услуги</h2>
                    <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6"></div>
                    <p className="text-slate-600">
                        Мы предлагаем полный спектр стоматологических услуг для всей семьи. От профилактики до сложной хирургии.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-slate-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border border-slate-100 hover:border-primary/20"
                        >
                            <div className="w-14 h-14 bg-white rounded-xl shadow-sm text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
                            <p className="text-slate-500 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Services;
