export const products = [
    { id: 1, name: "키보드", price: 30000 },
    { id: 2, name: "마우스", price: 8000 },
    { id: 3, name: "케이블", price: 5000 },
    { id: 4, name: "모니터", price: 200000 },
];

export const getNames = (arr) => arr.map((product) => product.name);
export const getCheap = (arr, n) => arr.filter((product) => n >= product.price);
export const findById = (arr, n) => arr.find((product) => product.id === n);
export const getPriceTag = (obj) => obj.price <= 10000 ? "저렴" : "일반";
export const getCheapNames = (arr, n) => arr.filter((product) => product.price <= n).map((product) => product.name);
export const loadDoneTitles = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?userId=1");
    const arr = await response.json();
    const titles = arr.filter((res) => res.completed).map((res) => res.title);
    return titles;
};