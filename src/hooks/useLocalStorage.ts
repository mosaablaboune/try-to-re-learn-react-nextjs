import { useState, useCallback, useEffect } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {

    const [storedValue, setStoredValue] = useState<T>(initialValue)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        try {
            const item = window.localStorage.getItem(key)
            if (item) {
                setStoredValue(JSON.parse(item))
            }
        } catch (error) {
            console.log('Error reading from localStorage: ', error)
        }
    }, [key])

    const setValue = useCallback((value: T) => {
        try {
            setStoredValue(value)
            if (mounted && typeof window !== 'undefined') {
                window.localStorage.setItem(key, JSON.stringify(value))
            }
        } catch (error) {
            console.error('Error saving to localStorage: ', error)
        }
    }, [key, mounted])

    return [storedValue, setValue]
}