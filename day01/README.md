# Day 01: 객체와 배열

## 자료

- [객체](https://ko.javascript.info/object)
- [배열](https://ko.javascript.info/array)
- [구조 분해](https://ko.javascript.info/destructuring-assignment)

## 이론

### 객체와 배열

- 객체는 관련된 값을 이름(키)으로 묶는다. `product.name`으로 꺼낸다.
- 배열은 순서가 있는 목록이다. `colors[0]`으로 꺼내고, 개수는 `colors.length`다.

### 화살표 함수

```js
const double = (n) => n * 2;             // 중괄호 없음: 자동으로 반환
const double2 = (n) => { return n * 2; }; // 중괄호 있음: return 필요
const makeUser = (name) => ({ name });   // 객체를 바로 반환할 때는 소괄호로 감싼다
```

- `return`은 값을 돌려주고, `console.log`는 화면에 보여 주기만 한다.

### 구조 분해

```js
const { name, price } = product;
const [first] = colors;
const getLabel = ({ name, price }) => `${name}: ${price}원`; // 매개변수에서 바로
```

### 스프레드

```js
const sale = { ...product, price: 20000 }; // 가격만 바꾼 새 객체
const moreColors = [...colors, "파랑"];     // 항목을 추가한 새 배열
```

## Q1. 객체를 복사할 때 `=`와 스프레드의 차이는?

- `=`는 참조를 복사해서 두 변수가 같은 객체를 가리킨다. 한쪽에서 값을 바꾸면 다른 쪽에도 보인다.
- 스프레드는 새 객체를 만든다. 복사본의 값을 바꿔도 원본에는 영향이 없다.

```js
const a = { price: 100 };
const b = a;
const c = { ...a };

b.price = 200;
console.log(a.price, c.price); // 200 100
```

## Q2. 스프레드로 복사하면 원본은 항상 안전한가?

아니다. 스프레드는 얕은 복사다. 최상위 객체만 새로 만들고, 중첩된 객체는 원본과 참조를 공유한다.
따라서 중첩된 값을 바꿀 때는 안쪽 객체도 스프레드해야 한다.

```js
const product = { name: "키보드", maker: { country: "한국" } };

const copy = {
  ...product,
  maker: { ...product.maker, country: "일본" },
};

console.log(product.maker.country); // 한국
```

## 헷갈렸던 점

- 처음에는 `=`가 값을 변경한다고 생각했는데, 같은 객체를 참조하는 것이었다.
- 화살표 함수에서 `{ }`를 쓰면 `return`이 필요하다.