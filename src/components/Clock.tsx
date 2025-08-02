'use client'
import { useState, useEffect } from "react";

export default function Clock() {
    const [time, setTime] = useState<Date | null>(null);
    const  [showBadExample, setShowBadExample] = useState(false);
    const [renderCount, setRenderCount] = useState(0);

    useEffect(() => {
        if (!showBadExample) {
            setTime(new Date())

            const timer = setInterval(() => {
                setTime(new Date())
            }, 1000)

            return () => clearInterval(timer)
        }
    }, [showBadExample])
    return(
        <div>
            <h1>Clock</h1>
            <p>Time: {time?.toLocaleTimeString()}</p>
            <p>Render Count: {renderCount}</p>
            <button onClick={() => setShowBadExample(!showBadExample)}>
                {showBadExample ? 'Show Good Example' : 'Show Bad Example'}
            </button>
        </div>
    )
}