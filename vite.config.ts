import { defineConfig, loadEnv } from "vite";
import suggestionHandler from "./api/suggestions.js";

function localSuggestionsApi() {
  const handle = async (req: any, res: any, next: (error?: unknown) => void) => {
    if (req.url?.split("?")[0] !== "/api/suggestions") return next();
    try {
      if (req.method === "POST") {
        let raw = "";
        for await (const chunk of req) raw += chunk;
        try { req.body = raw ? JSON.parse(raw) : {}; }
        catch { req.body = {}; }
      }
      const headers: Record<string, string> = {};
      const response = {
        statusCode: 200,
        setHeader(name: string, value: string) { headers[name] = value; },
        end(body = "") {
          res.statusCode = this.statusCode;
          for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
          res.end(body);
        }
      };
      await suggestionHandler(req, response as any);
    } catch (error) {
      console.error("[suggestions] vite_middleware_failed", error instanceof Error ? error.name : "UnknownError");
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ error: "تعذّر تشغيل خدمة الاقتراحات محليًا.", code: "LOCAL_API_ERROR" }));
    }
  };
  return {
    name: "m-lingo-local-suggestions-api",
    configureServer(server: any) { server.middlewares.use(handle); },
    configurePreviewServer(server: any) { server.middlewares.use(handle); }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  for (const [key, value] of Object.entries(env)) {
    if (key.startsWith("RESEND_") || key === "SUGGESTION_TO") process.env[key] = value;
  }
  return {
    plugins: [localSuggestionsApi()],
    server: { host: "0.0.0.0", port: 5173 },
    preview: { host: "0.0.0.0", port: 4173 },
    build: { target: "es2020", minify: "esbuild", sourcemap: false }
  };
});
