import React from "react";
import logo from "../assets/Images/logo.PNG";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="backdrop-blur-lg bg-black/40 text-white px-6 py-4 shadow-[0_4px_20px_rgba(0,0,0,0.3)] fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
    
        <div className="flex items-center gap-4">
          <img 
            src={logo} 
            alt="Logo" 
            className="w-14 h-14 rounded-xl shadow-lg hover:scale-105 transition duration-300"
          />
          <h2 className="text-3xl font-bold tracking-wider">Uber</h2>
        </div>

       
        <nav className="flex items-center gap-10 text-lg font-medium">
          <NavLink text="Home" to="/" />
          <NavLink text="Login" to="/login" />

          <Link 
            to="/signup" 
            className="px-6 py-2 bg-white text-black rounded-full shadow-md 
                       hover:bg-gray-200 active:scale-95 transition 
                       duration-300 font-semibold"
          >
            Signup
            <h1>Ankit</h1>
          </Link>
        </nav>

      </div>
    </header>
  );
};


const NavLink = ({ text, to }) => (
  <Link
    to={to}
    className="relative group"
  >
    <span className="hover:text-gray-300 transition">{text}</span>
    
      <span className="
      absolute left-0 -bottom-1 w-0 h-[2px] bg-white 
      group-hover:w-full transition-all duration-300
    "></span>
  </Link>
);

export default Header;
