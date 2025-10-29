import { useState, useEffect } from 'react';
import NewTodoForm from './NewTodoForm';
import TodoList from './TodoList';
import './styles.css';

export default function App() {
    const [todos, setTodos] = useState(() => JSON.parse(localStorage.getItem('TODOS')) ?? []);

    useEffect(() => localStorage.setItem('TODOS', JSON.stringify(todos)), [todos]);

    const addTodo = (title, desc) => setTodos(currentTodos => [...currentTodos, { id: crypto.randomUUID(), title, desc, completed: false }]);

    const toggleTodo = (id, completed) => setTodos(currentTodos => currentTodos.map(todo => todo.id === id ? { ...todo, completed } : todo));

    const deleteTodo = id => setTodos(currentTodos => currentTodos.filter(todo => todo.id !== id));

    return (
        <>
            <NewTodoForm adder={addTodo} />
            <h1 className='header'>Todo List</h1>
            <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        </>
    );
};
