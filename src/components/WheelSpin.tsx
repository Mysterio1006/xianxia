// src/components/WheelSpin.tsx
// 命运转盘组件

import { useState, useEffect, useRef } from 'preact/hooks';

interface WheelSpinProps {
  spinning: boolean;
  onSpin: () => void;
  disabled: boolean;
  lastResult: any;
}

export function WheelSpin({ spinning, onSpin, disabled, lastResult }: WheelSpinProps) {
  const [rotation, setRotation] = useState(0);
  const [glowIntensity, setGlowIntensity] = useState(0);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    if (spinning) {
      // 转动期间持续旋转
      setGlowIntensity(1);
      let r = rotation;
      timerRef.current = setInterval(() => {
        r += 8 + Math.random() * 12;
        setRotation(r);
      }, 50);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setGlowIntensity(0);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [spinning]);

  return (
    <div className={`wheel-container ${spinning ? 'spinning' : ''} ${glowIntensity ? 'glow' : ''}`}>
      <div className="wheel-outer">
        <div
          className="wheel-inner"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div className="wheel-zodiac">
            {['天', '地', '玄', '黄', '宇', '宙', '洪', '荒'].map((char, i) => (
              <div
                key={i}
                className="zodiac-char"
                style={{
                  transform: `rotate(${i * 45}deg) translateY(-110px) rotate(${-i * 45}deg)`,
                }}
              >
                {char}
              </div>
            ))}
          </div>
          <div className="wheel-circle outer-circle"></div>
          <div className="wheel-circle middle-circle"></div>
          <div className="wheel-circle inner-circle"></div>
          <div className="wheel-taiji">
            <div className="taiji-yang"></div>
            <div className="taiji-yin"></div>
          </div>
        </div>

        <div className="wheel-pointer"></div>
      </div>

      <button
        className={`spin-button ${spinning ? 'spinning' : ''} ${disabled ? 'disabled' : ''}`}
        onClick={onSpin}
        disabled={spinning || disabled}
      >
        {spinning ? '命运转动中' : disabled ? '已陨落' : '转动命运'}
      </button>

      {lastResult && !spinning && (
        <div className="wheel-result-tag">
          <span className="result-label">天命所归</span>
        </div>
      )}
    </div>
  );
}
