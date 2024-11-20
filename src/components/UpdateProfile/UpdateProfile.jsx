import React, { useContext } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';
import { useNavigate } from 'react-router-dom';

const UpdateProfile = () => {
    const {setUser, user, manageProfile} = useContext(AuthContext)
    const navigate = useNavigate()
    
    const handleSubmit = (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const photo = e.target.photo.value
        // console.log(name, photo)

        setUser({
            displayName: name,
            photoURL: photo,
            email: user.email
        })

        manageProfile(name, photo)
    }
    return (
        <div className="min-h-screen flex justify-center items-center">
            <div className="card bg-base-300 w-full max-w-lg shrink-0 p-4">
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
          <button onClick={()=> navigate(-1)} className="btn btn-secondary text-black text-xl font-semibold mt-2">
              Update Information
            </button>
            </form>
        </div>
        </div>
    );
};

export default UpdateProfile;