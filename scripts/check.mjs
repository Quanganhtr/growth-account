import { readFileSync } from 'node:fs'
import { Script } from 'node:vm'
const html = readFileSync('index.html', 'utf8')
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
if (!files.length) throw Error('Missing scripts')
const source = files.map(file => {
  const code = readFileSync(file, 'utf8')
  new Script(code, { filename: file })
  return code
})
new Script(source.join('\n'))
readFileSync('src/styles.css')
console.log('OK:', files.join(', '))
