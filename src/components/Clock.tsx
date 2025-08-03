'use client'
import { useState, useEffect } from "react";

export default function Clock() {
    const [time, setTime] = useState<Date | null>(null);
    const [showBadExample, setShowBadExample] = useState(false);
    const [renderCount, setRenderCount] = useState(0);

    useEffect(() => {
        if (!showBadExample) {
          // Fix hydration mismatch by only setting time after client mount
          setTime(new Date());
          
          // 🐍 Python: Like __enter__ in context manager
          const timer = setInterval(() => {
            setTime(new Date());
          }, 1000);
          
          // 🐍 Python: Like __exit__ in context manager
          return () => clearInterval(timer); // Cleanup prevents memory leaks
        }
      }, [showBadExample])
    return(
        <div className="widget">
      <h3>
        <span className="widget-icon">⏰</span>
        Live Clock
        <span className="pattern-badge">useEffect</span>
      </h3>
      
      {/* Demo Toggle */}
      <div className="mb-4 text-center">
        <button 
          onClick={() => setShowBadExample(!showBadExample)}
          className={`btn ${showBadExample ? 'btn-destructive' : 'btn-secondary'}`}
        >
          {showBadExample ? '🛑 Stop Bad Demo' : '🔥 Show Bad Example'}
        </button>
      </div>

      {/* Visual Feedback */}
      {showBadExample && (
        <div className="rounded mb-4 text-center p-2" style={{ 
          background: 'rgba(255, 68, 68, 0.1)'
        }}>
          <div className="text-sm font-bold" style={{ color: '#ff4444' }}>
            ⚠️ Renders: {renderCount} | Check console!
          </div>
          <div className="text-xs" style={{ color: 'var(--muted-foreground)' }}>
            New timer created every render
          </div>
        </div>
      )}

      <div className="text-center">
        <div className="text-2xl font-bold my-4">
          {time ? time.toLocaleTimeString() : '--:--:-- --'}
        </div>
        <p className="text-sm mb-0" style={{ color: 'var(--muted-foreground)' }}>
          {showBadExample 
            ? '🚨 Using setTimeout in render (creating memory leaks!)' 
            : 'Updates every second with automatic cleanup'
          }
        </p>
      </div>
    </div>
  );
}