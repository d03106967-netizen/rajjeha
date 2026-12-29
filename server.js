// خادم بسيط لنموذج رجّعها، دون أي مكتبات.
// على جهازك يعمل محلياً فقط. وفي الاستضافة يحدد متغير PORT المنفذ، فيستقبل الزوار من الخارج.
const http = require('http'), fs = require('fs'), path = require('path');
const port = Number(process.env.PORT) || 3000;
const host = process.env.HOST || (process.env.PORT ? '0.0.0.0' : 'localhost');
const page = path.join(__dirname, 'index.html');
const server = http.createServer((req, res) => {
  if (req.url.split('?')[0] !== '/') { res.writeHead(404); return res.end('Not found'); }
  fs.readFile(page, (err, html) => {
    if (err) { res.writeHead(500); return res.end('index.html is missing'); }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(html);
  });
});
server.on('error', e => {
  console.error(e.code === 'EADDRINUSE' ? `Port ${port} is busy. Close the other program, or set PORT to another number.` : e.message);
  process.exit(1);
});
server.listen(port, host, () => console.log(`Rajjeha is running: http://localhost:${port}\nPress Ctrl+C to stop.`));
