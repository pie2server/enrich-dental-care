// Minimal SMTP server for tests. Accepts mail on 2525 and shows what arrived at http://localhost:2526
import { createServer } from "node:http";
import { createServer as createTcp } from "node:net";

const messages = [];
createTcp((socket) => {
  let buffer = "", inData = false;
  socket.on("error", () => {});
  socket.write("220 sink\r\n");
  socket.on("data", (chunk) => {
    buffer += chunk;
    for (;;) {
      const end = inData ? "\r\n.\r\n" : "\r\n";
      const at = buffer.indexOf(end);
      if (at < 0) return;
      const part = buffer.slice(0, at);
      buffer = buffer.slice(at + end.length);
      if (inData) {
        messages.push(part);
        inData = false;
        socket.write("250 stored\r\n");
      } else if (/^DATA/i.test(part)) {
        inData = true;
        socket.write("354 go\r\n");
      } else if (/^QUIT/i.test(part)) socket.end("221 bye\r\n");
      else socket.write("250 ok\r\n");
    }
  });
}).listen(2525);
createServer((_, res) => res.end(JSON.stringify(messages))).listen(2526);
