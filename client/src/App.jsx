import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import { callTool } from "./api/wsClient.js";
import "./App.css";

export default function App() {
    const [todos, setTodos] = useState([]);

    const loadTodos = async () => {
        try {
            const result = await callTool("todo_list", {});
            setTodos(result.todos || []);
        } catch (err) {
            console.error("Error loading todos:", err);
        }
    };

    useEffect(() => {
        loadTodos();
    }, []);

    const handleAdded = (todo) => {
        setTodos((prev) => [...prev, todo]);
    };

    const handleDeleted = (id) => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    };

    const handleUpdated = (updatedTodo) => {
        if (!updatedTodo) return;
        setTodos((prev) =>
            prev.map((t) => (t.id === updatedTodo.id ? updatedTodo : t))
        );
    };

    return (
        <div className="app-container">
            <h1 className="app-title">MCP Todo Demo</h1>
            <TodoForm onAdded={handleAdded} />
            <TodoList
                todos={todos}
                reload={loadTodos}
                onDeleted={handleDeleted}
                onUpdated={handleUpdated}
            />
        </div>
    );
}
