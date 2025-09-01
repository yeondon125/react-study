import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  return (
    <div>
      <input
        type="text"
        value={inputValue}
        placeholder="오늘 할 일"
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button
        onClick={() => {
          setTodos([...todos, inputValue]);
        }}
      >
        추가
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}{" "}
            <button
              onClick={() => setTodos(todos.filter((_, i) => i !== index))}
            >
              삭제
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
