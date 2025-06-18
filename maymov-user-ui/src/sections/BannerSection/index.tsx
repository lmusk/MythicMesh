import { Box } from "@mui/material";
import { Link } from "react-router";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
// assets
const CasinoBanner = "/assets/casino-banner.png";
const JackpotBanner = '/assets/jackpot-banner.png';
const IPLBanner = '/assets/ipl-banner.png';
const RollDice = '/assets/roll-dice.png';

export default function BannerSection() {
  const Banners = [
    {
      link: '/',
      image: CasinoBanner
    },
    {
      link: '/',
      image: JackpotBanner
    },
    {
      link: '/',
      image: IPLBanner
    },
    {
      link: '/',
      image: RollDice
    }
  ]
  return (
    <Swiper slidesPerView={1} loop={true} spaceBetween={15} modules={[Autoplay]}
      autoplay={{
        delay: 4000
      }} breakpoints={{
        768: {
          slidesPerView: 2,
        },
        1200: {
          slidesPerView: 3,
        },
      }}>
      {Banners.map((item) => (
        <SwiperSlide>
          <Link to={item.link}>
            <Box component="img" src={item.image} width="100%" sx={{ border: '1px solid #243e50', borderRadius: '10px' }} />
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}