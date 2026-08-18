import { useState } from 'react'
import TopicPicker from './components/TopicPicker'
import SpinButton from './components/SpinButton'

const TOPICS = [
  "Describe your childhood",
  "What is your biggest fear?",
  "Your dream destination",
  "Your favourite movie",
  "One thing you regret",
  "Your biggest achievement",
  "Describe your best friend",
  "Your future goal",
  "Your favourite food",
  "Something that makes you happy",
  "Your hidden talent",
  "A difficult decision you made",
  "Your favourite memory",
  "Something you want to learn",
  "Your dream job",
  "Your biggest motivation",
  "Something you cannot live without",
  "Your favourite person",
  "A place you want to visit",
  "One thing you would change"
];

function App() {
  const [isSpinning, setIsSpinning] = useState(false)
  const [triggerSpin, setTriggerSpin] = useState(false)

  const handleSpinClick = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setTriggerSpin(true);
  }

  const handleSpinComplete = () => {
    setIsSpinning(false);
    setTriggerSpin(false);
  }

  return (
    <div className="main-wrapper">
      <div className="card-outer">
        {/* Decorative Background Dots */}
        <div className="dot dot-1"></div>
        <div className="dot dot-2"></div>
        <div className="dot dot-3"></div>
        <div className="dot dot-4"></div>
        <div className="dot dot-5"></div>

        {/* Floating Dice Icon */}
        <div className="dice-icon-wrapper">
          <span className="dice">🎲</span>
        </div>

        {/* Top Titles */}
        <div className="header-titles">
          <h2>RANDOM AUDIT</h2>
          <p>• TOPIC PICKER •</p>
        </div>

        {/* Inner White Card */}
        <div className="card-inner">
          <div className="star-icon">✦</div>
          
          <TopicPicker 
            topics={TOPICS} 
            isSpinning={isSpinning} 
            triggerSpin={triggerSpin}
            onSpinComplete={handleSpinComplete}
          />
          
          <div className="divider">♡</div>
          
          <div className="button-container">
            <div className="dashed-ring ring-1"></div>
            <div className="dashed-ring ring-2"></div>
            <SpinButton 
              onClick={handleSpinClick} 
              disabled={isSpinning} 
            />
          </div>
        </div>

        {/* Bottom Instructions */}
        <div className="bottom-instruction">
          <svg width="30" height="40" viewBox="0 0 30 40" fill="none" stroke="#b0b0b0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 35 Q 25 25 10 20 T 15 5" />
            <path d="M10 10 L 15 5 L 20 10" />
          </svg>
          <p>Tap SPIN to discover<br/>your next topic</p>
        </div>

        {/* Footer */}
        <div className="footer">
          <h3>PREMIUM MINIMAL</h3>
          <p>Clean • Modern • Focused</p>
        </div>
      </div>
    </div>
  )
}

export default App
