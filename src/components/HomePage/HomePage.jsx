
import Marquee from "react-fast-marquee";
import React from 'react';
import Banner from '../Banner/Banner';
import { NavLink, useLoaderData } from 'react-router-dom';

const HomePage = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            <Banner></Banner>
            <section>
                <h1 className="text-4xl text-center font-bold mt-12 mb-6">Top Brands</h1>
           <Marquee pauseOnHover={true}>
           {
              data.map(logo => 
              <div key={logo.id} className="flex flex-col mr-3">
              <NavLink to={`/brands/${logo.id}`}><img className='w-[200px] h-[100px] rounded-xl' src={logo.brand_logo} alt="" /></NavLink>
              <h1 className="text-xl font-semibold text-center">{logo.brand_name}</h1>
              <p className="text-sm text-center font-semibold">{logo.category}</p>
              <div className="flex justify-center gap-5 items-center">
                <h4 className="text-sm">Rating</h4>
              <p className="text-sm">{logo.rating}</p>
              </div>
              </div>
              )
            }
            </Marquee>
            </section>
        </div>
    );
};

export default HomePage;
