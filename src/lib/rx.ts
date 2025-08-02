import { RpcClient } from "@effect/rpc";
import { TodoRpcs } from "./schemas";
import { RpcSerializationLive } from "./handlers";
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "@effect/platform";
import { Rx } from "@effect-rx/rx-react";

const RpcProtocol = RpcClient.layerProtocolHttp({
  url: "http://localhost:3000/api/rpc",
}).pipe(
  Layer.provideMerge(RpcSerializationLive),
  Layer.provideMerge(FetchHttpClient.layer)
);

class Client extends Effect.Service<Client>()("Client", {
  scoped: RpcClient.make(TodoRpcs),
  dependencies: [RpcProtocol],
}) {}

const rxRuntime = Rx.runtime(Client.Default);

export const getTodoByIdRx = Rx.family((id: number) =>
  rxRuntime.rx(
    Effect.gen(function* () {
      const client = yield* Client;
      const todo = yield* client.GetTodoById({ id });
      return todo;
    })
  )
);
