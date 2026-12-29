import { useState } from "react";

const TodoItem = ({ todo, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState("");

    const handleEditStart = () => {
        setIsEditing(true);
        setEditText(todo.title);
    };

    const handleEditSave = () => {
        if (editText.trim() === "") return;
        const id = todo.id;
        onEdit(id, editText);
        setIsEditing(false);
    };

    return (
        <li>
            <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
            {isEditing ? (
            <>
                <input value={editText} onChange={(e) => setEditText(e.target.value)} />
                <button onClick={handleEditSave}>저장</button>
            </>
            ) : (
            <>
                {todo.title}
                <button onClick={() => onDelete(todo.id)}>삭제</button>
                <button onClick={handleEditStart}>수정</button>
            </>
            )}
        </li>
    );
};

export default TodoItem;