import { products, getNames, getCheap, findById, getPriceTag, getCheapNames, loadDoneTitles } from "./products.mjs";
// // .mjs: import / export를 쓸 수 있는 파일
// const nums = [1, 2, 3, 4];

// // 1. map: 모든 항목을 바꿔서 새 배열로
// console.log(nums.map((n) => n * 10));// [10, 20, 30, 40]

// // 2. filter: 조건에 맞는 첫 항목만 새 배열로
// console.log(nums.filter((n) => n > 2)); // [3, 4]

// // 3. find: 조건에 맞는 첫 항목 하나 (없으면 undefined)
// console.log(nums.find((n) => n > 2)); // [3]

// // 4. 삼항 연산자: 조건 ? 참일 때: 거짓일 때
// console.log(nums.length > 3 ? "많음": "적음") // 많음

// // 5. async/await: 시간이 걸리는 작업을 기다리기
// const loadUser = async () => {
//     const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
//     const user = await response.json();
//     console.log(user.name);
// }
// loadUser();

// 실습
console.log(getNames(products));
console.log(getCheap(products, 10000).length);
console.log(findById(products, 4).name);
console.log(getPriceTag(products[0]), getPriceTag(products[1]));
console.log(getCheapNames(products, 10000));
console.log(await loadDoneTitles());

// // promise: "아직 결과가 없지만, 나중에 알려 주겠다"는 약속을 담은 객체
// const url = "https://jsonplaceholder.typicode.com/users/1";

// const loadUser = async () => {
//     const promise = fetch(url);
//     console.log(promise);

//     const response = await promise;
//     console.log(response.status);

//     const user = await response.json();
//     console.log(user.name);
// };

// loadUser();
// console.log("나 먼저!");

