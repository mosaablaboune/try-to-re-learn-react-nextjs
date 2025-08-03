'use client'

import {useState} from 'react'


interface TodoList {
    id: number
    text: string
    completed: boolean
}

export default function TodoList() {
    const [todos, setTodos] = useState<TodoList[]>([
        { id: 1, text: 'Learn React useState', completed: true },
        { id: 2, text: 'Master useEffect', completed: true },
        { id: 3, text: 'Understand props', completed: false },
        { id: 4, text: 'Practice conditional rendering', completed: false },
        { id: 5, text: 'Build awesome apps', completed: false },
    ])

    const toggleTodo = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed} : todo
        ))
    }

    const completedCount = todos.filter(todo => todo.completed).length

    return (
        <div className="widget">
        <h3>
          <span className="widget-icon">📝</span>
          Learning Checklist
          <span className="pattern-badge">List Rendering</span>
        </h3>
        
        <div className="mb-4">
          <p className="text-sm" style={{ color: 'var(--muted-foreground)' }}>
            Progress: {completedCount}/{todos.length} completed
          </p>
          <div className="h-2 rounded overflow-hidden" style={{ 
            background: 'var(--muted)'
          }}>
            <div className="h-full transition-all duration-300 ease-out" style={{
              background: 'var(--primary)',
              width: `${(completedCount / todos.length) * 100}%`
            }} />
          </div>
        </div>
        <div>
        <h3>This is the good example</h3>
        {todos.map(todo => (
          <div 
            key={todo.id} 
            onClick={() => toggleTodo(todo.id)}
            className={`todo-item ${todo.completed ? 'todo-completed' : ''}`}
          >
            <span className="mr-2">
              {todo.completed ? '✅' : '⬜'}
            </span>
            {todo.text}
          </div>
        ))}
      </div>
    </div>
    )
}