import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import clsx from 'clsx';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Our Work', path: '/work' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname !== '/') return false;
    return location.pathname.startsWith(path);
  };

  return (
    <header className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-display font-bold text-2xl tracking-wider">
              DESLANDES <span className="text-accent">CONSTRUCTION</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  'font-accent text-lg uppercase tracking-wider hover:text-accent transition-colors',
                  isActive(link.path) ? 'text-accent' : 'text-white'
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:2266006287"
              className="bg-accent hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-sm flex items-center gap-2 transition-colors"
            >
              <Phone size={18} />
              (226) 600-6287
            </a>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-accent focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={clsx(
                  'block px-3 py-2 rounded-md text-base font-accent uppercase tracking-wider',
                  isActive(link.path) ? 'text-accent bg-gray-800' : 'text-white hover:text-accent hover:bg-gray-800'
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:2266006287"
              className="block mt-4 bg-accent text-white text-center font-bold py-3 px-4 rounded-sm"
            >
              📞 Call (226) 600-6287
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
