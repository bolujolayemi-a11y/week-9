import { useState } from 'react';

export default function Todolist() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input) {
      setTodos([...todos, input]); // Spread operator to copy array
      setInput("");
    }
  };

  return (
    <div className="card">
      <h3>Todo List</h3>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleAdd}>Add</button>
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo} <button onClick={() => setTodos(todos.filter((_, i) => i !== index))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}