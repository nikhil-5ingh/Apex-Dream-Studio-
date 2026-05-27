import { Gamepad2 } from 'lucide-react';
import { FaFacebookF, FaTwitter, FaYoutube, FaLinkedinIn } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-col">
          <a href="#" className="logo footer-logo">
            <Gamepad2 className="logo-icon" size={28} />
            <span className="logo-text">ApexDreamStudio</span>
          </a>
          <p>Turning creative ideas into engaging Android & iOS games with art, design & technology.</p>
          <div className="social-links">
            <a href="#"><FaFacebookF size={20} /></a>
            <a href="#"><FaTwitter size={20} /></a>
            <a href="#"><FaYoutube size={20} /></a>
            <a href="#"><FaLinkedinIn size={20} /></a>
          </div>
        </div>
        
        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li><a href="#about">Our Story</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#process">How We Work</a></li>
            <li><a href="#tech-stack">Technologies</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Shortcut Links</h4>
          <ul>
            <li><a href="#games">Our Portfolio</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">App Store</a></li>
            <li><a href="#">Google Play</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>ApexDreamStudio</p>
          <p>Mohali, Punjab, India</p>
          <p className="mt-2"><strong>Write Us:</strong></p>
          <p><a href="mailto:aashish@apexdreamstudio.com" className="footer-email">aashish@apexdreamstudio.com</a></p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ApexDreamStudio. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
