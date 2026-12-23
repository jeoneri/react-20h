import ProductCard from "./ProductCard.jsx";
import UserCard from "./UserCard.jsx";

// const Greeting = ({ name, age }) => {
//   return (
//     <div className = "card">
//       <h2>{name}</h2>
//       <p>{age >= 20 ? "성인" : "미성년자"}</p>
//     </div>
//   );
// };

const App = () => {
  return (
    <>
      {/* <h1>안녕하세요</h1>
      <Greeting name="민수" age={25} />
      <Greeting name="지은" age={30} />
      <Greeting name="철수" age={20} /> */}

      <ProductCard name="계란" price={1000} soldOut={true}/>
      <ProductCard name="떡볶이" price={3000} soldOut={false}/>
      <ProductCard name="순대" price={4500} soldOut={false}/>

      <UserCard name="전혜린" job="행돼" isOnline={false}/>
      <UserCard name="배성민" job="천재만재" isOnline={true}/>
    </>
  );
};

export default App;