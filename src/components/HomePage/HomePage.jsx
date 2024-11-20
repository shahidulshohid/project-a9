import teamImg1 from '../../assets/team1.jpg'
import teamImg2 from '../../assets/team2.jpg'
import teamImg4 from '../../assets/team4.jpg'
import teamImg5 from '../../assets/team5.jpg'
import teamImg6 from '../../assets/team6.jpg'
import teamImg7 from '../../assets/team7.jpg'
import teamImg8 from '../../assets/team8.jpg'
import teamImg9 from '../../assets/team9.jpg'

import Marquee from "react-fast-marquee";
import 'animate.css';
import React from "react";
import Banner from "../Banner/Banner";
import { NavLink, useLoaderData } from "react-router-dom";
import { CiFacebook } from "react-icons/ci";
import { FaBehance, FaInstagram, FaLinkedin, FaPinterest, FaTelegram, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";

const HomePage = () => {
  const data = useLoaderData();
  return (
    <div>
      <Banner></Banner>
      <section className="my-16">
        <h1 className="text-4xl text-center font-bold mt-12 mb-6 animate__animated animate__bounce animate__zoomIn animate__slower 	3s">
          Top Brands
        </h1>
        <Marquee pauseOnHover={true}>
          {data.map((logo) => (
            <div key={logo.id} className="flex flex-col mr-3">
              <NavLink to={`/brands/${logo.id}`}>
                <img
                  className="w-[200px] h-[100px] rounded-xl"
                  src={logo.brand_logo}
                  alt=""
                />
              </NavLink>
              <h1 className="text-xl font-semibold text-center">
                {logo.brand_name}
              </h1>
              <p className="text-sm text-center font-semibold">
                {logo.category}
              </p>
              <div className="flex justify-center gap-5 items-center">
                <h4 className="text-sm">Rating</h4>
                <p className="text-sm">{logo.rating}</p>
              </div>
            </div>
          ))}
        </Marquee>
      </section>
      {/* extra social section  */}
      <section>
      <h1 className="text-4xl text-center font-bold mt-12 mb-6">
      Visit with social site
        </h1>
        <Marquee pauseOnHover={true}>
        <div className="flex flex-wrap bg-gray-200 p-4 gap-4">
        <NavLink to='https://www.facebook.com/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><CiFacebook  size={25}/>Facebook</button></NavLink>
        <NavLink to='https://x.com/home?lang=en' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaTwitter size={25}/>Twitter</button></NavLink>
        <NavLink to='https://www.instagram.com/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaInstagram size={25}/>Instagram</button></NavLink>
        <NavLink to='https://www.linkedin.com/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaLinkedin size={25}/>Linkedin</button></NavLink>
        <NavLink to='https://www.pinterest.com/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaPinterest size={25}/>Pinterest</button></NavLink>
        <NavLink to='https://www.whatsapp.com/' target="_blank"> <button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaWhatsapp size={25}/>WhatsApp</button></NavLink>
        <NavLink to='https://telegram.org/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaTelegram size={25}/>Telegram</button></NavLink>
        <NavLink to='https://www.youtube.com/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaYoutube size={25}/>Youtube</button></NavLink>
        <NavLink to='https://www.behance.net/' target="_blank"><button  className="flex gap-1 rounded-xl items-center bg-purple-400 p-4 text-xl text-black"><FaBehance size={25}/>Behance</button></NavLink>
        </div>
        </Marquee>
      </section>
      <section>
        <h1 className="text-4xl text-center font-bold mt-12 mb-6">
          Brands on Sell
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {data.map(
            (item) =>
              item.isSaleOn && (
                <div key={item.id}>
                  <div className="card bg-base-100 shadow-xl">
                    <div className="border rounded-xl p-4">
                        <div>
                            <img className="w-full h-[200px] rounded-xl" src={item.brand_logo} alt="" />
                        </div>
                      <h2 className="card-title text-2xl mt-3">{item.brand_name}</h2>
                      <p className="text-lg font-semibold">Total Coupons: {item.coupons.length}</p>
                      <p className="text-lg">{item.category}</p>
                    </div>
                  </div>
                </div>
              )
          )}
        </div>
      </section>
      {/* extra meet our team section  */}
      <section className=' mt-24 mb-12'>
        <h1 className="text-4xl text-center font-bold mt-12 mb-6">
          Meet Our Team
        </h1>
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 border p-5 rounded-xl bg-gray-100'>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg1} alt="" />
            <h1 className='text-xl'>Ethan Parker</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg2} alt="" />
            <h1 className='text-xl'>Liam Johnson</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg4} alt="" />
            <h1 className='text-xl'>Emma Brown</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg5} alt="" />
            <h1 className='text-xl'>Olivia Wilson</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg6} alt="" />
            <h1 className='text-xl'>James Taylor</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg7} alt="" />
            <h1 className='text-xl'>Charlotte Moore</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg8} alt="" />
            <h1 className='text-xl'>Lucas Thompson</h1>
          </div>
          <div className='border-2 p-2 rounded-xl'>
            <img className='w-full h-[200px] object-fill rounded-xl transform-transition duration-300 hover:scale-110' src={teamImg9} alt="" />
            <h1 className='text-xl'>Brown ali</h1>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
