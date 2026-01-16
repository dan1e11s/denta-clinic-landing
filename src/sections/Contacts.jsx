import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Button from '../components/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contacts = () => {
    return (
        <SectionWrapper id="contacts" className="bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Contact Info & Map */}
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-6">Контакты</h2>
                        <div className="space-y-6 mb-8">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Адрес</h4>
                                    <p className="text-slate-600">г. Москва, ул. Ленина, д. 1</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Телефон</h4>
                                    <p className="text-slate-600">+7 (999) 123-45-67</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-primary shrink-0">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800">Режим работы</h4>
                                    <p className="text-slate-600">Пн-Пт: 9:00 - 21:00 <br /> Сб-Вс: 10:00 - 18:00</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl overflow-hidden h-64 lg:h-80 shadow-lg relative z-0">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.513093226759!2d37.6173!3d55.7558!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQ1JzIwLjkiTiAzN8KwMzcnMDIuMyJF!5e0!3m2!1sen!2sru!4v1634567890123!5m2!1sen!2sru"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                title="Map"
                            ></iframe>
                        </div>
                    </div>

                    {/* Appointment Form */}
                    <div id="appointment" className="bg-slate-50 p-8 lg:p-12 rounded-3xl border border-slate-100 shadow-sm">
                        <h3 className="text-2xl font-bold text-slate-800 mb-2">Записаться на приём</h3>
                        <p className="text-slate-600 mb-8">Оставьте свои данные, и мы перезвоним вам в течение 15 минут.</p>

                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Ваше имя</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="Иван Иванов"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Номер телефона</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    placeholder="+7 (___) ___-__-__"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Сообщение (необязательно)</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                    placeholder="Беспокоит зуб мудрости..."
                                ></textarea>
                            </div>

                            <Button variant="primary" className="w-full py-4 text-lg">
                                Отправить заявку
                            </Button>

                            <p className="text-xs text-slate-400 text-center mt-4">
                                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </SectionWrapper>
    );
};

export default Contacts;
