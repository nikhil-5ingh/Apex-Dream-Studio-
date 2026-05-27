import { useState, useEffect, useRef } from 'react';
import { Star, StarHalf } from 'lucide-react';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          entries[0].target.classList.add('active');
          observer.unobserve(entries[0].target);
        }
      },
      { threshold: 0.1 }
    );

    if (carouselRef.current) observer.observe(carouselRef.current);
    return () => observer.disconnect();
  }, []);

  const testimonials = [
    {
      quote: "ApexDreamStudio took our rough idea and turned it into a top-charting casual game. Their art team is phenomenal and the dev process was incredibly smooth.",
      initials: "JD",
      name: "John Doe",
      company: "Indie Publisher",
      stars: 5
    },
    {
      quote: "They delivered our complex multiplayer card game on time and under budget. The netcode is flawless and players love the visual polish.",
      initials: "SW",
      name: "Sarah Williams",
      company: "Tabletop Digital",
      stars: 4.5
    },
    {
      quote: "The best development partner we've ever had. Their attention to detail on the 3D assets and fluid animations really made our RPG stand out.",
      initials: "MR",
      name: "Mike Rivers",
      company: "Epic Studios",
      stars: 5
    },
    {
      quote: "Working with ApexDreamStudio was a game changer for our mobile strategy. Their porting process from PC to mobile was seamless and retained the original's charm perfectly.",
      initials: "AL",
      name: "Alex Larson",
      company: "Pixel Perfect",
      stars: 5
    },
    {
      quote: "The 3D modeling and environment design they provided exceeded all of our expectations. A highly professional team that truly understands modern gaming.",
      initials: "ET",
      name: "Emma Thompson",
      company: "NextGen Interactive",
      stars: 4.5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <h2 className="section-title">What Clients Say</h2>
        <div className="testimonial-carousel reveal" ref={carouselRef}>
          
          {testimonials.map((t, index) => (
            <div key={index} className={`testimonial-card ${currentSlide === index ? 'active' : ''}`}>
              <div className="stars">
                {[...Array(Math.floor(t.stars))].map((_, i) => <Star key={`full-${i}`} size={20} fill="#FBBF24" color="#FBBF24" />)}
                {t.stars % 1 !== 0 && <StarHalf size={20} fill="#FBBF24" color="#FBBF24" />}
              </div>
              <p className="quote">"{t.quote}"</p>
              <div className="client-info">
                <div className="avatar">{t.initials}</div>
                <div>
                  <div className="client-name">{t.name}</div>
                  <div className="client-company">{t.company}</div>
                </div>
              </div>
            </div>
          ))}

          <div className="carousel-dots">
            {testimonials.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${currentSlide === index ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
