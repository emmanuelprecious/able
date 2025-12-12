import { useState, useEffect, useRef } from 'react';
import Group13745 from '../assets/Group 13745.svg';
import AlphaIcon from '../assets/alpha-icon-symbol-isolated-on-white-background-vector/alpha-icon-symbol-isolated-on-white-background-vector.png';
import FooterText from '../assets/Group 13799/Group 13799.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setIsScrolled(currentY > 50);
      
      // Hide header when scrolling down, show when scrolling up
      // Increased threshold to 10px to prevent flickering
      if (currentY > lastScrollY.current + 10 && currentY > 80) {
        setIsHidden(true);
      } else if (currentY < lastScrollY.current - 10) {
        setIsHidden(false);
      }
      
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); // Empty dependency array since we use ref

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Products', href: '#products' },
  ];

  const fontStyle = {
    fontFamily: '"Orbitron", "Exo 2", "Rajdhani", sans-serif',
    fontWeight: '700',
    letterSpacing: '0.5px',
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 transform ${
          isScrolled && !isMenuOpen
            ? 'bg-black/80 backdrop-blur-md' 
            : 'bg-transparent'
        } ${isHidden && !isMenuOpen ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 lg:px-[70px] py-4">
          {/* Top-left logo */}
          <div className="flex items-center z-50">
            {/* Single Logo: Visible only on Mobile AND when Menu is Open */}
            <img
              src={AlphaIcon}
              alt="Able Logo"
              className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden w-10 h-10 object-contain invert`}
            />
            {/* Full Logo: Visible on Desktop OR (Mobile AND Menu Closed) */}
            <img
              src={Group13745}
              alt="Able Logo"
              className={`${isMenuOpen ? 'hidden md:block' : 'block'} w-[72px] h-auto sm:w-[88px] lg:w-[98px]`}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 sm:gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href} 
                className="text-white hover:text-[#A7A6A6] transition-colors uppercase text-[16px]"
                style={fontStyle}
              >
                {link.name}
              </a>
            ))}
            <a 
                href="http://mvp.autoread.net" 
                target="_blank"
                rel="noopener noreferrer"
                className={`px-5 py-2.5 rounded-lg transition-colors uppercase text-[14px] tracking-wider ${
                  isScrolled ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'
                }`}
                style={fontStyle}
            >
                Try AutoPrep
            </a>
          </nav>

          {/* Mobile Menu Button (Two Lines) */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex flex-col justify-center gap-2 md:hidden z-50 w-10 h-10 items-end"
            aria-label="Toggle menu"
          >
            <span 
              className={`block h-[2px] bg-white transition-all duration-300 ease-out ${
                isMenuOpen ? 'w-8 rotate-45 translate-y-[5px]' : 'w-8'
              }`}
            />
            <span 
              className={`block h-[2px] bg-white transition-all duration-300 ease-out ${
                isMenuOpen ? 'w-8 -rotate-45 -translate-y-[5px]' : 'w-5'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-40 transition-transform duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        } md:hidden flex flex-col touch-none overscroll-none`}
      >
        {/* Spacer to push content down from header */}
        <div className="h-[88px]"></div>

        {/* Main Content Area - Flex Grow to take up space */}
        <div className="flex-grow flex flex-col justify-center items-center pb-20">
            <nav className="flex flex-col items-center gap-12">
            {navLinks.map((link) => (
                <a 
                key={link.name}
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:text-[#A7A6A6] transition-colors uppercase text-4xl"
                style={fontStyle}
                >
                {link.name}
                </a>
            ))}
            <a 
                href="http://mvp.autoread.net"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-8 py-3 rounded-xl hover:bg-gray-200 transition-colors uppercase text-2xl mt-4"
                style={fontStyle}
            >
                Try AutoPrep
            </a>
            </nav>
        </div>

        {/* Bottom Section: Socials & Footer Image */}
        <div className="w-full overflow-hidden flex flex-col items-center gap-8 relative">
             {/* Social Links */}
             <div className="flex gap-6 text-gray-400 z-50 mb-8">
                 <a href="https://www.linkedin.com/company/ablehqorg" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                 </a>
                 <a href="https://x.com/ablehq_" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                 </a>
                 <a href="https://www.instagram.com/ablehq_/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                 </a>
            </div>

             {/* Footer Image - Cut in half at bottom */}
             <div className="w-full flex justify-center pointer-events-none select-none translate-y-[40%]">
                 <img 
                    src={FooterText} 
                    alt="able" 
                    className="w-[120%] max-w-none h-auto object-contain invert opacity-80"
                 />
             </div>
        </div>
      </div>
    </>
  );
};

export default Header;
