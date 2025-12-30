import React, { useState, useEffect } from 'react';
import { Menu, X, Leaf } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Môi trường', href: '#environment' },
    { name: 'Kinh tế', href: '#economy' },
    { name: 'Dự án', href: '#projects' },
    { name: 'Tài nguyên', href: '#resources' },
    { name: 'Công nghệ', href: '#technology' },
    { name: 'Hạ tầng', href: '#infrastructure' },
    { name: 'Tin tức', href: '#news' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-emerald-950/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group shrink-0">
          <div className="bg-white/10 p-2 rounded-full backdrop-blur-sm group-hover:bg-amber-500/20 transition-colors">
            <Leaf className="w-6 h-6 text-amber-350" />
          </div>
          <span className="text-xl font-serif font-bold text-white tracking-wide hidden md:block">
            Hương Sơn<span className="text-amber-350">Invest</span>
          </span>
          <span className="text-xl font-serif font-bold text-white tracking-wide md:hidden">
            HS<span className="text-amber-350">Invest</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-xs font-bold text-white/80 hover:text-amber-350 transition-colors uppercase tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-full transition-all transform hover:scale-105 shadow-lg shadow-amber-500/30 text-sm whitespace-nowrap"
          >
            Liên hệ
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-emerald-900 border-t border-emerald-800 p-6 flex flex-col gap-4 shadow-xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white/90 hover:text-amber-350 py-2 border-b border-white/10 font-medium"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 text-center px-6 py-3 bg-amber-500 text-white font-bold rounded-lg"
          >
            Liên hệ ngay
          </a>
        </div>
      )}
    </header>
  );
};