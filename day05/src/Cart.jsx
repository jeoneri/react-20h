import { useState } from 'react';

const Cart = () => {
    const [products, setProducts] = useState([
        { id: 1, name: "사과", count: 1 },
        { id: 2, name: "우유", count: 2 },
    ]);

    // +1
    const handleAdd = (id) => {
        setProducts(
            products.map((product) =>
                id === product.id ? { ...product, count: product.count + 1 } : product
            )
        );
    };

    // 삭제
    const handleDelete = (id) => {
        setProducts(
            products.filter((product) => 
                id !== product.id
            )
        );
    };

    // 계란 추가
    const handleAddEgg = () => {
        setProducts(
            [ ...products, { id: Date.now(), name: "계란", count: 1 }]
        );
    };

    return (
        <>
            <button onClick={handleAddEgg}>계란 추가</button>
            <ul>
            {products.map((product) => (
                <li key={product.id}>
                    {product.name} {product.count}개
                    <button onClick={() => handleAdd(product.id)}>+1</button>
                    <button onClick={() => handleDelete(product.id)}>삭제</button>
                </li>
            ))}
            </ul>
        </>
    );
};


export default Cart;