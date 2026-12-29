import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { watch } from 'node:fs'

const clients = new Set()
const reload = '<script>new EventSource("/events").onmessage = () => location.reload()</script>'
let timer
function changed() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    for (const client of clients) client.write('data: reload\n\n')
  }, 150)
}
watch('src', changed)
watch('.', (_, file) => { if (file === 'index.html') changed() })

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  if (pathname === '/events') {
    res.writeHead(200, {'Content-Type':'text/event-stream', 'Cache-Control':'no-store'})
    res.write(': connected\n\n')
    clients.add(res)
    res.on('close', () => clients.delete(res))
    return
  }
  const file = pathname === '/' ? 'index.html' : pathname.slice(1)
  try {
    if (file !== 'index.html' && !/^src\/[\w-]+\.(js|css)$/.test(file)) throw Error()
    let content = await readFile(file, 'utf8')
    if (file === 'index.html') content = content.replace('</body>', reload + '</body>')
    const mime = file.endsWith('.js') ? 'text/javascript' : file.endsWith('.css') ? 'text/css' : 'text/html'
    res.writeHead(200, {'Content-Type': mime + '; charset=utf-8', 'Cache-Control':'no-store'})
    res.end(content)
  } catch {
    res.writeHead(404).end('Not found')
  }
})
server.listen(Number(process.env.PORT || 5173), '127.0.0.1', () => {
  console.log('Preview http://127.0.0.1:' + server.address().port + '/?style=app')
})
