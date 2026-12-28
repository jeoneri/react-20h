# Day 05: 객체·배열 state와 폼

할 일을 추가·수정·삭제하는 앱을 만든다.

## 실행 방법

```bash
npm install
npm run dev
```

## 만든 것

- 할 일 앱: 추가, 삭제, 완료 체크, 제목 수정
- `Cart`: 상품 추가, 삭제, 개수 늘리기

## 자료

- [객체 state 업데이트하기](https://ko.react.dev/learn/updating-objects-in-state)
- [배열 state 업데이트하기](https://ko.react.dev/learn/updating-arrays-in-state)

## 이론

### 제어 컴포넌트

```jsx
<input value={text} onChange={(e) => setText(e.target.value)} />
```

- 입력창의 값을 state와 연결하는 방식이다.
- 글자를 치면 `onChange`가 state를 바꾸고, `value`가 그 state를 보여 준다.

### 폼 제출

```jsx
const handleSubmit = (e) => {
  e.preventDefault(); // 페이지 새로고침 막기
  // ...
};
```

### state와 참조 비교

- 리액트는 `set` 함수에 넘긴 값이 이전과 다를 때 리렌더링한다.
- 객체와 배열은 내용이 아니라 참조를 비교하고, 숫자와 문자열은 값을 비교한다.
- 그래서 객체와 배열은 새로 만들어서 `set` 함수에 넘긴다.

### 배열 state 바꾸기

| 하려는 일 | 방법 |
|---|---|
| 추가 | `[...todos, 새항목]` |
| 삭제 | `todos.filter((todo) => todo.id !== id)` |
| 수정 | `todos.map((todo) => todo.id === id ? { ...todo, done: !todo.done } : todo)` |

## Q1. state를 직접 수정하면 왜 안 되나?

- 직접 수정하면 참조가 그대로라서 리액트가 변화를 감지하지 못하고 리렌더링하지 않는다.
- 새 객체나 배열을 만들어 `set` 함수에 넘기면 참조가 달라져서 리렌더링된다.

## Q2. 배열 state에서 항목을 추가·삭제·수정하는 방법은?

추가는 스프레드, 삭제는 `filter`, 수정은 `map`과 스프레드로 새 배열을 만든다.

## 헷갈렸던 점

- `push`한 배열을 `set` 함수에 넘기면 리렌더링이 늦어지는 것이 아니라 일어나지 않는다. 참조가 같기 때문이다. 다른 state가 바뀌어 리렌더링될 때 뒤늦게 보일 뿐이다.
- 이벤트에는 실행 결과가 아니라 함수를 넘긴다. `onChange={setTodos(...)}`는 화면을 그릴 때 바로 실행된다.
- `map`의 콜백은 바꿀 값만이 아니라 항목 전체를 돌려줘야 한다.