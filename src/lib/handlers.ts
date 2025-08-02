import { Effect, Layer } from "effect";
import { TodoRpcs, Todo, GetTodoByIdError } from "./schemas";
import { HttpClient, HttpClientResponse } from "@effect/platform";
import { RpcSerialization } from "@effect/rpc";

export const RpcSerializationLive = RpcSerialization.layerJson;

const TodosLive = TodoRpcs.toLayer(
  Effect.gen(function* () {
    return {
      GetTodoById: ({ id }) =>
        Effect.gen(function* () {
          const res = yield* HttpClient.get(
            `https://jsonplaceholder.typicode.com/todos/${id}`
          );
          const todo = yield* HttpClientResponse.schemaBodyJson(Todo)(res);
          return todo;
        }).pipe(
          Effect.mapError(
            (cause) =>
              new GetTodoByIdError({
                kind: cause._tag,
                cause,
              })
          )
        ),
    };
  })
);

export const RpcLive = TodosLive;
