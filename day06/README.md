# Day 06: 컴포넌트 나누기와 state 끌어올리기

5일차의 할 일 앱을 여러 컴포넌트로 나누고 검색을 추가한다.

## 실행 방법

```bash
npm install
npm run dev
```

## 만든 것

- 할 일 앱: `TodoForm`(추가), `TodoItem`(할 일 한 줄), `SearchBar`(검색)
- `Volume`: 0~10 사이에서 볼륨 조절

## 자료

- [React로 사고하기](https://ko.react.dev/learn/thinking-in-react)
- [컴포넌트 간 state 공유하기](https://ko.react.dev/learn/sharing-state-between-components)

## 이론

### state를 어디에 둘까

- 한 컴포넌트만 쓰면 그 컴포넌트 안에 둔다. (`TodoForm`의 `text`)
- 여러 컴포넌트가 쓰면 가장 가까운 공통 부모에 둔다. (`App`의 `todos`, `keyword`)
- 항상 `App`까지 올리는 것이 아니라 필요한 만큼만 올린다.

### 데이터의 흐름

- 데이터는 props로 내려가고, 바꿔 달라는 요청은 함수로 올라간다.
- state를 바꾸는 함수는 state를 가진 컴포넌트에 만들고, 자식은 props로 받아서 부른다.

```jsx
<TodoForm onAdd={handleAdd} />
```

### 계산할 수 있는 값은 state로 만들지 않기

```jsx
const visibleTodos = todos.filter((todo) => todo.title.includes(keyword));
```

## Q1. state 끌어올리기란 무엇이고, 언제 하나?

- 여러 컴포넌트가 함께 쓰는 state를 공통 부모로 옮기고, 값과 바꾸는 함수를 props로 내려 주는 것이다.
- 형제 컴포넌트끼리는 state를 직접 공유할 수 없기 때문에 쓴다.
- 예: 검색어는 검색창과 목록이 함께 써서 부모인 `App`에 두었다.

## 헷갈렸던 점

- 컴포넌트는 props를 객체 하나로 받으므로 `({ })`로 꺼낸다. 직접 부르는 일반 함수는 `(id, title)`처럼 받는다.

```jsx
const SearchBar = (keyword, onKeywordChange) => {};     // ❌
const SearchBar = ({ keyword, onKeywordChange }) => {}; // ⭕
```

- `Objects are not valid as a React child`는 객체를 화면에 그리려고 했다는 뜻이다. props를 중괄호로 받았는지, 그릴 때 `{text}`로 썼는지 확인한다.
- `~ is not a function`이 나오면 받는 곳의 `({ })`, 부모가 넘겼는지, 이름이 같은지를 차례로 확인한다.
- `onClick={() => 함수}`는 실행되지 않는다. `onClick={함수}`나 `onClick={() => 함수()}`로 쓴다.
- 배열 state를 바꾸는 방법은 스프레드, `filter`, `map` 말고도 `concat`, `toSpliced`, `with` 등이 있다. 원본을 바꾸지 않고 새 배열을 `set` 함수에 넘기면 된다.