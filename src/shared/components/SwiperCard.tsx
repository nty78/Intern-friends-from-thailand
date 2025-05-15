// Slider.tsx
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.min.css';

interface Guide {
  name: string;
  role: string;
  image: string;
}

interface SliderProps {
  guides: Guide[];
}

const Slider = ({ guides }: SliderProps) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <Swiper
        spaceBetween={50}
        slidesPerView={3}
        navigation
        loop
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 10 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 50 },
        }}
      >
        {guides.map((guide, index) => (
          <SwiperSlide key={index} className="bg-white shadow-lg rounded-lg overflow-hidden">
            <img src={guide.image} alt={guide.name} className="w-full h-56 object-cover" />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{guide.name}</h3>
              <p className="text-gray-600">{guide.role}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;


