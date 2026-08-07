/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  ASSETS: Fetcher;
  LEADPRIME_WEBHOOK_URL?: string;
  LEADPRIME_WEBHOOK_SECRET?: string;
  LEADPRIME_LEAD_GROUP?: string;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(
    request: Request,
    // Not every host that can run this artifact passes a bindings object. The
    // Cloudflare runtime always does, but vinext's Node production server calls
    // fetch(request) with nothing else, and an unguarded `env.X` there threw on
    // the very first property read — taking down every route, including static
    // pages that never needed a binding, with a bare "Internal Server Error".
    env: Env | undefined,
    ctx: ExecutionContext,
  ): Promise<Response> {
    const url = new URL(request.url);
    const bindings = env ?? ({} as Env);

    // Server routes read Node-style environment variables, so copy across any
    // value the host handed us as a Worker binding instead of baking it into the
    // client bundle or the source repository.
    //
    // Copy only — never clear. On Cloudflare the bindings are the whole config,
    // but on a Node host (Railway, a container) there are no bindings at all and
    // process.env is the real configuration. Clearing the missing ones there
    // wiped the deployment's own variables on every request, which left the
    // quote form answering 503 no matter how it was configured.
    for (const name of [
      "LEADPRIME_WEBHOOK_URL",
      "LEADPRIME_WEBHOOK_SECRET",
      "LEADPRIME_LEAD_GROUP",
    ] as const) {
      const value = bindings[name];
      if (value) process.env[name] = value;
    }

    if (url.pathname === "/_vinext/image" && bindings.ASSETS && bindings.IMAGES) {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => bindings.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await bindings.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, bindings, ctx);
  },
};

export default worker;
