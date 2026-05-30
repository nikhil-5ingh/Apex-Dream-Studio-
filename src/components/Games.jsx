import { useState, useEffect, useRef } from 'react';
import { Smartphone, MonitorPlay } from 'lucide-react';

const Games = () => {
  const [filter, setFilter] = useState('all');
  const [selectedGame, setSelectedGame] = useState(null);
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
    { 
      id: 1, 
      title: 'Puppy Puzzle Rescue', 
      category: 'puzzle', 
      img: '/puppy_puzzle.png',
      playUrl: 'https://tetris.com/play-tetris',
      description: 'A heartwarming puzzle game where you must match blocks and solve intricate logic puzzles to free adorable puppies from their cages. Built with HTML5 Canvas and advanced rendering techniques.',
      howToPlay: 'Use the arrow keys to move the puzzle blocks. Match 3 or more blocks of the same color to break the locks and rescue the puppies.'
    },
    { 
      id: 2, 
      title: 'Card Game', 
      category: 'card', 
      img: '/card_game.png', 
      playUrl: 'https://play.solitaires.com/',
      description: 'A premium, ultra-realistic Solitaire experience. Enjoy smooth animations, luxurious casino-style graphics, and a relaxing atmosphere as you play the classic card game.',
      howToPlay: 'Drag and drop cards to build stacks in descending order and alternating colors. Move all cards to the four foundation piles sorted by suit from Ace to King.'
    },
    { 
      id: 3, 
      title: 'Neon Drift Racing', 
      category: 'casual', 
      img: '/car_game.png', 
      playUrl: 'https://poki.com/en/g/top-speed-3d',
      description: 'A high-speed, adrenaline-pumping sports car racing game. Master the art of drifting through neon-lit futuristic city streets. Developed with WebGL and advanced physics rendering.',
      howToPlay: 'Use WASD or arrow keys to steer, accelerate, and brake. Press Shift to use nitrous oxide and Spacebar to pull the handbrake for tight drifts.'
    },
    { 
      id: 4, 
      title: 'Clothing AR', 
      category: 'casual', 
      img: '/clothing_ar.png', 
      playUrl: 'https://poki.com/',
      description: 'An innovative Augmented Reality fashion game. Mix and match trendy outfits, try them on holographic models, and showcase your styling skills in a vibrant interactive world.',
      howToPlay: 'Use your device camera to project holographic models. Swipe to browse through wardrobes, select clothing items, and drag them onto the model to create the perfect look.'
    },
    { 
      id: 5, 
      title: 'Neon Moto Racing', 
      category: 'casual', 
      img: '/bike_game.png', 
      playUrl: 'https://poki.com/en/g/moto-x3m',
      description: 'An extreme superbike racing game that tests your reflexes on neon-lit futuristic city tracks. Features stunning 3D graphics and realistic physics.',
      howToPlay: 'Use WASD or Arrow Keys to balance and accelerate your bike. Perform flips to shave time off your record and dodge obstacles at high speed!'
    },
    { 
      id: 6, 
      title: 'Sweet Sugar Smash', 
      category: 'puzzle', 
      img: '/candy_game.png', 
      playUrl: 'https://poki.com/en/g/candy-crush-saga',
      description: 'A delightful and highly addictive match-3 puzzle game featuring delicious candies, explosive sugar combos, and vibrant UI animations.',
      howToPlay: 'Swipe to match 3 or more identical candies to clear them from the board. Match 4 or more to create powerful wrapped and striped candy power-ups!'
    }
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
                <button className="btn-primary" onClick={() => setSelectedGame(game)}>View Details</button>
              </div>
            </div>
          ))}
        </div>

        {selectedGame && (
          <div className="game-modal-overlay" onClick={() => setSelectedGame(null)}>
            <div className="game-modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-modal" onClick={() => setSelectedGame(null)}>&times;</button>
              <div className="modal-header">
                <img src={selectedGame.img} alt={selectedGame.title} />
              </div>
              <div className="modal-body">
                <h3>{selectedGame.title}</h3>
                <p><strong>How it was made:</strong> {selectedGame.description}</p>
                <p><strong>How to play:</strong> {selectedGame.howToPlay}</p>
                <div className="modal-actions">
                  <a href={selectedGame.playUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Play Game Now</a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Games;
