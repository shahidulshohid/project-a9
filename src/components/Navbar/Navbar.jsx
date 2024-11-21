import { NavLink } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { TbBrandCoinbase } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";
import { RiCoupon2Fill } from "react-icons/ri";
import { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import 'animate.css';
import { MdDeveloperBoard } from "react-icons/md";


const Navbar = () => {
  const { user, handleLogout } = useContext(AuthContext);
  const links = (
    <>
      <li className="text-xl ml-1 bg-none">
        <NavLink to="/">
          <AiOutlineHome />
          Home
        </NavLink>
      </li>
      <li className="text-xl ml-1 bg-none">
        <NavLink to="/brands">
          <TbBrandCoinbase />
          Brands
        </NavLink>
      </li>
      {user && (
        <li className="text-xl ml-1 bg-none">
          <NavLink to="/myProfile">
            <CgProfile />
            My Profile
          </NavLink>
        </li>
      )}
      <li className="text-xl ml-1 bg-none">
        <NavLink to="/aboutDev">
        <MdDeveloperBoard />
          About Dev
        </NavLink>
      </li>
    </>
  );
  return (
    <div className=" bg-gray-100 sticky top-0 z-50">
      <div className="navbar">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              //   stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <NavLink className="flex items-center text-3xl font-bold gap-1">
          <RiCoupon2Fill />
          Coupon
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <div className="flex items-center gap-3">
          {user && <p>{user.email}</p>}
          {user && (
            <img
              className="w-10 h-10 rounded-full"
              src={user.photoURL}
              alt=""
            />
          )}
          {user ? (
            <NavLink
              onClick={handleLogout}
              className="btn btn-secondary text-2xl"
            >
              LogOut
            </NavLink>
          ) : (
            <div className="flex gap-2">
              <NavLink to="/login">
                <button className="btn btn-secondary text-2xl">Login</button>
              </NavLink>
              <NavLink to="/register">
                <button className="btn btn-secondary text-2xl">Register</button>
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </div>
    {
      user && <h1 className="text-center text-2xl font-bold pb-3 text-purple-600 animate__animated animate__bounce animate__fadeInLeft">Welcome to our website ({user.displayName})</h1>
    }
    </div>
  );
};

export default Navbar;
