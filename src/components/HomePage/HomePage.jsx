
import Marquee from "react-fast-marquee";
import React from 'react';
import Banner from '../Banner/Banner';
import { useLoaderData } from 'react-router-dom';

const HomePage = () => {
    const data = useLoaderData()
    console.log(data)
    return (
        <div>
            <Banner></Banner>
            <section>
                <h1 className="text-4xl text-center font-bold mt-12 mb-6">Top Brands</h1>
           <div className='flex gap-5'>
           {
                data.map(logo => 
                    <Marquee pauseOnHover={true} key={logo.id}>
                    <div className="flex flex-col">
                    <img className='w-[200px] h-[100px]' src={logo.brand_logo} alt="" />
                    <h1>{logo.brand_name}</h1>
                    </div>
                    </Marquee>)
            }
           </div>
            </section>
        </div>
    );
};

export default HomePage;