import { useEffect, useRef } from 'react';

const Team = () => {
  const teamRef = useRef(null);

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

    if (teamRef.current) {
      const cards = teamRef.current.querySelectorAll('.team-card');
      cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
      });
    }

    return () => observer.disconnect();
  }, []);

  const team = [
    {
      name: "Aashish Sharma",
      role: "CTO / CEO",
      desc: "12+ Years Experience in Tech Leadership",
      image: "/avatars/aashish.png"
    },
    {
      name: "Sapna Dhakar",
      role: "Financial Growth",
      desc: "Strategic Planning & Financial Operations",
      image: "/avatars/sapna.png"
    },
    {
      name: "Vijay Singh",
      role: "HR / Scrum Master",
      desc: "Agile Project Management & People",
      image: "/avatars/vijay.png"
    },
    {
      name: "Md. Tauheed",
      role: "Flutter Lead",
      desc: "3+ Years Experience",
      image: "/avatars/tauheed.png"
    },
    {
      name: "Siddanshu Talesara",
      role: "Unity Lead",
      desc: "1+ Year Experience",
      image: "/avatars/siddanshu.png"
    },
    {
      name: "Raviranjan Kumar",
      role: "Full Stack Developer",
      desc: "1+ Year Experience",
      image: "/avatars/raviranjan.png"
    },
    {
      name: "Nithin Vamsi",
      role: "Jr. Backend Developer",
      desc: "1+ Year Experience",
      image: "/avatars/nithin.png"
    },
    {
      name: "Kashish Gupta",
      role: "Jr UI/UX Designer",
      desc: "1+ Year Experience",
      image: "/avatars/kashish.png"
    },
    {
      name: "Chandan",
      role: "Jr. Unity Developer",
      desc: "Game Development",
      image: "/avatars/chandan.png"
    }
  ];

  return (
    <section id="team" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Meet the Creators</h2>
        <div className="team-grid" ref={teamRef}>
          {team.map((member, index) => (
            <div key={index} className="team-card reveal">
              <div className="team-avatar-container">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="team-avatar-img"
                />
              </div>
              <h3>{member.name}</h3>
              <div className="team-role">{member.role}</div>
              <p className="team-desc">{member.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
