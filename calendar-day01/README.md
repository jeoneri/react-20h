# 캘린더 Day 01: useEffect와 API 호출

`tag-calendar`에 한 달 달력을 그리고 공휴일을 표시한다.

## 만든 것

- 한 달 달력, 이전/다음 달 이동
- 공휴일 표시, 로딩·에러 처리

## 자료

- [Effect로 동기화하기](https://ko.react.dev/learn/synchronizing-with-effects)
- [useEffect](https://ko.react.dev/reference/react/useEffect)
- [Fetch API 사용하기](https://developer.mozilla.org/ko/docs/Web/API/Fetch_API/Using_Fetch)
- [Date](https://developer.mozilla.org/ko/docs/Web/JavaScript/Reference/Global_Objects/Date)

## 이론

### useEffect

- API 호출처럼 리액트 바깥과 연결하는 일을 화면을 그린 뒤에 실행한다.

| 의존성 배열 | 언제 실행되나 |
|---|---|
| `[year]` | 처음 한 번, 그리고 `year`가 바뀔 때마다 |
| `[]` | 처음 한 번만 |
| 없음 | 화면을 그릴 때마다 |

### 정리 함수

```jsx
useEffect(() => {
  let ignore = false;

  // 응답이 오면 ignore가 false일 때만 저장한다

  return () => {
    ignore = true;
  };
}, [year]);
```

- effect에서 `return`하는 함수다.
- effect가 다시 실행되기 직전과 컴포넌트가 화면에서 사라질 때 실행된다.

### 로딩과 에러 처리

- `loading`, `error`, 데이터를 각각 state로 둔다.
- `finally`는 성공하든 실패하든 실행되므로 여기서 로딩을 끝낸다.

### 달력 그리기

```js
const firstDay = new Date(year, month - 1, 1).getDay(); // 1일의 요일 (일요일 0)
const lastDate = new Date(year, month, 0).getDate();    // 이번 달 마지막 날
```

- `Date`의 월은 0부터 시작한다.
- 1일의 요일만큼 앞에 빈칸을 넣고, 그 뒤에 날짜를 이어 붙인다.
- 날짜를 `"2026-12-09"` 모양의 글자로 만들어 공휴일의 `date`와 비교한다.

## Q1. `useEffect`의 의존성 배열은 어떤 역할을 하나?

effect를 언제 다시 실행할지 정한다.

## Q2. 정리 함수는 언제 실행되고, 왜 필요한가?

- effect가 다시 실행되기 직전과 컴포넌트가 화면에서 사라질 때 실행된다.
- 요청을 여러 번 보내면 응답이 보낸 순서대로 온다는 보장이 없다. 이전 요청의 늦은 응답이 최신 데이터를 덮어쓰지 않도록 막는다.

## Q3. `fetch`는 404 응답이 오면 에러를 내나?

아니다. 응답을 받은 것이라 성공으로 처리한다. `response.ok`를 확인해서 직접 에러를 내야 한다.

## 헷갈렸던 점

- `map`에서 `{ }`를 쓰고 `return`을 빠뜨리면 에러 없이 화면이 빈다.
- 의존성 배열이 `[]`이면 연도를 바꿔도 공휴일을 다시 불러오지 않는다.
- 정리 함수는 이전 effect의 것이 실행되고, 컴포넌트가 사라질 때도 실행된다.
- 요청을 보낸 순서와 응답이 오는 순서는 다를 수 있다.