import { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { NavLink } from "react-router-dom";

const MyProfilePage = () => {
    const {user} = useContext(AuthContext)
    // console.log(user)
    return (
        <div className="bg-purple-500 min-h-screen rounded-xl mt-6">
            <h1 className="text-4xl text-center pt-12 text-black font-semibold">Welcome to our website</h1>
            <div className="flex flex-col items-center justify-center text-center my-6">
                <div className="border rounded-xl p-5">
                <div>
                    {
                        user && <img className="w-full h-[150px] object-fill rounded-xl" src={user.photoURL} alt="" />
                    }
                </div>
                <div>
                    <h3 className="text-3xl my-3 font-semibold">{user?.displayName}</h3>
                    <p className="text-xl font-semibold">{user?.email}</p>
                    <NavLink to='/updateProfile'><button className="btn text-xl mt-4">Update</button></NavLink>
                </div>
                </div>
            </div>
        </div>
    );
};

export default MyProfilePage;