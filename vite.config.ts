import { readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";

const root = import.meta.dirname;

// Dev server: render the same static HTML the build writes, on every request.
const pages = (): Plugin => ({
  name: "beckers-pages",
  apply: "serve",
  configureServer(server) {
    return () => {
      server.middlewares.use(async (req, res, next) => {
        try {
          const url = new URL(req.originalUrl ?? "/", "http://localhost")
            .pathname;
          if (/\.\w+$/.test(url) && !url.endsWith(".html")) return next();
          // @ts-expect-error plain JavaScript helper shared with the build
          const { buildPage } = await import("./scripts/page.mjs");
          const app = await server.ssrLoadModule("/src/entry-server.tsx");
          const known = app.routes.includes(url);
          const template = await server.transformIndexHtml(
            url,
            readFileSync(path.join(root, "index.html"), "utf8")
          );
          res.statusCode = known ? 200 : 404;
          res.setHeader("Content-Type", "text/html");
          res.end(buildPage(template, app, url));
        } catch (e) {
          server.ssrFixStacktrace(e as Error);
          next(e);
        }
      });
    };
  },
  handleHotUpdate({ server, file }) {
    if (file.endsWith(".tsx") || file.includes("/data/"))
      server.ws.send({ type: "full-reload" });
  },
});

export default defineConfig(({ isSsrBuild }) => ({
  root,
  plugins: [pages()],
  esbuild: { jsx: "automatic" },
  build: {
    outDir: path.resolve(
      import.meta.dirname,
      isSsrBuild ? "dist-server" : "dist"
    ),
    emptyOutDir: true,
    copyPublicDir: !isSsrBuild,
    assetsInlineLimit: 0,
    target: "es2022",
  },
}));
