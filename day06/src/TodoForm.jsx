import { useState } from 'react';

const TodoForm = ({ onAdd }) => {
  const [text, setText] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault(); // 페이지 새로고침 막기
    if (text.trim() === "") return;
    onAdd(text);
    setText("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} /> 
        <button type="submit">추가</button>
      </form>
    </>
  );
};

export default TodoForm;