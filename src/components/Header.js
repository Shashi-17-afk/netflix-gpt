import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { Logo, userAvatar, SUPPORTED_LANGUAGES } from "../utils/constants";
import { addUser, removeUser } from "../utils/userSlice";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

const Header = () => {
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt?.showGptSearch);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSignOut = () => {
    signOut(auth).catch((error) => console.error("Error signing out:", error));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({ 
            uid: uid, 
            email: email, 
            displayName: displayName, 
            photoURL: photoURL 
          })
        );
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });
    return () => unsubscribe();
  }, [dispatch, navigate]);

  return (
    <div className="w-full absolute px-4 md:px-12 py-4 bg-gradient-to-b from-black via-black/50 to-transparent z-[50] flex flex-col md:flex-row justify-between items-center transition-all duration-300">
      <img
        className="w-32 md:w-44 cursor-pointer hover:opacity-80 transition-opacity"
        src={Logo}
        alt="Netflix Logo"
        onClick={() => {
          if (showGptSearch) dispatch(toggleGptSearchView());
          navigate("/browse");
        }}
      />

      {user && (
        <div className="flex items-center gap-4 mt-2 md:mt-0 p-2">
          {showGptSearch && (
            <select
              className="px-2 py-1 md:py-2 bg-gray-900 border border-gray-600 text-white rounded cursor-pointer outline-none text-sm md:text-base font-medium"
              onChange={(e) => dispatch(changeLanguage(e.target.value))}
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.identifier} value={lang.identifier}>
                  {lang.name}
                </option>
              ))}
            </select>
          )}
          <button
            className="px-4 py-1 md:py-2 text-sm md:text-base font-semibold border-2 border-white/30 hover:border-white transition-colors text-white rounded bg-black/40 shadow-lg"
            onClick={() => dispatch(toggleGptSearchView())}
          >
            {showGptSearch ? "Homepage" : "GPT Search"}
          </button>
          
          <div className="hidden md:flex items-center gap-4 border-l border-gray-600 pl-4">
            <img
              className="w-8 h-8 md:w-10 md:h-10 rounded-md shadow-lg object-cover"
              alt="User avatar"
              src={user?.photoURL || userAvatar}
            />
            <button
              className="bg-[#E50914] hover:bg-[#B20710] transition-colors text-white font-medium rounded px-4 py-2 shadow-lg"
              onClick={handleSignOut}
            >
              Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;