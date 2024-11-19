import React from "react";
import 'animate.css';
import { NavLink } from "react-router-dom";


const SingleBrand = ({ single }) => {
  const { brand_logo, brand_name, rating, description, isSaleOn, id} = single;
  return (
    <div>
      <div className="card card-compact bg-base-100 mx-auto w-6/12 border p-5 my-6">
        <figure>
          <img className="h-[300px] w-full" src={brand_logo} alt="" />
        </figure>
        <div className="card-body">
          <div className="flex gap-24 mb-3">
          <h2 className="card-title text-2xl font-bold">{brand_name}</h2>
          <input className="border-2 w-1/2 rounded-lg p-2 text-lg" type="text" placeholder="search"/>
          </div>
          <p className="text-lg font-semibold">{description}</p>
          <div className="flex gap-12 my-3">
            <div className="rating">
              <input type="radio" name="rating-1" className="mask mask-star" />
              <input
                type="radio"
                name="rating-1"
                className="mask mask-star"
                defaultChecked
              />
              <input type="radio" name="rating-1" className="mask mask-star" />
              <input type="radio" name="rating-1" className="mask mask-star" />
              <input type="radio" name="rating-1" className="mask mask-star" />
            </div>
            <div>
            <p className="text-xl font-semibold">{rating}</p>
            </div>
          </div>
          <div className="card-actions justify-start">
          <NavLink to={`/brands/${id}`}><button className="btn btn-primary text-lg">View Coupons</button></NavLink>
          </div>
          {
            isSaleOn && <p className="animate__animated animate__bounce animate__bounce animate__infinite text-center text-xl font-semibold text-green-500">Sales is on</p>
          }
        </div>
      </div>
    </div>
  );
};

export default SingleBrand;
