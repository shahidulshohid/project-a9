import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthProvider/AuthProvider";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "react-toastify";

const RegistersPage = () => {
  const { handleRegister, handleGoogleLogin, manageProfile, setUser } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const regex = /^(?=.*[a-z])(?=.*[A-Z]).+$/;

    if(!regex.test(password)){
      toast.error("Must have a Uppercase and Lowercase letter in the password  ", {
        position:'top-center'
      });
      return
    }

    if (password.length < 6) {
      toast.error("Length must be at least 6 character", {
        position:'top-center'
      });
      return;
    }
    // console.log(name, photo, email, password);

    handleRegister(email, password).then((res) => {
      manageProfile(name, photo);
      setUser({ displayName: name, photoURL: photo, email: email,});
      navigate("/");
    })
  };

  const handleGoogleLoginHandler = () => {
    handleGoogleLogin().then((res) => {
      navigate("/");
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="card bg-base-300 w-full max-w-lg shrink-0 p-4">
        <h2 className="text-3xl font-semibold text-center">
          Register your account
        </h2>
        <form onSubmit={handleSubmit} className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="name"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Photo URL</span>
            </label>
            <input
              type="text"
              name="photo"
              placeholder="photo-url"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="email"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control relative">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="password"
              className="input input-bordered"
              required
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="btn btn-xs absolute right-5 top-12"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>
          {error && <p className="text-red-500">{error}</p>}
          <div className="form-control mt-6">
            <button className="btn btn-primary text-xl font-semibold">
              Register
            </button>
          </div>
        </form>
        <div className="text-left pl-7 -mt-6">
          <button
            className="btn bg-secondary text-white hover:text-secondary text-lg"
            onClick={handleGoogleLoginHandler}
          >
            Logon with Google
          </button>
        </div>
        <p className="text-center font-semibold">
          Already Have an account ?{" "}
          <Link className="text-red-500" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegistersPage;






// Programming-Hero Instructors
// 10:58 PM
// function containsUpperAndLower(str) {
//   const regex = /^(?=.*[a-z])(?=.*[A-Z]).+$/;
//   return regex.test(str);
// }