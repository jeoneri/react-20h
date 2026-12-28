# Day 03: 컴포넌트와 props

Vite로 만든 첫 리액트 프로젝트. props를 받아 상품 카드와 사용자 카드를 그린다.

## 실행 방법

```bash
npm install
npm run dev
```

## 만든 것

- `ProductCard`: 상품 이름, 가격, 품절 여부 표시
- `UserCard`: 이름, 직업, 접속 상태 표시

## 자료

- [첫 번째 컴포넌트](https://ko.react.dev/learn/your-first-component)
- [컴포넌트에 props 전달하기](https://ko.react.dev/learn/passing-props-to-a-component)
- [Vite 시작하기](https://ko.vite.dev/guide/)

## 이론

### 컴포넌트

- 화면을 `return`하는 함수다.
- 이름은 대문자로 시작한다.
- 한 번 만들면 props만 바꿔서 여러 번 쓸 수 있다.

### JSX 규칙

- `return`하는 요소는 하나로 감싼다. `<> </>`(Fragment)는 화면에 태그를 남기지 않는다.
- 모든 태그를 닫는다. (`<input />`)
- `class` 대신 `className`을 쓴다.
- `{ }` 안에는 JavaScript 값이나 식을 쓴다.

### props

```jsx
const Greeting = ({ name, age }) => (
  <p>{name}: {age >= 20 ? "성인" : "미성년자"}</p>
);

<Greeting name="민수" age={25} />
```

- 문자열은 따옴표로, 숫자·참/거짓·변수는 중괄호로 전달한다.

## Q1. props란 무엇이고, 왜 자식이 직접 바꾸면 안 되나?

- props는 부모가 자식에게 전달하는 읽기 전용 데이터다.
- 데이터는 부모에서 자식으로 한 방향으로만 흐른다.
- 자식이 직접 바꾸면 값이 어디서 바뀌었는지 추적하기 어렵다. 값을 바꿔야 하면 부모의 state를 바꾼다.

## Q2. `export default`와 `export`의 차이는?

| | 내보내기 | 불러오기 |
|---|---|---|
| 기본 | `export default UserCard` | `import UserCard from "./UserCard"` |
| 이름 | `export const getNames = ...` | `import { getNames } from "./products.mjs"` |

- 기본 내보내기는 파일당 하나만 가능하고, 불러올 때 이름을 자유롭게 정할 수 있다.
- 이름 내보내기는 여러 개 가능하고, 중괄호 안에 같은 이름을 써야 한다.

## 헷갈렸던 점

- `조건 ? A : B`는 삼항 연산자(조건부 연산자)다. 조건이 참이면 A, 거짓이면 B가 된다.
- `?.`는 옵셔널 체이닝이라는 다른 문법이다. 앞의 값이 `null`이나 `undefined`면 에러 없이 `undefined`를 돌려준다.
- 숫자와 참/거짓 값은 `price={1000}`, `soldOut={false}`처럼 중괄호로 전달한다. `soldOut="false"`는 문자열이라 참으로 처리된다.
- 컴포넌트 이름은 대문자로 시작하고, 파일 이름과 맞춘다.