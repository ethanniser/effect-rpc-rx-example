import { HttpClientError } from "@effect/platform";
import { Rpc, RpcGroup } from "@effect/rpc";
import { ParseResult, Schema } from "effect";

export class Todo extends Schema.Class<Todo>("Todo")({
  id: Schema.Number,
  userId: Schema.Number,
  title: Schema.String,
  completed: Schema.Boolean,
}) {}

export class GetTodoByIdError extends Schema.TaggedError<GetTodoByIdError>(
  "GetTodoByIdError"
)("GetTodoByIdError", {
  kind: Schema.Literal("ParseError", "RequestError", "ResponseError"),
  cause: Schema.Unknown,
}) {}

export class TodoRpcs extends RpcGroup.make(
  Rpc.make("GetTodoById", {
    success: Todo,
    error: GetTodoByIdError,
    payload: {
      id: Schema.Number,
    },
  })
) {}
