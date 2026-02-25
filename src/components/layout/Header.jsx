import { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#about', label: 'About' },
    { href: '#products', label: 'Products' },
    { href: '#news', label: 'News' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="section-padding py-4 md:py-5">
        <div className="container-custom flex items-center justify-between">
          {/* Logo Placeholder */}
          <a href="#hero" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-electric-blue flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-xl font-bold text-navy-900">NGCS</span>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-navy-700 hover:text-electric-blue font-medium transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-5 py-2.5 bg-electric-blue text-white font-semibold rounded-lg hover:bg-electric-dark transition-colors duration-200"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-navy-700 hover:bg-white/20"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu - Glassmorphism */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 rounded-xl bg-white/80 backdrop-blur-xl border border-white/20 shadow-xl overflow-hidden">
            <ul className="py-4 px-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block px-4 py-3 rounded-lg text-navy-700 hover:bg-electric-blue/10 hover:text-electric-blue font-medium transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 border-t border-navy-200">
                <a
                  href="#contact"
                  className="block px-4 py-3 text-center bg-electric-blue text-white font-semibold rounded-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Glassmorphism Navbar Background - Desktop */}
      <div
        className="absolute inset-0 -z-10 bg-white/70 backdrop-blur-md border-b border-white/20"
        aria-hidden="true"
      />
    </header>
  );
};

export default Header;
