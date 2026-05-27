import { useState, useEffect, useCallback } from 'react';
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import { Gamepad2, Download, Globe } from 'lucide-react';

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const words = ["for Studios", "for Publishers", "for the World"];
  
  const particlesInit = useCallback(async engine => {
    await loadFull(engine);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header id="home" className="hero">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          particles: {
            number: { value: 40, density: { enable: true, value_area: 800 } },
            color: { value: ["#4F8EF7", "#8B5CF6", "#60A5FA"] },
            shape: { type: ["circle", "polygon"] },
            opacity: { value: 0.5, random: true },
            size: { value: 6, random: true },
            line_linked: { enable: true, distance: 150, color: "#4F8EF7", opacity: 0.2, width: 1 },
            move: { enable: true, speed: 2, direction: "top", out_mode: "out" }
          },
          interactivity: {
            events: { onhover: { enable: true, mode: "bubble" }, resize: true },
            modes: { bubble: { distance: 200, size: 10, duration: 2, opacity: 0.8 } }
          },
          retina_detect: true
        }}
      />
      <div className="hero-content">
        <h1 className="hero-title">We Build Amazing<br />Mobile Games</h1>
        <h2 className="hero-subtitle">
          <span id="typewriter">{words[textIndex]}</span><span className="cursor">|</span>
        </h2>
        <p className="hero-desc">Turning creative ideas into engaging Android & iOS games with art, design & technology.</p>
        <div className="hero-buttons">
          <a href="#games" className="btn-primary glow-btn">View Our Work</a>
          <a href="#contact" className="btn-ghost">Contact Us</a>
        </div>
        
        <div className="stats-bar">
          <div className="stat-item"><Gamepad2 /> 6+ Games</div>
          <div className="stat-item"><Download /> 10M+ Downloads</div>
          <div className="stat-item"><Globe /> 30+ Clients Worldwide</div>
        </div>
        
        <div className="hero-logos-strip">
          <div className="marquee-content">
            <span>Unity</span>
            <span>Unreal</span>
            <span>Roblox</span>
            <span>Blender</span>
            <span>Figma</span>
            <span>Unity</span>
            <span>Unreal</span>
            <span>Roblox</span>
            <span>Blender</span>
            <span>Figma</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
