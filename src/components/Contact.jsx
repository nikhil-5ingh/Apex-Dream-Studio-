import { useState, useEffect, useRef } from 'react';
import { Mail, MapPin, Clock, Send, HelpCircle } from 'lucide-react';

const Contact = () => {
  const [showToast, setShowToast] = useState(false);
  const contactRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contactRef.current) observer.observe(contactRef.current);
    if (infoRef.current) observer.observe(infoRef.current);

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowToast(true);
    e.target.reset();
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2 className="section-title">Let's Build Something Amazing</h2>
        <div className="contact-container">
          
          <div className="contact-form-wrapper reveal" ref={contactRef}>
            <form id="contactForm" onSubmit={handleSubmit}>
              <div className="form-group">
                <input type="text" id="name" required placeholder=" " />
                <label htmlFor="name">Your Name</label>
              </div>
              <div className="form-group">
                <input type="email" id="email" required placeholder=" " />
                <label htmlFor="email">Email Address</label>
              </div>
              <div className="form-group">
                <input type="tel" id="phone" placeholder=" " />
                <label htmlFor="phone">Phone Number (Optional)</label>
              </div>
              <div className="form-group">
                <select id="project" required defaultValue="">
                  <option value="" disabled>Select Project Type</option>
                  <option value="mobile">Mobile Game (Android/iOS)</option>
                  <option value="art">Game Art & Design</option>
                  <option value="pc">PC/Console Porting</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <textarea id="message" rows="5" required placeholder=" "></textarea>
                <label htmlFor="message">Tell us about your project</label>
              </div>
              <button type="submit" className="btn-primary glow-btn submit-btn send-btn">
                <span>Send Message</span> <Send className="send-icon" size={18} />
              </button>
            </form>
          </div>

          <div className="contact-info reveal" ref={infoRef}>
            <div className="info-card">
              <Mail className="info-icon" size={32} />
              <h4>Email Us</h4>
              <p><a href="mailto:aashish@apexdreamstudio.com">aashish@apexdreamstudio.com</a></p>
            </div>
            <div className="info-card">
              <MapPin className="info-icon" size={32} />
              <h4>Our Location</h4>
              <p>Mohali, Punjab, India<br/>The Tech Hub of North India</p>
            </div>
            <div className="info-card">
              <Clock className="info-icon" size={32} />
              <h4>Business Hours</h4>
              <p>Monday - Friday<br/>9:00 AM - 6:00 PM IST</p>
            </div>
            <div className="info-card">
              <HelpCircle className="info-icon" size={32} />
              <h4>Have Any Questions?</h4>
              <p><a href="mailto:hr@apexdreamstudio.com">hr@apexdreamstudio.com</a></p>
            </div>
          </div>

        </div>
      </div>

      <div id="toast" className={`toast ${showToast ? 'show' : ''}`}>
        Message sent successfully! We'll be in touch soon.
      </div>
    </section>
  );
};

export default Contact;
