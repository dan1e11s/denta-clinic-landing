import React from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Star, Quote } from 'lucide-react';

const reviews = [
    {
        name: 'Анна М.',
        rating: 5,
        text: 'Великолепная клиника! Очень боялась лечить зубы, но врач Иван Петров успокоил и сделал всё абсолютно безболезненно. Теперь только сюда!',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200',
    },
    {
        name: 'Дмитрий К.',
        rating: 5,
        text: 'Делал чистку и отбеливание. Результат превзошел ожидания. Цены адекватные, сервис на высоте. Рекомендую всем знакомым.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    },
    {
        name: 'Марина С.',
        rating: 5,
        text: 'Приводила ребенка к детскому стоматологу. Врач нашла подход к сыну, он даже не плакал. Огромное спасибо за профессионализм!',
        image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    },
];

const Reviews = () => {
    return (
        <SectionWrapper id="reviews" className="bg-emerald-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-slate-800 mb-4">Отзывы пациентов</h2>
                    <div className="w-20 h-1.5 bg-primary rounded-full mx-auto mb-6"></div>
                </div>

                <Swiper
                    modules={[Pagination, Autoplay]}
                    spaceBetween={40}
                    slidesPerView={1}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 6000 }}
                    breakpoints={{
                        768: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-16"
                >
                    {reviews.map((review, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white rounded-3xl p-8 shadow-sm h-full flex flex-col relative">
                                <Quote size={48} className="absolute top-6 right-6 text-emerald-100 rotate-180" />

                                <div className="flex items-center gap-4 mb-6">
                                    <img
                                        src={review.image}
                                        alt={review.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-lg">{review.name}</h4>
                                        <div className="flex text-yellow-400 gap-1">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} size={16} fill="currentColor" />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <p className="text-slate-600 italic leading-relaxed flex-1">
                                    "{review.text}"
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </SectionWrapper>
    );
};

export default Reviews;
