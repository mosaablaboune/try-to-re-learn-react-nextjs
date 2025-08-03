'use client'
import { useState, useEffect } from "react"
import Button from '@/components/Button'
interface User {
    name: string
    email: string
}

export default function UserProfile() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [randomNumber, setRandomNumber] = useState<number | null>(null)

    const fetchUser = () => {
        setLoading(true)
        setError(null)
        setUser(null)
        setRandomNumber(null)

        setTimeout(() => {
            const random = Math.random()

            setRandomNumber(random)
            console.log('Random number: ', random)

            if (random > 0.7) {
                setError('Failed to load user data')
            } else {
                setUser({ name: 'AHMED ALI', email:'ahmedali@example.com'})
            }
            setLoading(false)
        }, 2000)
    }

    useEffect(() => {
        fetchUser()
    }, [])

    return (
        <div className="widget">
      <h3>
        <span className="widget-icon">👤</span>
        User Profile
        <span className="pattern-badge">Conditional</span>
      </h3>
      
      {loading && (
        <div className="text-center p-8">
          <div className="status-loading">Loading user data...</div>
        </div>
      )}
      
      {error && (
        <div className="text-center p-8">
          <div className="status-error">❌ {error}</div>
          {randomNumber !== null && (
            <div className="mt-2 text-sm" style={{ color: 'var(--muted-foreground)' }}>
              Random number: <strong>{randomNumber.toFixed(3)}</strong> 
              <span style={{ color: '#ff4444' }}> (&gt; 0.7 = Error)</span>
            </div>
          )}
          <Button onClick={fetchUser} variant="secondary" className="mt-4">
            Try Again
          </Button>
        </div>
      )}
      
      {!loading && !error && !user && (
        <div className="text-center p-8">
          <div className="status-loading">Please log in</div>
        </div>
      )}

      {user && (
        <div>
          <div className="status-success">✅ User loaded successfully!</div>
          {randomNumber !== null && (
            <div className="text-center mt-2 text-sm" style={{ color: 'var(--muted-foreground)' }}>
              Random number: <strong>{randomNumber.toFixed(3)}</strong> 
              <span style={{ color: '#22c55e' }}> (≤ 0.7 = Success)</span>
            </div>
          )}
          <div className="mt-4">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>
          <Button onClick={fetchUser} variant="secondary" className="mt-4">
            Reload User
          </Button>
        </div>
      )}
    </div>
    )
}