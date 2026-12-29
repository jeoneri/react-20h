import { useState } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import SearchBar from "./SearchBar";
import Volume from "./Volume";

const App = () => {
  const [todos, setTodos] = useState([{ id: 1, title: "밥먹기", done: false }]);
  const [keyword, setKeyword] = useState("");

  const handleAdd = (text) => {
    setTodos(
      [ ...todos, 
        { id: Date.now(), title: text, done: false }
      ]
    );
  };

  const handleDelete = (id) => {
    setTodos(
      todos.filter((todo) => 
        todo.id !== id)
    );
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) => 
        todo.id === id ? {...todo, done: !todo.done} : todo
      )
    );
  };

  const handleEdit = (id, title) => {
    setTodos(
      todos.map((todo) => 
        todo.id === id ? { ...todo, title } : todo
      )
    );
  };

  const visibleTodos = todos.filter((todo) => todo.title.includes(keyword));

  return (
    <>
      <TodoForm onAdd={handleAdd} />
      <SearchBar keyword={keyword} onKeywordChange={setKeyword}/>
      <ul>
        {visibleTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={handleToggle}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </ul>
      <Volume />
    </>
  );
};

export default App;