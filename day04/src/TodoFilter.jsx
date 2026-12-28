import { useState } from 'react';

const todos = [
    { id: 1, title: "장보기", done: true },
    { id: 2, title: "운동하기", done: false },
    { id: 3, title: "책 읽기", done: false },
];

const TodoFilter = () => {
    const [filter, setFilter] = useState("전체");

    const visibleTodos = todos.filter((todo) => {
        if (filter === "완료") return todo.done;
        if (filter === "미완료") return !todo.done;
        return true;
    });
    
    return (
        <>
            <p>{visibleTodos.length}개</p>
            <div>
                <button onClick={() => setFilter("전체")}>전체</button>
                <button onClick={() => setFilter("완료")}>완료</button>
                <button onClick={() => setFilter("미완료")}>미완료</button>
            </div>
            <div>
                {visibleTodos.map((todo) => (
                    <li key={todo.id}>{todo.title}</li>
                ))}
            </div>
        </>
    );
};

export default TodoFilter;