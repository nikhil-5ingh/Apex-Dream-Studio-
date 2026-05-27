import { useEffect, useRef, useState } from 'react';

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
    <section id="about" className="section bg-alt">
      <div className="container about-container">
        <div className="about-text reveal" ref={textRef}>
          <h2 className="section-title text-left">About ApexDreamStudio</h2>
          <p>Founded by a team of passionate gamers and veteran developers, ApexDreamStudio is based in the tech hub of Mohali, Punjab, India.</p>
          <p>We believe that every great game starts with a dream. Our mission is to bridge the gap between imagination and interactive reality. We combine cutting-edge technology like Unity and Unreal with world-class art direction to deliver experiences that players can't put down.</p>
          <p>Whether you're a startup looking to build your first hyper-casual hit, or an established publisher needing a reliable co-development partner, we have the expertise to bring your vision to life.</p>
        </div>
        
        <div className="about-stats reveal" ref={statsRef}>
          <div className="stat-box">
            <AnimatedCounter target={6} start={startCounters} />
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
  );
};

export default About;
