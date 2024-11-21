import { createContext, useEffect, useState } from "react";
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from "../../firebase/firebase.config";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const googleProvider = new GoogleAuthProvider();

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const handleRegister = (email, password) => {
    setLoading(true)
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const handleLogin = (email, password) => {
    setLoading(true)
    return signInWithEmailAndPassword(auth, email, password);
  };

  const handleGoogleLogin = () => {
    setLoading(true)
    return signInWithPopup(auth, googleProvider);
  };

  const manageProfile = (name, image)=> {
    // setLoading(true)
    return updateProfile(auth.currentUser,  {
      displayName:name, photoURL: image
    })
  }

  const handleLogout = () => {
    setLoading(true)
    return signOut(auth);
  };

  const authInfo = {
    handleRegister,
    handleGoogleLogin,
    handleLogin,
    handleLogout,
    manageProfile,
    user,
    setUser,
    loading,
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
      // console.log(currentUser);
      if(currentUser){
        setUser(currentUser)
      }else{
        setUser(null)
      }
      setLoading(false)
    });
    return () => unSubscribe();
  }, []);

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
