import { RpcServer } from "@effect/rpc";
import { TodoRpcs } from "@/lib/schemas";
import { RpcLive, RpcSerializationLive } from "@/lib/handlers";
import { Layer } from "effect";
import { FetchHttpClient, HttpServer } from "@effect/platform";

const RpcProtocol = RpcServer.layerProtocolHttp({
  path: "/api/rpc",
}).pipe(
  Layer.provideMerge(RpcSerializationLive),
  Layer.provideMerge(FetchHttpClient.layer)
);

const server = RpcServer.toWebHandler(TodoRpcs, {
  layer: RpcLive.pipe(
    Layer.provideMerge(RpcProtocol),
    Layer.merge(HttpServer.layerContext)
  ),
});

type Handler = (request: Request) => Promise<Response>;

export const GET: Handler = server.handler;
export const POST: Handler = server.handler;
