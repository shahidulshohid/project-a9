

import {CopyToClipboard} from 'react-copy-to-clipboard';
import {toast } from 'react-toastify';

const SingleCoupon = ({ singleCoupon, brandLink }) => {

    const handleCopy = ()=>{
        toast.success('Copy is successful', {
            position:'top-center',
            autoClose:1500
        })
    }
    const handleClick = () => {
        window.open(brandLink, `_blank`)
    }
  return (
    <div className="card w-96 bg-purple-400">
      <div className="card-body text-center">
        <h2 className="text-2xl text-black">{singleCoupon.coupon_code}</h2>
        <p className="text-xl text-gray-900">{singleCoupon.coupon_type}</p>
        <p className="text-xl text-gray-900">{singleCoupon.description}</p>
        <p className="text-xl text-gray-900">{singleCoupon.expiry_date}</p>
        <p className="text-xl text-gray-900">{singleCoupon.condition}</p>
        <div className="card-actions justify-center gap-12 mt-4">
          <button onClick={handleClick} className="badge badge-outline p-3 text-sm font-semibold">Use Now</button>
          <CopyToClipboard text={singleCoupon.coupon_code}>
          <button onClick={handleCopy} className="badge badge-outline p-3 text-sm font-semibold">Copy Code</button>
          </CopyToClipboard>
        </div>
      </div>
    </div>
  );
};

export default SingleCoupon;
