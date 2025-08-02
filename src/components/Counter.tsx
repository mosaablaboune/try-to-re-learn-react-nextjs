'use client'
import {useState} from 'react'

export default function Counter() {
    const [count, setCount] = useState(0);
    const increment = () => setCount(count + 1)
    const decrement = () => setCount(count - 1)
    const reset = () => setCount(0)

    
    return (
        <div>
            <div className="flex gap-2 justify-center items-center">
                <h1 className="text-2xl font-bold">Counter</h1>
                <button onClick={increment} className="bg-blue-500 text-white p-2 rounded-md">+</button>
                <button onClick={decrement} className="bg-red-500 text-white p-2 rounded-md">-</button>
                <button onClick={reset} className="bg-gray-500 text-white p-2 rounded-md">Reset</button>
                <p className="text-2xl font-bold">{count}</p>
            </div>
        </div>
    )
}