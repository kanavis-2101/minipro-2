import { useState } from 'react';
import './App.css';

const EMOJI_POOL = [
  // Smileys & People
  '😀', '😂', '🤣', '🥰', '😎', '🤓', '🤯', '🤠', '🥳', '🥷',
  // Animals & Nature
  '🦄', '🦁', '🦊', '🐼', '🐨', '🦖', '🐙', '🦋', '🌵', '🌴',
  // Food & Drink
  '🍕', '🍔', '🍟', '🌮', '🍣', '🍩', '🍦', '🍓', '🥑', '☕',
  // Activities & Objects
  '🎸', '🎮', '⚽', '🚀', '🎨', '🔮', '💎', '🔑', '⏰', '🎈',
  // Travel & Symbols
  '🌋', '🛸', '🎡', '🌈', '🔥'
];

function App() {
  const [currentEmoji, setCurrentEmoji] = useState('✨');
  const [isAnimating, setIsAnimating] = useState(false);

  const generateRandomEmoji = () => {
    setIsAnimating(true);
    
    // Pick a random emoji ensuring it's different from the current one if possible
    let newEmoji;
    do {
      const randomIndex = Math.floor(Math.random() * EMOJI_POOL.length);
      newEmoji = EMOJI_POOL[randomIndex];
    } while (newEmoji === currentEmoji && EMOJI_POOL.length > 1);

    setCurrentEmoji(newEmoji);

    // Reset animation class after it plays
    setTimeout(() => {
      setIsAnimating(false);
    }, 300);
  };

  return (
    <div className="card">
      <h1>Emoji Roulette</h1>
      <p className="subtitle">Need an emoji? Click the button below!</p>
      
      <div className={`emoji-display ${isAnimating ? 'bounce' : ''}`}>
        {currentEmoji}
      </div>
      
      <button className="generate-btn" onClick={generateRandomEmoji}>
        Generate! 🎲
      </button>
    </div>
  );
}

export default App;