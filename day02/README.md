# Day 02: 배열 메서드와 비동기

## 자료

- [배열 메서드](https://ko.javascript.info/array-methods)
- [async/await](https://ko.javascript.info/async-await)
- [fetch](https://ko.javascript.info/fetch)

## 이론

### 배열 메서드

| 메서드 | 하는 일 | 반환값 |
|---|---|---|
| `map` | 모든 항목을 변환 | 같은 길이의 새 배열 |
| `filter` | 조건에 맞는 항목만 남김 | 새 배열 (없으면 `[]`) |
| `find` | 조건에 맞는 첫 항목 찾기 | 항목 하나 (없으면 `undefined`) |

```js
// 고르고 꺼내기
products.filter((product) => product.price <= 10000).map((product) => product.name);
```

### 삼항 연산자와 비교

- `조건 ? 참일 때 : 거짓일 때`
- `==`는 타입을 바꿔서 비교하므로 `1 == "1"`이 참이다. 비교할 때는 `===`를 쓴다.

### 프로미스와 async/await

```js
const loadUser = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
  const user = await response.json();
  return user;
};
```

- `await`는 프로미스의 결과가 나올 때까지 그 함수 안에서만 기다린다. 바깥 코드는 계속 실행된다.
- `await`를 쓰는 함수에는 `async`를 붙인다.

### 모듈

```js
export const getNames = (products) => products.map((product) => product.name); // products.mjs
import { getNames } from "./products.mjs"; // day2.mjs
```

## Q1. `map`과 `forEach`의 차이는?

- `map`은 각 항목을 변환해 같은 길이의 새 배열을 반환한다.
- `forEach`는 각 항목마다 함수를 실행할 뿐 `undefined`를 반환한다.
- 리액트는 화면 요소의 배열이 필요하므로 목록을 그릴 때 `map`을 쓴다.

## Q2. 프로미스란?

비동기 작업의 미래 결과를 나타내는 객체. 대기, 성공, 실패 세 가지 상태가 있다.

## 헷갈렸던 점

- `map`과 `filter`는 배열을 반환해서 이어 쓸 수 있다. `find`는 항목 하나(없으면 `undefined`)를 반환한다.
- `filter`와 `map`의 결과는 변수에 담거나 `return`해야 쓸 수 있다.
- "이하"는 `<`가 아니라 `<=`다.
- `fetch`의 결과는 응답 객체다. 데이터는 `await response.json()`으로 꺼낸다.
- `async` 함수는 항상 프로미스를 반환하므로, 호출할 때도 `await`가 필요하다.
- 다른 파일에서 쓸 함수에는 `export`를 붙인다.