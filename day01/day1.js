// // 1. 객체: 관련된 값을 이름표로 묶기
// const product = { id: 1, name: "키보드", price: 30000};
// console.log(product.name);

// // 2. 배열: 순서가 있는 목록
// const colors = ["검정", "흰색"];
// console.log(colors[0], colors.length);

// // 3. 화살표 함수: 함수를 짧게 쓰기
// const double = (n) => n * 2;
// console.log(double(5));

// // 4. 구조 분해: 필요한 값만 꺼내기
// const { name, price } = product;
// const [first] = colors;
// console.log(name, price, first);

// // 5. 스프레드: 펼쳐서 새로 만들기
// const sale = { ...product, price: 20000 };
// const moreColors = [...colors, "파랑"];
// console.log(product.price, sale.price);
// console.log(colors.length, moreColors.length);

const products = [
    { id: 1, name: "키보드", price: 30000 },
    { id: 2, name: "마우스", price: 15000 },
];

const getFirstName = (arr) => arr[0].name;

// const getLabel = (arr) => {
//     const { name, price } = arr[0];
//     return `${name}:${price}원`
// };

// 개선
const getLabel = ({ name, price }) => `${name}:${price}원`;

const changePrice = (obj, new_price) => {
    const product = { ...obj, price: new_price };
    return product;
};

const addProduct = (arr, obj) => {
    const new_products = [...arr, obj];
    return new_products;
};

const getTotal= (arr) => {
    let total = 0;
    for (const product of arr) {
        total += product.price;
    }
    return total;
}

console.log(getFirstName(products));
//console.log(getLabel(products));
// 개선
console.log(getLabel(products[0]));
console.log(getLabel(products[1]));
console.log(changePrice(products[0], 25000).price);
console.log(addProduct(products, { id: 3, name: "모니터", price: 200000 }).length);
console.log(getTotal(products));

// 원본이 그대로인지 확인
console.log(products[0].price, products.length);
