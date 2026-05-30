import { useEffect, useRef, useState } from 'react';
import { MapPin, Briefcase, Code, Monitor, GraduationCap, Clock, Coffee, Globe, Upload, Send, Users } from 'lucide-react';

const AnimatedCounter = ({ target, suffix = '', speed = 200, delay = 0, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    
    let timer;
    const startCounting = () => {
      const inc = target / speed;
      
      const updateCount = () => {
        setCount(prev => {
          if (prev < target) {
            timer = setTimeout(updateCount, 20);
            return prev + inc;
          }
          return target;
        });
      };
      updateCount();
    };

    const delayTimer = setTimeout(startCounting, delay);
    return () => {
      clearTimeout(delayTimer);
      clearTimeout(timer);
    };
  }, [start, target, speed, delay]);

  return <div className="stat-number">{Math.ceil(count)}{suffix}</div>;
};

const About = () => {
  const textRef = useRef(null);
  const statsRef = useRef(null);
  const [startCounters, setStartCounters] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            if (entry.target === statsRef.current) {
              setStartCounters(true);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (textRef.current) observer.observe(textRef.current);
    if (statsRef.current) observer.observe(statsRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <section id="about" className="section bg-alt">
      <div className="container about-container">
        <div className="about-text reveal" ref={textRef}>
          <h2 className="section-title text-left">About ApexDreamStudio</h2>
          
          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: 'var(--neon-glow)', marginBottom: '10px', fontSize: '1.5rem' }}>Our Company</h3>
            <p>Founded by a team of passionate gamers and veteran developers, ApexDreamStudio is based in the tech hub of Mohali, Punjab, India. Whether you're a startup looking to build your first hyper-casual hit, or an established publisher needing a reliable co-development partner, we have the expertise to bring your vision to life.</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: 'var(--accent-purple)', marginBottom: '10px', fontSize: '1.5rem' }}>Our Mission</h3>
            <p>We believe that every great game starts with a dream. Our mission is to bridge the gap between imagination and interactive reality. We combine cutting-edge technology like Unity and Unreal with world-class art direction to deliver experiences that players can't put down.</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h3 style={{ color: 'var(--accent-blue)', marginBottom: '10px', fontSize: '1.5rem' }}>Our Passion</h3>
            <p>Gaming isn't just our business; it's our lifeblood. We pour our hearts into every line of code, every pixel of art, and every frame of animation. Our passion is what drives us to push boundaries, innovate relentlessly, and create worlds that captivate millions of players worldwide.</p>
          </div>
        </div>
        
        <div className="about-stats reveal" ref={statsRef}>
          <div className="stat-box">
            <AnimatedCounter target={6} suffix="+" start={startCounters} />
            <div className="stat-label">Games Built</div>
          </div>
          <div className="stat-box">
            <AnimatedCounter target={10} suffix="M+" delay={100} start={startCounters} />
            <div className="stat-label">Downloads</div>
          </div>
          <div className="stat-box">
            <AnimatedCounter target={30} suffix="+" delay={200} start={startCounters} />
            <div className="stat-label">Clients</div>
          </div>
          <div className="stat-box">
            <AnimatedCounter target={8} suffix="+" delay={300} start={startCounters} />
            <div className="stat-label">Years Exp.</div>
          </div>
        </div>
      </div>
    </section>

    <div style={{ backgroundColor: '#1ea1eb', padding: '80px 20px', textAlign: 'center' }}>
      <h2 style={{ color: '#fff', fontSize: '3rem', marginBottom: '60px', fontFamily: 'var(--font-heading)', letterSpacing: '1px' }}>
        We have a strong presence in India
      </h2>
      <div style={{ position: 'relative', maxWidth: '900px', margin: '0 auto' }}>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg" 
          alt="World Map" 
          style={{ width: '100%', filter: 'brightness(0) invert(1)' }} 
        />
        <div style={{ position: 'absolute', top: '38%', left: '69%', transform: 'translate(-50%, -100%)' }}>
          <MapPin size={36} color="#32cd32" fill="#32cd32" />
          <div style={{ width: '12px', height: '6px', background: 'rgba(0,0,0,0.3)', borderRadius: '50%', margin: '0 auto', transform: 'translateY(-6px)' }}></div>
        </div>
      </div>
    </div>

    {/* Upcoming Games Section */}
    <div style={{ marginTop: '80px', marginBottom: '80px' }}>
      <h2 className="section-title">In Development</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
        Get a sneak peek at what's brewing in our labs. We're constantly pushing the boundaries of interactive entertainment with these upcoming titles.
      </p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', padding: '0 20px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Game 1 */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--accent-purple)', borderRadius: '20px', padding: '30px', position: 'relative', overflow: 'hidden', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(236, 72, 153, 0.2)', color: 'var(--accent-pink)', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid var(--accent-pink)' }}>
            Coming Soon
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'var(--text-light)', fontFamily: 'var(--font-heading)' }}>Project: Nexus</h3>
          <p style={{ color: 'var(--neon-glow)', fontSize: '0.9rem', marginBottom: '20px', fontWeight: 'bold' }}>Expected Launch: Q4 2024</p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            A next-generation VR action RPG. Dive into a seamlessly connected multiverse with unparalleled graphics and haptic feedback integration.
          </p>
        </div>

        {/* Game 2 */}
        <div style={{ background: 'var(--card-bg)', border: '1px solid var(--accent-blue)', borderRadius: '20px', padding: '30px', position: 'relative', overflow: 'hidden', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
          <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(96, 165, 250, 0.2)', color: 'var(--accent-blue)', padding: '5px 12px', borderRadius: '15px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid var(--accent-blue)' }}>
            In Alpha
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'var(--text-light)', fontFamily: 'var(--font-heading)' }}>Neon Nights: Zero</h3>
          <p style={{ color: 'var(--neon-glow)', fontSize: '0.9rem', marginBottom: '20px', fontWeight: 'bold' }}>Expected Launch: Q1 2025</p>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            An open-world cyberpunk racing simulator. Customize your ride down to the engine bolts and dominate the underground neon circuits.
          </p>
        </div>

      </div>
    </div>

    {/* Careers Section */}
    <section id="careers" className="careers-section">
      <div className="container">
        
        {/* Company Culture */}
        <div style={{ marginBottom: '80px' }}>
          <h2 className="section-title">Company Culture</h2>
          <div className="culture-gallery">
            <div className="culture-img-wrapper">
              <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800" alt="Team" className="culture-img" />
            </div>
            <div className="culture-img-wrapper">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" alt="Work Setup" className="culture-img" />
            </div>
            <div className="culture-img-wrapper">
              <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" alt="Projects" className="culture-img" />
            </div>
          </div>
        </div>

        {/* Why Join Us */}
        <div style={{ marginBottom: '80px' }}>
          <h2 className="section-title">Why Join Us</h2>
          <div className="careers-grid">
            <div className="perk-card">
              <div className="perk-icon"><Globe size={40} /></div>
              <h3>Remote Work</h3>
              <p>Work from anywhere in the world. We believe in output, not office hours.</p>
            </div>
            <div className="perk-card">
              <div className="perk-icon"><Coffee size={40} /></div>
              <h3>Creative Environment</h3>
              <p>A space where crazy ideas are welcomed and innovation is the norm.</p>
            </div>
            <div className="perk-card">
              <div className="perk-icon"><GraduationCap size={40} /></div>
              <h3>Learning Opportunities</h3>
              <p>Continuous growth with sponsored courses and tech conferences.</p>
            </div>
            <div className="perk-card">
              <div className="perk-icon"><Clock size={40} /></div>
              <h3>Flexible Timing</h3>
              <p>Set your own hours. We respect your personal time and work-life balance.</p>
            </div>
          </div>
        </div>

        {/* Open Positions */}
        <div style={{ marginBottom: '80px' }}>
          <h2 className="section-title">Open Positions</h2>
          <div className="job-list">
            <div className="job-card">
              <div>
                <div className="job-title">Game Developer</div>
                <div className="job-type">Full Time • Remote</div>
              </div>
              <button className="btn-ghost" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
            </div>
            <div className="job-card">
              <div>
                <div className="job-title">Unity Developer</div>
                <div className="job-type">Full Time • On-site (Mohali)</div>
              </div>
              <button className="btn-ghost" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
            </div>
            <div className="job-card">
              <div>
                <div className="job-title">React Developer</div>
                <div className="job-type">Full Time • Remote</div>
              </div>
              <button className="btn-ghost" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
            </div>
            <div className="job-card">
              <div>
                <div className="job-title">QA Tester</div>
                <div className="job-type">Contract • Remote</div>
              </div>
              <button className="btn-ghost" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
            </div>
            <div className="job-card">
              <div>
                <div className="job-title">UI/UX Designer</div>
                <div className="job-type">Full Time • Remote</div>
              </div>
              <button className="btn-ghost" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
            </div>
          </div>
        </div>

        {/* Internship Program */}
        <div style={{ marginBottom: '80px' }}>
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--accent-purple)', borderRadius: '20px', padding: '40px', textAlign: 'center' }}>
            <h2 style={{ color: 'var(--neon-glow)', marginBottom: '20px', fontSize: '2rem', fontFamily: 'var(--font-heading)' }}>Internship Program</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Calling all Freshers!</p>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 30px' }}>We are always on the lookout for bright minds. Our 6-month intensive internship program offers hands-on experience on live projects, mentorship from veterans, and a direct path to a full-time offer.</p>
            <button className="btn-primary" onClick={() => document.getElementById('apply-form').scrollIntoView({ behavior: 'smooth' })}>Apply Now</button>
          </div>
        </div>

        {/* Apply Form */}
        <div id="apply-form" style={{ scrollMarginTop: '100px' }}>
          <h2 className="section-title">Apply Now</h2>
          <form className="apply-form" onSubmit={(e) => e.preventDefault()}>
            <div className="apply-form-group">
              <label>Name</label>
              <input type="text" className="form-control" placeholder="John Doe" required />
            </div>
            <div className="apply-form-group">
              <label>Email</label>
              <input type="email" className="form-control" placeholder="john@example.com" required />
            </div>
            <div className="apply-form-group">
              <label>Qualification</label>
              <input type="text" className="form-control" placeholder="e.g. B.Tech / MCA" required />
            </div>
            <div className="apply-form-group">
              <label>Experience</label>
              <select className="form-control" required defaultValue="">
                <option value="" disabled>Select your experience</option>
                <option value="0-1">0 - 1 Years</option>
                <option value="1-2">1 - 2 Years</option>
                <option value="2-3">2 - 3 Years</option>
                <option value="3-4">3 - 4 Years</option>
                <option value="4+">4+ Years</option>
              </select>
            </div>
            <div className="apply-form-group">
              <label>Portfolio / GitHub Link</label>
              <input type="url" className="form-control" placeholder="https://github.com/johndoe" required />
            </div>
            <div className="apply-form-group">
              <label>Resume</label>
              <input type="file" className="form-control" style={{ paddingTop: '10px' }} required />
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '20px', justifyContent: 'center' }}>
              <Send size={18} /> Submit Application
            </button>
          </form>
        </div>

      </div>
    </section>
    </>
  );
};

export default About;
