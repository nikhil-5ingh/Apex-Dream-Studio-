import { useState, useEffect, useRef } from 'react';
import { Smartphone, MonitorPlay } from 'lucide-react';

const Games = () => {
  const [filter, setFilter] = useState('all');
  const gamesRef = useRef([]);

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

    gamesRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filter]);

  const allGames = [
    { id: 1, title: 'Neon Blocks', category: 'puzzle', img: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'Mana Clash', category: 'card', img: 'https://images.unsplash.com/photo-1540324155974-7523202daa3f?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Cyber Dash', category: 'casual', img: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800' },
    { id: 4, title: 'Galactic Empires', category: 'strategy', img: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800' },
    { id: 5, title: 'Crystal Match', category: 'puzzle', img: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=800' },
    { id: 6, title: 'Jelly Jump', category: 'casual', img: 'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?auto=format&fit=crop&q=80&w=800' }
  ];

  const filteredGames = filter === 'all' ? allGames : allGames.filter(g => g.category === filter);

  return (
    <section id="games" className="section bg-alt">
      <div className="container">
        <h2 className="section-title">Our Games</h2>
        
        <div className="filter-tabs">
          {['all', 'puzzle', 'card', 'casual', 'strategy'].map(f => (
            <button 
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredGames.map((game, index) => (
            <div 
              key={game.id} 
              className="game-card reveal"
              ref={(el) => (gamesRef.current[index] = el)}
            >
              <img src={game.img} alt={game.title} />
              <div className="game-info">
                <h4>{game.title}</h4>
                <div className="platform-badges">
                  <Smartphone size={16} />
                  <MonitorPlay size={16} />
                </div>
              </div>
              <div className="hover-overlay">
                <button className="btn-primary">View Game</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Games;
