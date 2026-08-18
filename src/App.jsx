import { useState } from 'react'
import TopicPicker from './components/TopicPicker'
import SpinButton from './components/SpinButton'
import booksIcon from './assets/icon-books.png'
import capIcon from './assets/icon-cap.png'
import logoRect from './assets/logo-rect.png'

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

        {/* Top Rectangular Logo with Side Icons */}
        <div className="top-logo-container">
          <img src={booksIcon} alt="Books" className="side-icon left-icon" />
          <img src={logoRect} alt="FAST" className="top-logo" />
          <img src={capIcon} alt="Cap" className="side-icon right-icon" />
        </div>

        {/* Top Titles */}
        <div className="header-titles">
          <div className="random-audit-wrapper">
            <h2 className="random-audit-text">RANDOM AUDIT</h2>
          </div>
          <div className="topic-picker-badge-wrapper">
             <div className="topic-picker-badge">
               TOPIC PICKER
             </div>
          </div>
        </div>

        {/* Inner White Card */}
        <div className="card-inner">
          <div className="divider">
            <div className="divider-line"></div>
            <span className="divider-star">✦</span>
            <div className="divider-line"></div>
          </div>
          
          <TopicPicker 
            topics={TOPICS} 
            isSpinning={isSpinning} 
            triggerSpin={triggerSpin}
            onSpinComplete={handleSpinComplete}
          />
          
          <div className="divider bottom-divider">
            <div className="divider-line"></div>
            <span className="divider-star location-pin">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            </span>
            <div className="divider-line"></div>
          </div>
          
          <div className="button-container">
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
          <p className="footer-text">
            <span className="dot">•</span> Tap SPIN to discover<br/>your next topic <span className="dot">•</span>
          </p>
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
