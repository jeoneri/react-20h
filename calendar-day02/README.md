# 캘린더 Day 02: 일정 추가, 수정, 삭제

`tag-calendar`에 일정을 추가·수정·삭제하고 날짜 칸에 보여 준다.

## 만든 것

- `EventForm`: 일정 추가와 수정에 함께 쓰는 폼
- `Calendar`: 날짜 칸에 일정 표시, 수정·삭제 버튼

## 자료

- [state를 보존하고 초기화하기](https://ko.react.dev/learn/preserving-and-resetting-state)
- [배열 state 업데이트하기](https://ko.react.dev/learn/updating-arrays-in-state)
- [select](https://ko.react.dev/reference/react-dom/components/select)
- [filter](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

## 이론

### 일정 state의 위치

- 일정은 폼과 달력이 함께 쓰므로 공통 부모인 `App`에 둔다.
- `App`이 `handleAdd`, `handleUpdate`, `handleDelete`를 만들어 props로 내려 준다.

### 배열 state 바꾸기

| 하려는 일 | 방법 |
|---|---|
| 추가 | `[...events, { ...newEvent, id: Date.now(), memo: "" }]` |
| 삭제 | `events.filter((item) => item.id !== eventId)` |
| 수정 | `events.map((event) => (event.id === updated.id ? updated : event))` |

### 폼 하나로 추가와 수정하기

- 수정 중인 일정을 `editing` state에 둔다. 없으면 `null`이다.
- `editing`이 있으면 `onUpdate`, 없으면 `onAdd`를 부른다.

### `key`로 state 초기화하기

```jsx
<EventForm key={editing ? editing.id : "new"} editing={editing} />
```

- `key`가 바뀌면 리액트는 컴포넌트를 새로 만들고, state도 처음값부터 시작한다.

## Q1. props를 `useState`의 처음값으로 쓰면, props가 바뀔 때 state도 바뀌나?

- 바뀌지 않는다. 처음값은 컴포넌트가 처음 나타날 때만 쓰인다.
- `key`를 붙여서 수정할 일정이 바뀌면 컴포넌트를 새로 만들게 했다.

## Q2. `find`와 `filter`의 차이는?

`find`는 맞는 것 하나(없으면 `undefined`), `filter`는 맞는 것을 모두 담은 새 배열(없으면 `[]`)을 돌려준다.

## 헷갈렸던 점

- 공휴일은 하나라서 `find`, 일정은 여러 개일 수 있어서 `filter`를 쓴다.
- 요소를 `<div>`로 감싸면 `key`도 바깥 `<div>`로 옮긴다.
- `map`과 `filter`는 이미 새 배열을 돌려주므로 `[ ]`로 다시 감싸지 않는다.
- 수정할 때는 `{ ...editing, title, date, tag }`처럼 원래 `id`까지 넘긴다. 빠지면 에러 없이 아무것도 바뀌지 않는다.
- props가 바뀌면 state도 바뀐다고 생각했는데, `useState`의 처음값은 처음 한 번만 쓰인다.