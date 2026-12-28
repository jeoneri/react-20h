import { useState } from 'react';

const NameInput = ({ name, onNameChange }) => (
    <input value={name} onChange={(e) => onNameChange(e.target.value)}/>
);

const Greeting = ({ name }) => <p>안녕하세요, {name || "손님"}님!</p>;

const Practice = () => {
   const [name, setName] = useState("");

   return (
    <>
        <NameInput name={name} onNameChange={setName} />
        <Greeting name={name} />
    </>
   );
};

export default Practice;