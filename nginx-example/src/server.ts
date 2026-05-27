import express from "express";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.get("/", (req, res) => {
  res.json({
    message: "Express server is running",
    hint: "In Docker Compose call it through Nginx: http://localhost:8080/api/hello",
    requestUrl: req.originalUrl
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "express-app" });
});

app.get("/hello", (req, res) => {
  const proxyBy = req.get("x-proxy-by") ?? null;
  console.log(req.get("x-forwarded-for"));

  res.json({
    message: "Hello from Express TypeScript server",
    nginxProof: {
      proxyBy,
      servedThroughNginx: proxyBy === "nginx",
      forwardedFor: req.get("x-forwarded-for") ?? null,
      forwardedProto: req.get("x-forwarded-proto") ?? null,
      host: req.get("host") ?? null
    },
    note:
      proxyBy === "nginx"
        ? "Request came through Nginx reverse proxy."
        : "X-Proxy-By header is missing. You probably called Express directly."
  });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Express server is listening on port ${port}`);
});
