import { useState } from "react";
import { Link } from "wouter";
import HamburgerMenu from "./hamburger-menu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <header className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <h1 className="text-2xl font-bold">
                  <span className="text-tech-gray">Eletron</span>
                  <span className="lima-green">Lima</span>
                </h1>
              </div>
            </Link>
            
            {/* Right Side Icons */}
            <div className="flex items-center space-x-4">
              
              {/* Hamburger Menu Button */}
              <button 
                className={`group relative w-12 h-12 rounded-xl bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 hover:border-green-400 hover:shadow-lg hover:shadow-green-100 transition-all duration-300 flex flex-col justify-center items-center active:scale-95 ${isMenuOpen ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-500 shadow-xl shadow-green-200' : ''}`}
                onClick={toggleMenu}
                aria-label="Menu de navegação"
              >
                {/* Animação de fundo sutil */}
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-br from-green-400 to-emerald-500 opacity-0 transition-opacity duration-300 ${isMenuOpen ? 'opacity-10' : ''}`}></div>
                
                {/* Linhas do hamburger */}
                <div className="relative flex flex-col justify-center items-center space-y-1.5">
                  <span className={`block h-0.5 w-6 rounded-full bg-gray-600 transition-all duration-300 ease-out ${isMenuOpen ? 'rotate-45 translate-y-2 bg-green-600 w-5' : 'group-hover:bg-green-600 group-hover:w-5'}`}></span>
                  <span className={`block h-0.5 w-6 rounded-full bg-gray-600 transition-all duration-300 ease-out ${isMenuOpen ? 'opacity-0 scale-0' : 'group-hover:bg-green-600'}`}></span>
                  <span className={`block h-0.5 w-6 rounded-full bg-gray-600 transition-all duration-300 ease-out ${isMenuOpen ? '-rotate-45 -translate-y-2 bg-green-600 w-5' : 'group-hover:bg-green-600 group-hover:w-5'}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hamburger Menu Component */}
      <HamburgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
