import http from "http";

const server = http.createServer((req, res) => {
  res.end("This is my first server");
});
server.listen(8000, () => {
  console.log("sever is listening to port 8000");
});
