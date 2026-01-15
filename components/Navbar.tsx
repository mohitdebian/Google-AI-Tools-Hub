import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Cpu } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path ? "text-slate-900 font-bold decoration-wavy underline decoration-2 decoration-blue-600" : "text-slate-800 hover:text-blue-600 hover:decoration-wavy hover:underline decoration-2";

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Tool Finder", path: "/tool-finder" },
    { name: "Use Cases", path: "/use-cases" },
    { name: "Directory", path: "/tools" },
    { name: "Compare", path: "/compare" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#ffde59] border-b-2 border-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <div className="p-1 bg-white border-2 border-slate-900 rounded shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] transition-all">
                <Cpu className="h-8 w-8 text-slate-900" />
              </div>
              <span className="font-doodle font-bold text-3xl tracking-tight text-slate-900 ml-2">Google AI <span className="text-blue-600">Hub</span></span>
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8 font-doodle text-2xl">
            {navLinks.map((link) => (
              <Link key={link.path} to={link.path} className={`transition-all duration-200 ${isActive(link.path)}`}>
                {link.name}
              </Link>
            ))}
            <Link 
              to="/tool-finder"
              className="px-6 py-2 rounded bg-white text-slate-900 font-bold border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-blue-50 hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all active:shadow-none"
            >
              Start Here
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-900 hover:bg-white/50 focus:outline-none border-2 border-transparent hover:border-slate-900"
            >
              {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#ffde59] border-b-2 border-slate-900 shadow-xl pb-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-xl font-doodle font-bold text-slate-900 hover:bg-white border-2 border-transparent hover:border-slate-900"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;