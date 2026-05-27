import { useEffect, useRef } from 'react';
import { Lightbulb, PenTool, Code2, Rocket } from 'lucide-react';

const Process = () => {
  const stepsRef = useRef([]);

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

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  const steps = [
    { num: 1, icon: <Lightbulb size={24} />, title: 'Concept & Planning', desc: 'Game design document, core loop, and monetization strategy.' },
    { num: 2, icon: <PenTool size={24} />, title: 'Design & Prototype', desc: 'Art style exploration, UI/UX, and playable prototypes.' },
    { num: 3, icon: <Code2 size={24} />, title: 'Dev & Testing', desc: 'Agile development, QA, and performance optimization.' },
    { num: 4, icon: <Rocket size={24} />, title: 'Launch & Support', desc: 'App store submission, live ops, and post-launch updates.' }
  ];

  return (
    <section id="process" className="section">
      <div className="container">
        <h2 className="section-title">How We Work</h2>
        <div className="timeline">
          <div className="timeline-line"></div>
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="timeline-step reveal"
              ref={(el) => (stepsRef.current[index] = el)}
            >
              <div className="step-number">{step.num}</div>
              <div className="step-icon">{step.icon}</div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
