
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className="footer footer-center bg-gray-500 text-base-content rounded p-10 my-12">
      <nav className="grid grid-flow-col gap-4">
        <a className="link link-hover">About us</a>
        <a className="link link-hover">Contact</a>
        <a className="link link-hover">Jobs</a>
        <a className="link link-hover">Press kit</a>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4">
        <FaFacebook />
        <FaInstagram></FaInstagram>
        <FaTwitter></FaTwitter>
        <FaLinkedin></FaLinkedin>
        </div>
      </nav>
      <aside>
        <p className="text-base-100">
          Copyright © {new Date().getFullYear()} - All right reserved by Coupon collection
          Industries Ltd
        </p>
      </aside>
    </footer>
  );
};

export default Footer;
