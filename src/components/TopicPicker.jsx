import { useState, useEffect, useRef } from 'react';

const MIN_CYCLES = 5;
const MAX_CYCLES = 8;
const ANIMATION_DURATION = 4; // seconds

export default function TopicPicker({ topics, isSpinning, triggerSpin, onSpinComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [targetAbsoluteIndex, setTargetAbsoluteIndex] = useState(0);
  const [transitionStyle, setTransitionStyle] = useState('none');
  
  // We keep track of the target so we can reset to it on animation end
  const targetIndexRef = useRef(0);
  const trackRef = useRef(null);

  useEffect(() => {
    if (triggerSpin && isSpinning) {
      startSpin();
    }
  }, [triggerSpin]);

  const startSpin = () => {
    // --- HOW THE RANDOM TOPIC IS SELECTED ---
    let newTarget;
    do {
      newTarget = Math.floor(Math.random() * topics.length);
    } while (newTarget === currentIdx); 

    targetIndexRef.current = newTarget;

    const cycles = Math.floor(Math.random() * (MAX_CYCLES - MIN_CYCLES + 1)) + MIN_CYCLES;

    // --- HOW THE SCROLLING DISTANCE IS CALCULATED ---
    // We calculate the absolute index we need to travel to.
    const absoluteTargetIndex = (cycles * topics.length) + newTarget;

    // --- HOW THE FAST-TO-SLOW ANIMATION WORKS ---
    setTransitionStyle(`transform ${ANIMATION_DURATION}s cubic-bezier(0.08, 0.8, 0.18, 1)`);
    setTargetAbsoluteIndex(absoluteTargetIndex);
  };

  const handleTransitionEnd = (e) => {
    if (e.propertyName === 'transform' && isSpinning) {
      // Turn off transition instantly so we can invisibly reset the position
      setTransitionStyle('none');
      
      // Reset back to the first cycle
      setTargetAbsoluteIndex(targetIndexRef.current);
      setCurrentIdx(targetIndexRef.current);
      
      // Notify parent that spin is complete
      onSpinComplete();
    }
  };

  // Render enough items to satisfy the maximum possible spin
  const totalCyclesRendered = MAX_CYCLES + 1;
  const renderedList = Array.from({ length: totalCyclesRendered }).flatMap(() => topics);

  return (
    // --- HOW RESPONSIVENESS AND CENTERING WORKS ---
    // The translateY is dynamically calculated in CSS using the `--item-height` CSS variable.
    // This allows the layout to seamlessly resize on mobile screens without breaking the math!
    <div className="picker-container">
      <div 
        className="picker-track"
        ref={trackRef}
        style={{
          transform: `translateY(calc(-${targetAbsoluteIndex} * var(--item-height)))`,
          transition: transitionStyle
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {renderedList.map((topic, index) => (
          <div key={index} className="picker-item">
            {topic}
          </div>
        ))}
      </div>
    </div>
  );
}
