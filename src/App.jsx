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
    <div className="app-container">
      <h1 className="title">Random Topic Picker</h1>
      
      <TopicPicker 
        topics={TOPICS} 
        isSpinning={isSpinning} 
        triggerSpin={triggerSpin}
        onSpinComplete={handleSpinComplete}
      />
      
      <SpinButton 
        onClick={handleSpinClick} 
        disabled={isSpinning} 
      />
    </div>
  )
}

export default App
