import { Box, Code, Cpu, Layers, Monitor, Terminal, Smartphone, Database, PenTool } from 'lucide-react';

const TechStack = () => {
  const row1 = [
    { icon: <Box size={32} />, name: 'Unity' },
    { icon: <Cpu size={32} />, name: 'Unreal Engine' },
    { icon: <Layers size={32} />, name: 'Roblox' },
    { icon: <Monitor size={32} />, name: 'Blender' },
    { icon: <Code size={32} />, name: 'Figma' },
    { icon: <Smartphone size={32} />, name: 'Flutter' },
    { icon: <PenTool size={32} />, name: 'UI/UX' }
  ];

  const row2 = [
    { icon: <Terminal size={32} />, name: 'Android Studio' },
    { icon: <Code size={32} />, name: 'Xcode' },
    { icon: <Layers size={32} />, name: 'Photoshop' },
    { icon: <Monitor size={32} />, name: 'After Effects' },
    { icon: <Cpu size={32} />, name: 'AWS' },
    { icon: <Database size={32} />, name: 'Firebase' }
  ];

  return (
    <section id="tech-stack" className="tech-section bg-alt">
      <h2 className="section-title">Technologies We Use</h2>
      
      <div className="marquee-container">
        <div className="marquee scroll-left">
          <div className="marquee-track">
            {row1.map((tech, i) => <div key={`r1a-${i}`} className="tech-logo">{tech.icon} {tech.name}</div>)}
            {row1.map((tech, i) => <div key={`r1b-${i}`} className="tech-logo">{tech.icon} {tech.name}</div>)}
          </div>
        </div>
        
        <div className="marquee scroll-right">
          <div className="marquee-track">
            {row2.map((tech, i) => <div key={`r2a-${i}`} className="tech-logo">{tech.icon} {tech.name}</div>)}
            {row2.map((tech, i) => <div key={`r2b-${i}`} className="tech-logo">{tech.icon} {tech.name}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
