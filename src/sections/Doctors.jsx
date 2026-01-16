import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Button from '../components/Button';

const doctors = [
    {
        name: 'Др. Иван Петров',
        role: 'Главный врач, Хирург',
        exp: '15 лет',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Др. Анна Сидорова',
        role: 'Ортодонт',
        exp: '8 лет',
        image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Др. Елена Кузнецова',
        role: 'Терапевт',
        exp: '10 лет',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    },
    {
        name: 'Др. Сергей Волков',
        role: 'Имплантолог',
        exp: '12 лет',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    }
];

const Doctors = () => {
    return (
        <SectionWrapper id="doctors" className="bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="max-w-xl">
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Наши специалисты</h2>
                        <div className="w-20 h-1.5 bg-primary rounded-full mb-6"></div>
                        <p className="text-slate-600">
                            В нашей клинике работают врачи высшей категории, регулярно повышающие свою квалификацию.
                        </p>
                    </div>

                    <div className="hidden md:flex gap-2">
                        {/* Custom navigation buttons could go here */}
                    </div>
                </div>

                <Swiper
                    modules={[Navigation, Pagination, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 5000 }}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-12"
                >
                    {doctors.map((doctor, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 h-full group">
                                <div className="relative h-80 overflow-hidden">
                                    <img
                                        src={doctor.image}
                                        alt={doctor.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <Button variant="primary" className="w-full text-sm py-2">
                                            Записаться
                                        </Button>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-slate-800 mb-1">{doctor.name}</h3>
                                    <p className="text-primary font-medium mb-2">{doctor.role}</p>
                                    <p className="text-sm text-slate-500">Опыт работы: {doctor.exp}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </SectionWrapper>
    );
};

export default Doctors;
