import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiArrowUpRight } from 'react-icons/fi';
import { twitter, github, linkedin } from '../constant';

const Navbar = () => {
  return (
    <div className="w-full h-16 flex justify-between items-center bg-transparent">
      
      {/* Brand Logo / Identity */}
      <NavLink to="/" className="group flex items-center gap-2 font-bold tracking-tight text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f46e5] text-[#ffffff] font-mono text-sm shadow-md">
          A
        </div>
        <span className="hidden sm:inline-block hover:text-neutral-300 transition-colors">
          aditya.dev
        </span>
      </NavLink>

      {/* Modern SaaS Navigation Links */}
      <nav className="flex items-center gap-1 sm:gap-4">
        
        {/* GitHub Link */}
        <a 
          href={github}
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white transition-colors duration-200"
        >
          <FaGithub className="text-base transition-transform group-hover:scale-110" />
          <span className="hidden md:inline">GitHub</span>
          <FiArrowUpRight className="text-xs opacity-0 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all text-neutral-500" />
        </a>

        {/* LinkedIn Link */}
        <a 
          href={linkedin}
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-white transition-colors duration-200"
        >
          <FaLinkedinIn className="text-base transition-transform group-hover:scale-110" />
          <span className="hidden md:inline">LinkedIn</span>
          <FiArrowUpRight className="text-xs opacity-0 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all text-neutral-500" />
        </a>

        {/* Subtle Divider Line */}
        <span className="h-4 w-[1px] bg-white/10 mx-2" />

        {/* Action Button CTA */}
        <NavLink
          to="/contact"
          className="inline-flex items-center justify-center rounded-lg bg-[#4f46e5] px-4 py-2 text-xs font-semibold text-[#ffffff] transition-colors hover:bg-[#4338ca] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4f46e5]"
        >
          Hire Me
        </NavLink>
      </nav>

    </div>
  );
};

export default Navbar;