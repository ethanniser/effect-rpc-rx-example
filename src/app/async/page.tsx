"use client";

import { getTodoByIdRx } from "@/lib/rx";
import { Result, useRxValue } from "@effect-rx/rx-react";
import { Match } from "effect";

export default function Page() {
  const result = useRxValue(getTodoByIdRx(1));

  const example = Result.matchWithError(result, {
    onInitial: () => {
      return <div>Initial</div>;
    },
    onSuccess: ({ value: todo }) => {
      return <div>Todo: {todo.title}</div>;
    },
    onError: (error) => {
      return Match.value(error).pipe(
        Match.tag("RpcClientError", (error) => {
          return <div>RpcClientError: {error.reason}</div>;
        }),
        Match.tag("GetTodoByIdError", (error) => {
          return <div>GetTodoByIdError: {JSON.stringify(error.cause)}</div>;
        }),
        Match.exhaustive
      );
    },
    onDefect: (defect) => {
      return <div>Defect: {JSON.stringify(defect)}</div>;
    },
  });

  return (
    <div>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
