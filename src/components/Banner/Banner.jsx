import bannerImg1 from '../../assets/banner1.png'
import bannerImg2 from '../../assets/banner2.png'
import bannerImg3 from '../../assets/banner3.png'
import bannerImg4 from '../../assets/banner4.png'
import bannerImg5 from '../../assets/banner5.jpg'
import bannerImg6 from '../../assets/banner6.jpg'
import bannerImg7 from '../../assets/banner7.jpg'
import bannerImg8 from '../../assets/banner8.jpg'

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const Banner = () => {
  return (
    <div className='mt-12'>
    <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg1} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg2} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg3} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg4} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg5} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg6} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg7} alt="" />
    </SwiperSlide>
    <SwiperSlide>
        <img className='h-[350px] w-full object-cover rounded-xl' src={bannerImg8} alt="" />
    </SwiperSlide>
  </Swiper>
    </div>
  );
};

export default Banner;
