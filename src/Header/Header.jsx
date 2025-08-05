import React, { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import logo from "/images/logo1.png";
import login2 from "/images/login2.png";
<style>
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
</style>

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(null);

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Cohort", href: "#cohort" },
    { name: "Accelerator", href: "#accelerator" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <header className="sticky  bg-white shadow transition-colors duration-300 z-3">
      <div className="mx-10">
        <div className="flex items-center justify-between py-2 w-full">
          {/* Left side: Hamburger + Logo */}
          <div className="flex items-center">
            {/* Mobile Menu Button (Left of Logo) */}
            <button
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open Menu"
              className="md:hidden mr-3 focus:outline-none"
            >
              <svg
                className="w-6 h-6 text-gray-700 dark:text-gray-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>

            {/* Logo */}
            <a href="/" className="flex ">
              <img src={logo} alt="MyLogo" className="h-13 ml-5 w-auto" />
            </a>
          </div>

          {/* Desktop Navigation */}
          

          {/* Right side: Sign Up, Login, Theme Toggle */}
          <div className="flex items-center space-x-2">
            <nav className="hidden md:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-900 font-poppins text-sm duration-300 font-medium text-[15px]"
              >
                {link.name}
              </a>
            ))}
          </nav>
            <a
              href="#signup"
              className="px-4 py-2 rounded-lg text-Black-600 transition duration-300 font-bold"
            >
              Sign Up
            </a>
            <a
              href="#login"
              className="flex items-center px-7 py-2 rounded-lg border-2 border-[rgb(209,67,12)] text-[rgb(209,67,12)] transition duration-300 space-x-2">
              <span>Login</span>
              <img src={login2} alt="Arrow" className="h-4 ml-2 w-4" />
           </a>

            <ThemeToggle />
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Drawer */}
      <div
        className={`fixed inset-0 z-50 transform ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        {/* Overlay */}
        <div
          onClick={() => setIsMenuOpen(true)}
          className="absolute inset-0  bg-opacity-50"
        ></div>

        {/* Sidebar function for cross navigation*/}
        <div className="relative w-64 bg-white h-full shadow-lg pt-6">
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close Menu"
            className="absolute top-4 right-4 focus:outline-none"
          >
            {/* This is the cross button */}
            <svg
              className="w-6 h-6 text-black dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Sidebar Links */}
          <div className="mt-8 space-y-8">
             {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`block transition duration-300 px-4 py-2 rounded 
                  ${activeLink === link.name ? "bg-[rgb(209,67,12)] text-white" : "hover:bg"}`}>
                   {link.name}
               </a>
                ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
