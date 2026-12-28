import { useState } from "react";
import Practice from "./Practice";

const App = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([{ id: 1, title: "밥먹기", done: false }]);
  const [editingId, setEditingId] = useState(null); // 수정 중인 할 일의 id (없으면 null)
  const [editText, setEditText] = useState("");     // 수정 중인 글자
  
  const handleSubmit = (e) => {
    e.preventDefault(); // 페이지 새로고침 막기
    if (text.trim() === "") return;
    setTodos([ ...todos, { id: Date.now(), title: text, done: false }]);
    setText("");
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

  const handleEditStart = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.title)
  };

  const handleEditSave = () => {
    if(editText.trim() === "") return;
    setTodos(
      todos.map((todo) => 
        todo.id === editingId ? { ...todo, title: editText } : todo
      )
    );
    setEditingId(null);
  };

  // 제어 컴포넌트: 입력창의 값을 state와 연결하는 방식
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} /> 
        <button type="submit">추가</button>
      </form>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <input type="checkbox" checked={todo.done} onChange={() => handleToggle(todo.id)} />
            {editingId === todo.id ? (
              <>
                <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                <button onClick={handleEditSave}>저장</button>
              </>
            ) : (
              <>
                {todo.title}
                <button onClick={() => handleDelete(todo.id)}>삭제</button>
                <button onClick={() => handleEditStart(todo)}>수정</button>
              </>
            )}
          </li>
        ))}
      </ul>
      <Practice />
    </>
  );
};

export default App;