import { useState, useEffect } from 'react';
import { Gamepad, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav id="navbar" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-container">
        <a href="#" className="logo">
          <Gamepad className="logo-icon" size={32} />
          <span className="logo-text">ApexDreamStudio</span>
        </a>
        
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#services" onClick={closeMenu}>Services</a></li>
          <li><a href="#games" onClick={closeMenu}>Games</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#team" onClick={closeMenu}>Creators</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        </ul>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>

          
          <a href="#contact" className="btn-primary cta-btn">Get a Quote</a>
          
          <div className="mobile-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
