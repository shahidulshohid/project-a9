

import SingleCoupon from "../SingleCoupon/SingleCoupon";
import { useLoaderData } from "react-router-dom";

const BrandDetails = () => {
    const singleData = useLoaderData()
    // console.log(singleData)
    return (
        <div className="mt-12 mb-24">
           <div className="text-center flex flex-col items-center gap-4">
           <h2 className="text-3xl font-bold">{singleData.brand_name}</h2>
            <div>
                <img className="w-[300px] h-[150px] rounded-xl" src={singleData.brand_logo} alt="" />
            </div>
            <div className="flex gap-12">
            <div className="rating">
              <input type="radio" name="rating-1" className="mask mask-star" />
              <input
                type="radio"
                name="rating-1"
                className="mask mask-star"
                defaultChecked
              />
              <input type="radio" name="rating-1" className="mask mask-star text-2xl" />
              <input type="radio" name="rating-1" className="mask mask-star text-2xl" />
              <input type="radio" name="rating-1" className="mask mask-star text-2xl" />
            </div>
            <div>
            <p className="text-2xl font-semibold">{singleData.rating}</p>
            </div>
          </div>
           </div>
            <div className="flex justify-center items-center mt-10 gap-6">
            {
               singleData.coupons.map((singleCoupon, idx) => <SingleCoupon key={idx} singleCoupon={singleCoupon} brandLink={singleData.shop_link}></SingleCoupon>) 
            }
            </div>
        </div>
    );
};

export default BrandDetails;