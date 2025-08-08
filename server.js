import { createRequestHandler } from "@react-router/express";
import express from "express";

const app = express();

if (process.env.NODE_ENV === "production") {
    app.use(express.static("build/client"));
    // notice that your app is "just a request handler"
    app.use(
        createRequestHandler({
            // and the result of `react-router build` is "just a module"
            build: await import("./build/server/index.js"),
        }),
    );
} else {
    const viteDevServer = await import("vite").then((vite) =>
        vite.createServer({
            server: { middlewareMode: true },
        }),
    );
    app.use(viteDevServer.middlewares);
    app.use(
        createRequestHandler({
            build: () =>
                viteDevServer.ssrLoadModule(
                    "virtual:react-router/server-build",
                ),
        }),
    );
}

app.listen(3000, () => {
    console.log("App listening on http://localhost:3000");
});
