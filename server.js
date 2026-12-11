// Servidor HTTP mínimo em Node, sem dependências, rodando por um Dockerfile.
const http = require('node:http')

const porta = process.env.PORT || 5000

http.createServer((req, res) => {
  if (req.url === '/saude') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    return res.end(JSON.stringify({ ok: true }))
  }
  if (req.url !== '/') {
    res.writeHead(404)
    return res.end('não encontrado')
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
  res.end(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Olá, Fabroku</title>
<body style="font-family:system-ui;background:#11111f;color:#eee;display:grid;place-items:center;min-height:100vh;margin:0">
<main style="text-align:center"><h1>Olá, Fabroku 👋</h1><p>Node ${process.version} num container do seu Dockerfile.</p></main></body></html>`)
}).listen(porta, () => console.log(`ouvindo na porta ${porta}`))
