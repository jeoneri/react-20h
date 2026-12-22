# Day 01: 객체와 배열

## Q1. 객체를 복사할 때 `=`와 스프레드의 차이는?

- `=`는 참조를 복사해서 두 변수가 같은 객체를 가리킨다. 한쪽에서 값을 바꾸면 다른 쪽에도 변경된 값이 보인다.
- 스프레드는 새 객체를 만든다. 복사본의 값을 바꿔도 원본에는 영향이 없다.

```js
const a = { price: 100 };
const b = a;
const c = { ...a };

b.price = 200;
console.log(a.price, c.price); // 200 100
```

## Q2. 스프레드로 복사하면 원본은 항상 안전한가?

아니다. 스프레드는 얕은 복사라서 최상위 프로퍼티만 새로 복사한다.
따라서 중첩된 객체는 원본과 공유한다.
안쪽 값을 바꾸려면 안쪽 객체도 스프레드해야 한다.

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