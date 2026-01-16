import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 lg:py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

                    {/* Column 1: Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                                D
                            </div>
                            <span className="text-xl font-bold text-white">
                                Denta<span className="text-primary">Clinic</span>
                            </span>
                        </div>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Современная стоматология для всей семьи. Мы заботимся о вашей улыбке с 2010 года.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                                <Twitter size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Nav */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Навигация</h4>
                        <ul className="space-y-3">
                            <li><a href="#hero" className="hover:text-primary transition-colors">Главная</a></li>
                            <li><a href="#services" className="hover:text-primary transition-colors">Услуги</a></li>
                            <li><a href="#doctors" className="hover:text-primary transition-colors">Врачи</a></li>
                            <li><a href="#prices" className="hover:text-primary transition-colors">Цены</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Услуги</h4>
                        <ul className="space-y-3">
                            <li><a href="#" className="hover:text-primary transition-colors">Терапия</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Хирургия</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Имплантация</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Ортодонтия</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contacts */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-6">Контакты</h4>
                        <ul className="space-y-3 text-slate-400">
                            <li>г. Москва, ул. Ленина, д. 1</li>
                            <li>+7 (999) 123-45-67</li>
                            <li>info@dentaclinic.ru</li>
                            <li>Пн-Вс: 9:00 - 21:00</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>© {new Date().getFullYear()} DentaClinic. Все права защищены.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Политика конфиденциальности</a>
                        <a href="#" className="hover:text-white transition-colors">Договор оферты</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
