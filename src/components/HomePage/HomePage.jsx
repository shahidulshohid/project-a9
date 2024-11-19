import Marquee from "react-fast-marquee";
import 'animate.css';
import React from "react";
import Banner from "../Banner/Banner";
import { NavLink, useLoaderData } from "react-router-dom";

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
    </div>
  );
};

export default HomePage;
