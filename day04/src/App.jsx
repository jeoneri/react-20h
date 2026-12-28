import { useState } from "react";
import ProductCard from "./ProductCard";
import TodoFilter from "./TodoFilter";

const products = [
  { id: 1, name: "틴트", price: 12000, soldOut: true },
  { id: 2, name: "파운데이션", price: 17000, soldOut: false },
  { id: 3, name: "아이브로우", price: 5000, soldOut: true },
  { id: 4, name: "퍼프", price: 2000, soldOut: false },
  { id: 5, name: "화장솜", price: 3000, soldOut: false },
];

const App = () => {
  const [filter, setFilter] = useState("전체");

  const visibleProducts = products.filter((product) => {
    if (filter === "구매 가능") return !product.soldOut;
    if (filter === "품절") return product.soldOut;
    return true;
  });

  return (
    <>
      <p>{visibleProducts.length}개 상품</p>
      <div>
        <button onClick={() => setFilter("전체")}>전체</button>
        <button onClick={() => setFilter("구매 가능")}>구매 가능</button>
        <button onClick={() => setFilter("품절")}>품절</button>
      </div>
      <ul>
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} name={product.name} price={product.price} soldOut={product.soldOut}/>
        ))}
      </ul>
      <TodoFilter/>
    </>
  );
};

export default App;