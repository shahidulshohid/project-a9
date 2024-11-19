import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../AuthProvider/AuthProvider";

const RegistersPage = () => {
    const {handleRegister, handleGoogleLogin} = useContext(AuthContext)

    const handleSubmit = (e) =>{
        e.preventDefault()

        const name = e.target.name.value
        const photo = e.target.photo.value
        const email = e.target.email.value
        const password = e.target.password.value
        console.log(name, photo, email, password)

        handleRegister(email, password)
    }
    
    return (
        <div className="min-h-screen flex justify-center items-center">
      <div className="card bg-base-300 w-full max-w-lg shrink-0 p-4">
        <h2 className="text-3xl font-semibold text-center">Register your account</h2>
        <form onSubmit={handleSubmit} className="card-body">
          <div className="form-control">
            <label className="label">
              <span className="label-text">Name</span>
            </label>
            <input
              type="text" name="name"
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
              type="text" name="photo"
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
              type="email" name="email"
              placeholder="email"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password" name="password"
              placeholder="password"
              className="input input-bordered"
              required
            />
          </div>
          <div className="form-control mt-6">
            <button className="btn btn-primary text-xl font-semibold">Register</button>
          </div>
        </form>
        <div className="text-left pl-7 -mt-4">
        <button className="btn bg-secondary text-white hover:text-secondary text-lg" onClick={handleGoogleLogin}>Logon with Google</button>
        </div>
        <p className="text-center font-semibold">Already Have an account ? <Link className="text-red-500" to='/login'>Login</Link></p>
      </div>
    </div>
    );
};

export default RegistersPage;