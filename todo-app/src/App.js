import React, { useState } from 'react';
import './App.css'; // Optional for styling

function App() {
    // State to store the list of todos
    const [todos, setTodos] = useState([]);
    // State to store the current text in the input box
    const [task, setTask] = useState("");

    // Function to add a new task
    const addTodo = (e) => {
        e.preventDefault(); // Prevent page reload on form submit
        if (task.trim() === "") return; // Avoid adding empty tasks

        const newTodo = {
            id: Date.now(), // Unique ID for key mapping
            text: task,
            isCompleted: false
        };

        setTodos([...todos, newTodo]); // Append new todo to array
        setTask(""); // Clear input box
    };

    // Function to delete a task
    const deleteTodo = (id) => {
        const updatedTodos = todos.filter(todo => todo.id !== id);
        setTodos(updatedTodos);
    };

    // Function to toggle completion status
    const toggleComplete = (id) => {
        const updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                return {...todo, isCompleted: !todo.isCompleted };
            }
            return todo;
        });
        setTodos(updatedTodos);
    };

    return ( <
        div style = {
            { maxWidth: "400px", margin: "50px auto", textAlign: "center", fontFamily: "Arial" } } >
        <
        h2 > My To - Do List < /h2>

        { /* Form for adding todos */ } <
        form onSubmit = { addTodo } >
        <
        input type = "text"
        placeholder = "Add a new task..."
        value = { task }
        onChange = {
            (e) => setTask(e.target.value) }
        style = {
            { padding: "8px", width: "70%", marginRight: "5px" } }
        /> <
        button type = "submit"
        style = {
            { padding: "8px 12px" } } > Add < /button> <
        /form>

        { /* List rendered using .map() */ } <
        ul style = {
            { listStyleType: "none", padding: 0, marginTop: "20px" } } > {
            todos.map((todo) => ( <
                li key = { todo.id }
                style = {
                    {
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px",
                        borderBottom: "1px solid #ccc"
                    }
                } >
                <
                span onClick = {
                    () => toggleComplete(todo.id) }
                style = {
                    {
                        textDecoration: todo.isCompleted ? "line-through" : "none",
                        cursor: "pointer",
                        textAlign: "left",
                        flex: 1
                    }
                } >
                { todo.text } <
                /span> <
                button onClick = {
                    () => deleteTodo(todo.id) }
                style = {
                    { background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" } } >
                Delete <
                /button> <
                /li>
            ))
        } <
        /ul>

        {
            todos.length === 0 && < p style = {
                    { color: "gray" } } > No tasks yet! < /p>} <
                /div>
        );
    }

    export default App;