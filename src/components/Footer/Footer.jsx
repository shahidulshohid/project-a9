
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="footer footer-center bg-orange-300 rounded-xl text-base-content p-10 my-12">
      <nav className="grid grid-flow-col gap-4">
        <a className="link link-hover">Brand</a>
        <a className="link link-hover">My profile</a>
        <a className="link link-hover">Our team</a>
        <a className="link link-hover">Contact</a>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4 text-2xl">
        <FaFacebook />
        <FaInstagram></FaInstagram>
        <FaTwitter></FaTwitter>
        <FaLinkedin></FaLinkedin>
        </div>
      </nav>
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by Coupon collection
          Industries Ltd
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
