const books = [
    { id: 1, title: "자바스크립트 입문", price: 20000 },
    { id: 2, title: "리액트 첫걸음", price: 28000 },
];

// const changePrice2 = (book, newPrice) => {
//     const changedBook = { ...book, price: newPrice};
//     return changedBook;
// };
// 개선
const changePrice2 = (book, newPrice)=> ({ ...book, price: newPrice});

// const addBook = (books, newBook) => {
//     const updatedBooks = [...books, newBook];
//     return updatedBooks;
// };
// 개선
const addBook = (books, newBook) => [...books, newBook];

const changed = changePrice2(books[1], 25000);
const added = addBook(books, { id: 3, title: "CSS 기초", price: 18000 });

console.log(changed.title, changed.price); // 리액트 첫걸음 25000
console.log(added.length, added[2].title); // 3 CSS 기초

// 원본이 그대로인지 확인
console.log(books[1].price, books.length); // 28000 2
console.log(changed === books[1], added === books); // false false