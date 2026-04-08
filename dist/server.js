import * as fs from "node:fs";
import * as http from "node:http";
import * as path from "node:path";
const root = path.join(process.cwd(), "dist");
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "127.0.0.1";
const contentTypes = new Map([
    [".html", "text/html; charset=utf-8"],
    [".js", "text/javascript; charset=utf-8"],
    [".css", "text/css; charset=utf-8"],
    [".json", "application/json; charset=utf-8"],
    [".webmanifest", "application/manifest+json; charset=utf-8"],
    [".txt", "text/plain; charset=utf-8"],
    [".png", "image/png"],
    [".jpg", "image/jpeg"],
    [".jpeg", "image/jpeg"],
    [".svg", "image/svg+xml"],
]);
function resolveFilePath(urlPath) {
    const cleanPath = urlPath === "/" ? "/index.html" : urlPath;
    const filePath = path.join(root, cleanPath);
    const normalized = path.normalize(filePath);
    if (!normalized.startsWith(root)) {
        throw new Error("Invalid path");
    }
    return normalized;
}
const server = http.createServer((req, res) => {
    const requestUrl = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    let filePath;
    try {
        filePath = resolveFilePath(requestUrl.pathname);
    }
    catch {
        res.writeHead(400);
        res.end("Bad request");
        return;
    }
    fs.readFile(filePath, (error, data) => {
        if (error) {
            res.writeHead(404);
            res.end("Not found");
            return;
        }
        const ext = path.extname(filePath);
        res.writeHead(200, {
            "Content-Type": contentTypes.get(ext) ?? "application/octet-stream",
            "Cache-Control": "no-cache",
        });
        res.end(data);
    });
});
server.listen(port, host, () => {
    console.log(`Mobile app preview running at http://${host}:${port}`);
});
//# sourceMappingURL=server.js.map