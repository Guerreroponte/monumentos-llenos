import { crearHandlerMerch } from "./handler.ts";

declare const Deno: {
  env: { get: (nombre: string) => string | undefined };
  serve: (handler: (req: Request) => Promise<Response>) => unknown;
};

Deno.serve(crearHandlerMerch({ getEnv: nombre => Deno.env.get(nombre), fetch }));
