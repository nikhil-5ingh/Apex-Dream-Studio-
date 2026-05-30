import { useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { Triangle } from 'lucide-react'; // Using Triangle as a placeholder for the A logo

const Hero = () => {
  const particlesInit = useCallback(async engine => {
    await loadFull(engine);
  }, []);

  const posters = [
    { url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800", title: "VELOCITY", sub: "RUSH", color: "#d946ef" },
    { url: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800", title: "REALM", sub: "QUEST", color: "#f59e0b" },
    { url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800", title: "BLADE", sub: "ASCENT", color: "#ef4444" },
    { url: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=800", title: "STRIKE", sub: "CHAMPIONS", color: "#3b82f6" },
    { url: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=800", title: "DRIFT", sub: "LEGENDS", color: "#f97316" },
    { url: "https://images.unsplash.com/photo-1580234811497-9df7fd2f357e?q=80&w=800", title: "SIEGE", sub: "FRONTLINE", color: "#ef4444" }
  ];

  return (
    <header id="home" className="hero">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          particles: {
            number: { value: 40, density: { enable: true, value_area: 800 } },
            color: { value: ["#ff3b30", "#ff9500", "#ffcc00"] }, /* Adjusted to warm colors to match reference */
            shape: { type: ["circle", "polygon"] },
            opacity: { value: 0.5, random: true },
            size: { value: 4, random: true },
            line_linked: { enable: true, distance: 150, color: "#ff3b30", opacity: 0.2, width: 1 },
            move: { enable: true, speed: 1.5, direction: "none", out_mode: "out" }
          },
          interactivity: {
            events: { onhover: { enable: true, mode: "bubble" }, resize: true },
            modes: { bubble: { distance: 200, size: 8, duration: 2, opacity: 0.8 } }
          },
          retina_detect: true
        }}
      />
      
      <div className="hero-scene">
        {/* The glowing orbit tracks in the background */}
        <div className="orbit-track track-1"></div>
        <div className="orbit-track track-2"></div>
        <div className="orbit-track track-3"></div>

        <div className="center-logo-container">
          <div className="logo-icon-wrapper">
             {/* Creating an 'A' shaped logo similar to the image */}
             <div className="a-logo-left"></div>
             <div className="a-logo-right"></div>
          </div>
          <div className="center-logo-text">APEX</div>
          <div className="center-logo-sub">DREAM STUDIO</div>
          <div className="center-logo-tagline">6 GAMES, ENDLESS ADVENTURE.</div>
          <a href="#games" className="explore-btn">EXPLORE GAMES</a>
        </div>
        
        <div className="orbit-carousel">
          {posters.map((game, index) => (
            <div key={index} className="orbit-card">
              <img src={game.url} alt={game.title} />
              <div className="card-overlay">
                <h3 className="card-title">{game.title}</h3>
                <span className="card-sub" style={{ color: game.color }}>{game.sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Hero;
