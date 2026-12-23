const menus = [
    { id: 1, name: "김밥", price: 4000, soldOut: false},
    { id: 2, name: "돈가스", price: 10000, soldOut: false},
    { id: 3, name: "라면", price: 5000, soldOut: true},
    { id: 4, name: "초밥", price: 18000, soldOut: false},
];

const getCheapMenuNames = (menus, max) => menus.filter((menu) => menu.price <= max).map((menu) => menu.name);
const getMenuLabels = (menus) => menus.map((menu) => menu.soldOut ? `${menu.name}(품절)` : menu.name);

console.log(getCheapMenuNames(menus, 10000));
console.log(getMenuLabels(menus));