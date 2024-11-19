import { useContext } from "react";
import { AuthContext } from "../AuthProvider/AuthProvider";

const Modal = () => {
    const {user} = useContext(AuthContext)
  return (
    <div>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
            <h1 className="text-2xl font-bold text-center mt-10 text-purple-600">Welcome to our website</h1>
            {
                user && <h2 className="text-2xl text-center font-bold text-purple-600">{user.displayName}</h2>
            }
        </div>
      </dialog>
    </div>
  );
};

export default Modal;
