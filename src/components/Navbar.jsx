import React from 'react'
import logo from "../assets/logo.svg";
import { navItems } from "../constants";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg  border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex items-center justify-between relative">
          {/* Logo Section */}
          <div className="flex items-center flex-shrink-0 absolute left-0">
            <img className="h-20 w-20 mr-2" src={logo} alt="logo" />
            <span className="text-xl tracking-tight font-bold text-red-700"></span>
          </div>

          {/* Navigation Menu Centered */}
          <ul className="hidden lg:flex mx-auto space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a href={item.href} className="hover:text-red-600 transition">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="hidden lg:flex justify-center space-x-6 items-center">
  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="py-2 px-3 border rounded-md"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/733/733547.png" // Facebook icon
      alt="Facebook"
      className="w-5 h-5"
    />
  </a>
  
  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noopener noreferrer"
    className="py-2 px-3 border rounded-md"
  >
    <img
      src="https://cdn-icons-png.flaticon.com/512/1384/1384063.png" // Instagram icon
      alt="Instagram"
      className="w-5 h-5"
    />
  </a>
</div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
