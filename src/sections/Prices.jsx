import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import Button from '../components/Button';
import { Check } from 'lucide-react';

const prices = [
    {
        title: 'Терапия',
        price: 'от 2 500 ₽',
        features: ['Консультация врача', 'Лечение кариеса', 'Световая пломба', 'Анестезия'],
        recommended: false,
    },
    {
        title: 'Гигиена',
        price: '5 000 ₽',
        features: ['Ультразвуковая чистка', 'Air Flow', 'Полировка', 'Фторирование'],
        recommended: true,
    },
    {
        title: 'Отбеливание',
        price: '15 000 ₽',
        features: ['Система Zoom 4', 'Консультация', 'Подготовка эмали', 'Реминерализация'],
        recommended: false,
    },
];

const Prices = () => {
    return (
        <SectionWrapper id="prices" className="bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Наши цены</h2>
                    <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6"></div>
                    <p className="text-slate-600">
                        Прозрачное ценообразование без скрытых доплат.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {prices.map((item, index) => (
                        <div
                            key={index}
                            className={`rounded-3xl p-8 border hover:shadow-xl transition-all duration-300 flex flex-col relative ${item.recommended
                                    ? 'border-primary shadow-lg scale-105 bg-white z-10'
                                    : 'border-slate-100 bg-slate-50'
                                }`}
                        >
                            {item.recommended && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-sm font-bold px-4 py-1 rounded-full">
                                    Популярный выбор
                                </div>
                            )}
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                            <div className="text-3xl font-bold text-primary mb-6">{item.price}</div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {item.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-3 text-slate-600">
                                        <Check size={18} className="text-primary shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                variant={item.recommended ? 'primary' : 'outline'}
                                className="w-full justify-center"
                            >
                                Записаться
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default Prices;
