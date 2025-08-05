"use client";

import {
  Result,
  Rx,
  useRx,
  useRxSubscribe,
  useRxSuspenseSuccess,
  useRxValue,
} from "@effect-rx/rx-react";
import { Effect } from "effect";

type Post = {
  id: number;
  title: string;
  body: string;
};

const getPostsEffect = Effect.tryPromise(async (): Promise<Array<Post>> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  return response.json();
});

const countRx = Rx.make(0);
const doubleCountRx = Rx.make((get) => {
  const count = get(countRx);
  return count * 2;
});

const getPostsRx = Rx.make(getPostsEffect);
const doublePostsRx = Rx.make((get) =>
  Effect.gen(function* () {
    const posts = yield* get.result(getPostsRx);
    return posts.concat(posts);
  })
);

export default function Page() {
  const [count, setCount] = useRx(countRx);
  const doubleCount = useRxValue(doubleCountRx);
  const posts = useRxSuspenseSuccess(getPostsRx, {
    suspendOnWaiting: true,
  }).value;
  const doublePosts = useRxSuspenseSuccess(doublePostsRx, {
    suspendOnWaiting: true,
  }).value;

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <p>Count: {count}</p>
      <p>Double Count: {doubleCount}</p>
      <pre>{posts.length}</pre>
      <pre>{doublePosts.length}</pre>
    </div>
  );
}
