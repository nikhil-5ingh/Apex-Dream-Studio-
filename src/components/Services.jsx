import { useEffect, useRef } from 'react';
import { Smartphone, Palette, Box, Layers, PlaySquare, Puzzle } from 'lucide-react';

const Services = () => {
  const cardsRef = useRef([]);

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
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  const services = [
    { icon: <Smartphone size={40} />, title: "Mobile Game Development", desc: "End-to-end development for Android & iOS platforms with optimized performance." },
    { icon: <Palette size={40} />, title: "Game Art & Design", desc: "Stunning 2D/3D assets, UI/UX design, and immersive environments." },
    { icon: <Box size={40} />, title: "Unity & Unreal", desc: "Harnessing industry-leading game engines for cross-platform titles." },
    { icon: <PlaySquare size={40} />, title: "Hyper-Casual Games", desc: "Addictive, easy-to-play mechanics designed for massive user acquisition." },
    { icon: <Layers size={40} />, title: "Card & Board Games", desc: "Multiplayer and single-player digital adaptations of classic tabletop fun." },
    { icon: <Puzzle size={40} />, title: "Puzzle & Strategy", desc: "Brain-teasing mechanics and deep strategic gameplay loops." }
  ];

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">What We Do</h2>
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card reveal" 
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
