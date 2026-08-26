import { useState, useEffect, useRef } from 'react';

const chars = '!<>-_\\/[]{}—=+*^?#________';

export default function ScrambleTitle() {
  const defaultText = 'RALPH OS';
  const hoverText = 'RALPH OLIVER SANIATAN';
  const startIndex = 6; // Index of 'O'
  
  const [charArray, setCharArray] = useState(
    defaultText.split('').map(char => ({ char, isScrambling: false }))
  );
  
  const [isHovered, setIsHovered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    
    const targetText = isHovered ? hoverText : defaultText;
    
    // Initial mount check - don't animate if we are already at the target
    if (charArray.map(c => c.char).join('') === targetText && !isAnimating) return;
    
    setIsAnimating(true);
    
    let frame = 0;
    const maxFrames = isHovered ? 25 : 12; // Faster on hover out
    const intervalSpeed = isHovered ? 25 : 15; // Faster frame rate on hover out
    
    const maxLength = Math.max(defaultText.length, hoverText.length);
    const paddedTarget = targetText.padEnd(maxLength, ' ');
    
    intervalRef.current = setInterval(() => {
      const newArray = [];
      let isAllResolved = true;
      
      for (let i = 0; i < maxLength; i++) {
        // Characters before 'O' (index 6) are always resolved and static
        if (i < startIndex) {
          newArray.push({ char: paddedTarget[i], isScrambling: false });
          continue;
        }

        const targetChar = paddedTarget[i];
        
        // Calculate resolution timing
        // rawRatio goes from 0 (index 6) to 1 (last index)
        const rawRatio = Math.max(0, (i - startIndex) / (maxLength - startIndex - 1));
        
        // If expanding, resolve left to right. If collapsing, resolve right to left.
        const ratio = isHovered ? rawRatio : (1 - rawRatio);
        
        // Resolve frame: give it a little time to scramble before resolving the first character
        const resolveFrame = (maxFrames * 0.1) + (ratio * (maxFrames * 0.9));

        if (frame < resolveFrame) {
          // Still scrambling
          newArray.push({ 
            char: chars[Math.floor(Math.random() * chars.length)], 
            isScrambling: true 
          });
          isAllResolved = false;
        } else {
          // Resolved
          newArray.push({ char: targetChar, isScrambling: false });
        }
      }
      
      // Trim trailing spaces if they are fully resolved (creates the collapsing effect)
      let trimEnd = newArray.length;
      while (trimEnd > startIndex && newArray[trimEnd - 1].char === ' ' && !newArray[trimEnd - 1].isScrambling) {
        trimEnd--;
      }
      
      setCharArray(newArray.slice(0, trimEnd));
      frame++;
      
      if (frame > maxFrames || isAllResolved) {
        clearInterval(intervalRef.current);
        setCharArray(targetText.split('').map(char => ({ char, isScrambling: false })));
        setIsAnimating(false);
      }
    }, intervalSpeed);
    
    return () => clearInterval(intervalRef.current);
  }, [isHovered]);

  return (
    <h1 
      className="mono" 
      style={{
        cursor: 'crosshair',
        marginBottom: '5px',
        whiteSpace: 'nowrap',
        minHeight: '1.2em',
        display: 'flex',
        alignItems: 'center',
        margin: 0
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {charArray.map((item, index) => (
        <span 
          key={index} 
          style={{ 
            filter: item.isScrambling ? 'blur(1px)' : 'blur(0px)',
            opacity: item.isScrambling ? 0.8 : 1,
            display: 'inline-block',
            transition: 'filter 0.1s ease-out, opacity 0.1s ease-out'
          }}
        >
          {item.char === ' ' ? '\u00A0' : item.char}
        </span>
      ))}
    </h1>
  );
}
