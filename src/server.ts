import {} from "./../node_modules/esbuild/lib/main.d";
import { createServer, type IncomingMessage, type Server } from "http";

const server: Server = createServer((req: IncomingMessage, res) => {
  //   console.log("Request : ",req);
  //   console.log("Request :", res);
  // console.log(req.url);
  // console.log(req.method);
  const url = req.url;
  const method = req.method;

  if (url === "/" && method === "GET") {
    // console.log("This is Root Route");
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This is Root Route!!" }));
  } else if (url?.startsWith("/products")) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This is Products Route!!" }));
  } else {
    //   console.log("This route is not defined");
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "This route is not defined" }));
  }
});

server.listen(5000, () => {
  console.log("Server is Running Successfully");
});
