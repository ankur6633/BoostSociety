import React from "react";

const MobileMenu = ({ navLinks }) => {
  return (
    <div className="md:hidden bg-white shadow-md">
      <div className="px-4 py-4 space-y-4">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="block text-gray-700 dark:text-gray-200 transition duration-300"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
};

export default MobileMenu;
