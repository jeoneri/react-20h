import { useState } from "react";

const fruits = [
  { id: 1, name: "사과" },
  { id: 2, name: "바나나" },
];

const products = [
  { id: 1, name: "틴트", price: 12000, soldOut: true },
  { id: 2, name: "파운데이션", price: 17000, soldOut: false },
  { id: 3, name: "아이브로우", price: 5000, soldOut: true },
  { id: 4, name: "퍼프", price: 2000, soldOut: false },
  { id: 5, name: "화장솜", price: 3000, soldOut: false },
];

const App = () => {
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState("전체");

  return (
    <>
      <p>{count}번 눌렀어요</p>
      <button onClick={() => setCount(count + 1)}>누르기</button>
      {count >= 5 && <p>만이 누르셨네요!</p>}

      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>{fruit.name}</li>
        ))}
      </ul>

      <p>{products.length}개 상품</p>
      <button onClick={() => setFilter("전체")}>전체</button>
      <button onClick={() => setFilter("구매 가능")}>구매 가능</button>
      <button onClick={() => setFilter("품절")}>품절</button>
      <ul>
        {products.filter((product) => (filter === "구매 가능" ? !product.soldOut : product.soldOut)).map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </>
  );
};

export default App;