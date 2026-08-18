import { useState, useEffect, useRef } from 'react';

const MIN_CYCLES = 5;
const MAX_CYCLES = 8;

const ANIMATION_DURATION = 4; // seconds
const ITEM_HEIGHT = 180; // pixels, matches the CSS height
const CONTAINER_HEIGHT = 180; // pixels
const CENTER_OFFSET = 0;

export default function TopicPicker({ topics, isSpinning, triggerSpin, onSpinComplete }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [translateY, setTranslateY] = useState(CENTER_OFFSET);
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
    // We pick a random index from 0 to topics.length - 1.
    // The do-while loop ensures the newly selected topic is different from the currently selected one.
    let newTarget;
    do {
      newTarget = Math.floor(Math.random() * topics.length);
    } while (newTarget === currentIdx); 

    targetIndexRef.current = newTarget;

    // We decide how many full cycles to travel through (e.g., passing by the full list 5 to 8 times).
    const cycles = Math.floor(Math.random() * (MAX_CYCLES - MIN_CYCLES + 1)) + MIN_CYCLES;

    // --- HOW THE SCROLLING DISTANCE IS CALCULATED ---
    // The list in the DOM is constructed by repeating the 'topics' array many times.
    // To find the exact element to stop on, we calculate the absolute index in this massive array.
    // Absolute Index = (Number of full cycles * Total topics) + The randomly selected target index.
    const absoluteTargetIndex = (cycles * topics.length) + newTarget;

    // The translateY distance shifts the track UP by the item height multiplied by its index.
    // We then add CENTER_OFFSET (80px) to push the target item down into the exact middle of the 240px container.
    const targetTranslateY = -(absoluteTargetIndex * ITEM_HEIGHT) + CENTER_OFFSET;

    // --- HOW THE FAST-TO-SLOW ANIMATION WORKS ---
    // The animation uses CSS transform (translateY) with a cubic-bezier timing function.
    // cubic-bezier(0.08, 0.8, 0.18, 1) provides a strong ease-out effect.
    // It causes a very fast initial acceleration (the "fast spinning" effect) 
    // and a long, gradual deceleration at the end, simulating physical friction.
    setTransitionStyle(`transform ${ANIMATION_DURATION}s cubic-bezier(0.08, 0.8, 0.18, 1)`);
    setTranslateY(targetTranslateY);
  };

  const handleTransitionEnd = (e) => {
    // Only fire if the transform transition finished (and we are currently spinning)
    if (e.propertyName === 'transform' && isSpinning) {
      // Turn off transition instantly so we can invisibly reset the position
      setTransitionStyle('none');
      
      // We snap the translateY back to the equivalent item in the very first cycle.
      // Because the first cycle and the last cycle look identical, the user sees no jump.
      const resetTranslateY = -(targetIndexRef.current * ITEM_HEIGHT) + CENTER_OFFSET;
      setTranslateY(resetTranslateY);
      setCurrentIdx(targetIndexRef.current);
      
      // Notify parent that spin is complete
      onSpinComplete();
    }
  };

  // Render enough items to satisfy the maximum possible spin
  // Rest state uses the 1st cycle. The max spin uses MAX_CYCLES full cycles.
  // We need (MAX_CYCLES + 1) cycles total.
  const totalCyclesRendered = MAX_CYCLES + 1;
  const renderedList = Array.from({ length: totalCyclesRendered }).flatMap(() => topics);

  return (
    // --- HOW THE FINAL TOPIC IS CENTERED ---
    // The `.picker-container` has a fixed height of 180px and `overflow: hidden`.
    // Each `.picker-item` inside the track has an exact height of 180px.
    // The mask softly fades the top and bottom 15%. Neighbors are naturally 180px away, 
    // sitting completely outside this visible box.
    <div className="picker-container">
      <div 
        className="picker-track"
        ref={trackRef}
        style={{
          transform: `translateY(${translateY}px)`,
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
