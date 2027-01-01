/*
  Runs the app on this computer the way GitHub Pages does, one folder down:
    node tools/serve.cjs        then open http://localhost:8080/ai-heather/
*/
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
};

function serve(port = 0, root = ROOT) {
  const server = http.createServer((req, res) => {
    const name = decodeURIComponent(req.url.split('?')[0]).replace(/^\/ai-heather\//, '/');
    const file = path.join(root, name.endsWith('/') ? name + 'index.html' : name);
    fs.readFile(file, (err, data) => {
      const ok = !err && file.startsWith(root);
      res.writeHead(ok ? 200 : 404, { 'content-type': TYPES[path.extname(file)] || 'text/plain' });
      res.end(ok ? data : 'not here');
    });
  });
  return new Promise(done =>
    server.listen(port, () =>
      done({ url: `http://localhost:${server.address().port}/ai-heather/`, close: () => server.close() }),
    ),
  );
}

module.exports = { serve };

if (require.main === module) serve(+process.argv[2] || 8080).then(({ url }) => console.log('AI Heather is at ' + url));
