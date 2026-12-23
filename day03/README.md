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

- `?.`는 옵셔널 체이닝이라는 다른 문법이다. 앞의 값이 `null`이나 `undefined`면 에러 없이 `undefined`를 돌려준다.
- 숫자와 참/거짓 값은 `price={1000}`, `soldOut={false}`처럼 중괄호로 전달한다. `soldOut="false"`는 문자열이라 참으로 처리된다.
- 컴포넌트 이름은 대문자로 시작하고, 파일 이름과 맞춘다.