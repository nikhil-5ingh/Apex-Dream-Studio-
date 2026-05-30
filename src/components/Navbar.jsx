import { useState, useEffect } from 'react';
import { Gamepad, Menu, X, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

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
        <Link to="/" className="logo">
          <Gamepad className="logo-icon" size={32} />
          <span className="logo-text">ApexDreamStudio</span>
        </Link>
        
        <ul className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => { window.scrollTo(0, 0); closeMenu(); }}>Home</Link></li>
          <li><a href="/#services" onClick={closeMenu}>Services</a></li>
          <li><a href="/#games" onClick={closeMenu}>Games</a></li>
          <li><Link to="/about" onClick={closeMenu}>About</Link></li>
          <li><a href="/#team" onClick={closeMenu}>Creators</a></li>
          <li><a href="/#contact" onClick={closeMenu}>Contact</a></li>
          
          {/* Mobile-only action buttons */}
          <li className="mobile-only" style={{ marginTop: '10px' }}>
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="btn-ghost chat-btn" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center' }}>
              <MessageCircle size={20} />
              <span>Chat</span>
            </a>
          </li>
          <li className="mobile-only">
            <a href="#contact" className="btn-primary cta-btn" onClick={closeMenu} style={{ width: '100%', textAlign: 'center', marginTop: '10px' }}>Get a Quote</a>
          </li>
        </ul>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>

          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="desktop-only btn-ghost chat-btn" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 15px', textDecoration: 'none' }}>
            <MessageCircle size={20} />
            <span>Chat</span>
          </a>
          
          <a href="#contact" className="desktop-only btn-primary cta-btn">Get a Quote</a>
          
          <div className="mobile-menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
